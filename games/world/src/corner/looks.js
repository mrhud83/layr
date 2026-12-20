// Looks: the finished frame redrawn in another medium, switchable at once. Each look is one to
// four full-screen passes after the lens (post.js); the heavy ones run at half size. Marks that
// should stay on things as the eye moves (hatching, pigment grain, brush relief) are tied to the
// world position read back from the depth, not to the screen. "raid" and "winter" are light and
// weather presets: they change the sun and the air (main.js) and add their part inside the lens.
import * as THREE from "three";

export const LOOKS = [
  { id: "true", name: "True" },
  { id: "oil", name: "Oil" },
  { id: "ink", name: "Ink and wash" },
  { id: "woodcut", name: "Woodcut" },
  { id: "saga", name: "Saga" },
  { id: "tabletop", name: "War table" },
  { id: "raid", name: "Night raid" },
  { id: "winter", name: "Winter" },
];

const FULL = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

// what every look pass can read: the frame, the depth, where a pixel is in the world
const GEO = `
uniform sampler2D tIn, tDepth; uniform mat4 uProjInv, uViewInv; uniform vec3 uCamPos; uniform vec2 uRes; uniform float uTime;
varying vec2 vUv;
vec3 viewAt(vec2 uv){ float d = texture2D(tDepth, uv).r; vec4 p = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
float h1(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float h3(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y); }
float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
float lum(vec3 c){ return dot(c, vec3(0.3, 0.59, 0.11)); }
// position, normal (both world) and distance of the surface under a pixel; sky = 1 where there is none
void geo(vec2 uv, out vec3 W, out vec3 N, out float dist, out float sky){
  vec2 px = 1.0 / uRes;
  sky = step(0.99999, texture2D(tDepth, uv).r);
  vec3 P = viewAt(uv), L = viewAt(uv - vec2(px.x, 0.0)), R = viewAt(uv + vec2(px.x, 0.0)), D = viewAt(uv - vec2(0.0, px.y)), U = viewAt(uv + vec2(0.0, px.y));
  vec3 dx = abs(R.z - P.z) < abs(P.z - L.z) ? R - P : P - L, dy = abs(U.z - P.z) < abs(P.z - D.z) ? U - P : P - D;
  N = normalize(mat3(uViewInv) * normalize(cross(dx, dy)));
  W = (uViewInv * vec4(P, 1.0)).xyz; dist = length(P);
}
// outline strength: steps in depth, and creases (where inverse depth stops being flat)
float edgeAt(vec2 uv, float w, float kStep, float kCrease){
  vec2 px = w / uRes;
  float z0 = -viewAt(uv).z, zl = -viewAt(uv - vec2(px.x, 0.0)).z, zr = -viewAt(uv + vec2(px.x, 0.0)).z, zd = -viewAt(uv - vec2(0.0, px.y)).z, zu = -viewAt(uv + vec2(0.0, px.y)).z;
  float st = max(max(abs(zl - z0), abs(zr - z0)), max(abs(zd - z0), abs(zu - z0))) / z0;
  float i0 = 1.0 / z0, lap = (abs(1.0 / zl + 1.0 / zr - 2.0 * i0) + abs(1.0 / zd + 1.0 / zu - 2.0 * i0)) / i0;
  // only the nearer side of a step draws the line, so lines do not double
  float near = step(z0, min(min(zl, zr), min(zd, zu)) + z0 * 0.02);
  return max(smoothstep(kStep, kStep * 2.5, st) * near, smoothstep(kCrease, kCrease * 3.0, lap));
}
// world-anchored noise on a surface: three planes blended by the normal
float tri(vec3 W, vec3 N, float s){ vec3 a = abs(N); a /= a.x + a.y + a.z;
  return n2(W.yz * s) * a.x + n2(W.xz * s + 17.0) * a.y + n2(W.xy * s + 31.0) * a.z; }
vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
vec3 lin(vec3 c){ return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }
`;

// the structure of the picture: the direction of edges and strokes (half size)
const TENSOR = `${GEO}
  void main(){ vec2 p = 1.5 / uRes;
    vec3 a = texture2D(tIn, vUv + vec2(-p.x, -p.y)).rgb, b = texture2D(tIn, vUv + vec2(0.0, -p.y)).rgb, c = texture2D(tIn, vUv + vec2(p.x, -p.y)).rgb;
    vec3 d = texture2D(tIn, vUv + vec2(-p.x, 0.0)).rgb, f = texture2D(tIn, vUv + vec2(p.x, 0.0)).rgb;
    vec3 g = texture2D(tIn, vUv + vec2(-p.x, p.y)).rgb, h = texture2D(tIn, vUv + vec2(0.0, p.y)).rgb, i = texture2D(tIn, vUv + vec2(p.x, p.y)).rgb;
    vec3 sx = (c + 2.0 * f + i - a - 2.0 * d - g) * 0.25, sy = (g + 2.0 * h + i - a - 2.0 * b - c) * 0.25;
    gl_FragColor = vec4(dot(sx, sx), dot(sy, sy), dot(sx, sy), 1.0); }`;
const TBLUR = `${GEO} uniform vec2 uDir;
  void main(){ vec4 s = vec4(0.0); float w = 0.0;
    for (int i = -4; i <= 4; i++) { float k = exp(-float(i * i) / 8.0); s += texture2D(tIn, vUv + uDir * float(i)) * k; w += k; }
    gl_FragColor = s / w; }`;
// anisotropic Kuwahara with polynomial sector weights: eight sectors of an ellipse laid along
// the strokes; each pixel takes the mean of the calmest sectors. Brushes grow toward the eye.
const KUW = `${GEO} uniform sampler2D tTensor; uniform float uRadius, uNear;
  void main(){
    vec3 t = texture2D(tTensor, vUv).xyz;
    float lam1 = 0.5 * (t.y + t.x + sqrt(max(0.0, (t.y - t.x) * (t.y - t.x) + 4.0 * t.z * t.z)));
    float lam2 = 0.5 * (t.y + t.x - sqrt(max(0.0, (t.y - t.x) * (t.y - t.x) + 4.0 * t.z * t.z)));
    vec2 v = vec2(lam1 - t.x, -t.z); v = length(v) > 0.0 ? normalize(v) : vec2(0.0, 1.0);
    float phi = -atan(v.y, v.x), A = lam1 + lam2 > 0.0 ? (lam1 - lam2) / (lam1 + lam2) : 0.0;
    float z = -viewAt(vUv).z, rad = uRadius * clamp(uNear / max(z, 1.0), 0.45, 1.25);
    float a = rad * clamp((1.0 + A) / 1.0, 0.1, 2.0), b = rad * clamp(1.0 / (1.0 + A), 0.1, 2.0);
    float cp = cos(phi), sp = sin(phi);
    mat2 SR = mat2(a * cp, -b * sp, a * sp, b * cp);   // disk -> ellipse in pixels
    vec2 px = 1.0 / uRes;
    vec4 m[8]; vec3 s[8];
    for (int k = 0; k < 8; k++) { m[k] = vec4(0.0); s[k] = vec3(0.0); }
    const float zeta = 0.5; const float eta = (0.5 + 0.92388) / 0.146447;
    for (int j = -4; j <= 4; j++) for (int i = -4; i <= 4; i++) {
      vec2 o = vec2(float(i), float(j)) / 4.0; if (dot(o, o) > 1.0) continue;
      vec3 c = texture2D(tIn, vUv + (o * SR) * px).rgb;
      float w[8]; float sum = 0.0;
      float vxx = zeta - eta * o.x * o.x, vyy = zeta - eta * o.y * o.y, q;
      q = max(0.0, o.y + vxx); w[0] = q * q; q = max(0.0, -o.x + vyy); w[2] = q * q;
      q = max(0.0, -o.y + vxx); w[4] = q * q; q = max(0.0, o.x + vyy); w[6] = q * q;
      vec2 r = 0.70710678 * vec2(o.x - o.y, o.x + o.y);
      vxx = zeta - eta * r.x * r.x; vyy = zeta - eta * r.y * r.y;
      q = max(0.0, r.y + vxx); w[1] = q * q; q = max(0.0, -r.x + vyy); w[3] = q * q;
      q = max(0.0, -r.y + vxx); w[5] = q * q; q = max(0.0, r.x + vyy); w[7] = q * q;
      for (int k = 0; k < 8; k++) sum += w[k];
      float g = exp(-3.125 * dot(o, o)) / max(sum, 1e-4);
      for (int k = 0; k < 8; k++) { float wk = w[k] * g; m[k] += vec4(c * wk, wk); s[k] += c * c * wk; }
    }
    vec4 o = vec4(0.0);
    for (int k = 0; k < 8; k++) { vec3 mu = m[k].rgb / max(m[k].w, 1e-5); vec3 va = abs(s[k] / max(m[k].w, 1e-5) - mu * mu);
      float sg = va.r + va.g + va.b; float w = 1.0 / (1.0 + pow(sg * 2500.0, 3.0)) + 1e-6; o += vec4(mu * w, w); }
    gl_FragColor = vec4(o.rgb / max(o.w, 1e-5), 1.0); }`;

// oil: the Kuwahara paint, its loaded edges catching a little light, rich darks, linen under it
const OIL = `${GEO} uniform sampler2D tPaint, tTensor;
  void main(){
    vec3 W, N; float dist, sky; geo(vUv, W, N, dist, sky);
    vec2 px = 1.0 / uRes;
    vec3 c = texture2D(tPaint, vUv).rgb;
    // relief of the paint: brighter on the side of each stroke edge toward the upper left
    float l0 = lum(c), l1 = lum(texture2D(tPaint, vUv + vec2(-1.5, 1.5) * px).rgb);
    float bristle = sky > 0.5 ? n2(vUv * uRes * vec2(0.02, 0.35)) : tri(W, N, 9.0 / clamp(dist * 0.05, 0.5, 4.0)) * 0.6 + tri(W, N, 31.0 / clamp(dist * 0.05, 0.5, 4.0)) * 0.4;
    c *= 1.0 + clamp((l0 - l1) * 2.5, -0.08, 0.08) + (bristle - 0.5) * 0.07;
    // rich darks: deeper and warmer in the shade, the lights a touch creamier
    float l = lum(c);
    c = mix(c * vec3(0.86, 0.82, 0.92), c, smoothstep(0.05, 0.4, l));
    c = mix(vec3(lum(c)), c, 1.12);
    c = pow(c, vec3(1.03)) * vec3(1.03, 1.0, 0.94);
    // canvas: a fine linen weave pressed into the paint, strongest in thin passages
    vec2 q = gl_FragCoord.xy * 0.5;
    float weave = (sin(q.x * 3.14159) * sin(q.y * 3.14159 + floor(q.x) * 1.57)) * 0.5 + 0.5;
    c *= 1.0 - 0.035 * weave * (1.0 - smoothstep(0.2, 0.7, l));
    vec2 v = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0); c *= 1.0 - 0.22 * smoothstep(0.4, 1.0, length(v));
    gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0); }`;

// ink and wash: soft colour washes on rough paper, pigment pooling at wash edges and settling in
// the paper's tooth, a wandering pen line of varying weight
const WASH = `${GEO}
  void main(){ vec2 p = 2.0 / uRes; vec3 s = vec3(0.0); float w = 0.0;
    for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) { float k = exp(-float(i * i + j * j) / 4.0); s += texture2D(tIn, vUv + vec2(i, j) * p).rgb * k; w += k; }
    gl_FragColor = vec4(s / w, 1.0); }`;
const INK = `${GEO} uniform sampler2D tWash;
  void main(){
    vec3 W, N; float dist, sky; geo(vUv, W, N, dist, sky);
    vec2 px = 1.0 / uRes;
    float fs = 1.0 / clamp(dist * 0.04, 0.4, 6.0);   // marks keep their size on screen, anchored to the surface
    // the wash wanders a little off the drawing, as a loose wash does
    vec2 wob = (vec2(tri(W, N, 0.7 * fs), tri(W + 5.0, N, 0.7 * fs)) - 0.5) * 3.0 * px;
    vec3 c = texture2D(tWash, vUv + wob).rgb;
    // simplify: a few soft value steps, colour kept but quieter
    float l = lum(c), lq = (floor(l * 5.0) + smoothstep(0.35, 0.65, fract(l * 5.0))) / 5.0;
    c = mix(c, c * (lq / max(l, 1e-3)), 0.6); c = mix(vec3(lum(c)), c, 0.85);
    // pigment pools at the edge of a wash
    float g = length(texture2D(tWash, vUv + wob + vec2(3.0, 0.0) * px).rgb - texture2D(tWash, vUv + wob - vec2(3.0, 0.0) * px).rgb)
            + length(texture2D(tWash, vUv + wob + vec2(0.0, 3.0) * px).rgb - texture2D(tWash, vUv + wob - vec2(0.0, 3.0) * px).rgb);
    // transparent pigment over paper: the colour as how much light it lets through; lights left as paper
    vec3 paper = vec3(0.96, 0.93, 0.86) * (0.97 + 0.03 * n2(gl_FragCoord.xy * 0.35)) * (0.985 + 0.015 * n2(gl_FragCoord.xy * 0.03));
    vec3 dens = -log(clamp(c * 1.08 + 0.04, 0.03, 1.0));
    float gran = sky > 0.5 ? 0.5 : tri(W, N, 14.0 * fs) * 0.6 + tri(W, N, 43.0 * fs) * 0.4;
    dens *= 0.82 + 0.42 * gran + smoothstep(0.03, 0.2, g) * 0.35;
    dens *= 1.0 - smoothstep(0.62, 0.86, l) * 0.85;
    c = paper * exp(-dens * 0.95);
    // the pen: outlines where things stand against each other and where planes fold
    float wgt = 1.0 + 0.8 * n3(W * 0.9 * fs);
    float e = edgeAt(vUv + (vec2(tri(W, N, 2.3 * fs), tri(W + 9.0, N, 2.3 * fs)) - 0.5) * 2.0 * px, wgt, 0.03, 0.012);
    e *= smoothstep(0.25, 0.5, n3(W * 0.35 * fs + 3.0)) * 0.35 + 0.65;   // the line lifts here and there
    e *= 1.0 - smoothstep(60.0, 200.0, dist) * 0.6;
    c = mix(c, vec3(0.16, 0.12, 0.1), clamp(e, 0.0, 1.0) * 0.85);
    vec2 v = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0); c = mix(c, paper * 0.92, smoothstep(0.62, 1.05, length(v)) * 0.6);
    gl_FragColor = vec4(c, 1.0); }`;

// woodcut / engraving: tone cut as lines that follow the surfaces (along walls, across slopes),
// crossed in the shade, a heavy outline, sepia ink on old paper with a second warm plate on roofs
const WOOD = `${GEO} uniform sampler2D tTone;
  // lines along a surface coordinate u: about 4 pixels apart (two octaves blended so spacing
  // never jumps), thicker where the tone is darker
  float hatch(float u, float dark, float wob){
    float lev = log2(max(fwidth(u), 1e-5) * 4.5), s = exp2(floor(lev)), f = fract(lev);
    float a = abs(fract(u / s + wob) - 0.5) * 2.0, b = abs(fract(u / (s * 2.0) + wob) - 0.5) * 2.0;
    float w = dark * 0.9;
    float ia = 1.0 - smoothstep(w - 0.22, w + 0.22, a), ib = 1.0 - smoothstep(w * 0.6 - 0.12, w * 0.6 + 0.12, b);
    return mix(ia, ib, f) * step(0.02, dark); }
  void main(){
    vec3 W, N; float dist, sky; geo(vUv, W, N, dist, sky);
    vec2 px = 1.0 / uRes;
    vec3 c = texture2D(tTone, vUv).rgb, cs = texture2D(tIn, vUv).rgb;
    float t = lum(c);
    t = smoothstep(0.04, 0.8, t); t = pow(t, 1.15);
    vec3 paper = vec3(0.93, 0.87, 0.74) * (0.94 + 0.06 * n2(gl_FragCoord.xy * 0.012)) * (0.97 + 0.03 * n2(gl_FragCoord.xy * 0.4));
    vec3 inkc = vec3(0.16, 0.1, 0.07);
    // the cutting directions on this surface
    vec3 up = vec3(0.0, 1.0, 0.0);
    vec3 T = abs(N.y) > 0.8 ? normalize(vec3(1.0, 0.0, 0.35)) : normalize(cross(up, N));
    vec3 B = normalize(cross(N, T));
    float wob = (n3(W * 0.6) - 0.5) * 0.35;
    float ink = 0.0;
    if (sky < 0.5) {
      float d = 1.0 - t;
      ink = max(ink, hatch(dot(W, B), d * 0.95, wob));
      ink = max(ink, hatch(dot(W, T), smoothstep(0.42, 0.95, d) * 0.85, wob * 1.3));
      ink = max(ink, hatch(dot(W, normalize(T + B)) * 1.3, smoothstep(0.72, 1.0, d) * 0.8, wob));
      ink = max(ink, smoothstep(0.88, 0.97, d));
    } else {
      // sky: fine level lines thinning toward the light
      float y = gl_FragCoord.y / 3.2;
      ink = (1.0 - smoothstep(0.0, 0.5, abs(fract(y) - 0.5) * 2.0 - (1.0 - t) * 0.7 + 0.2)) * 0.6 * (1.0 - t);
    }
    float e = edgeAt(vUv, 1.6, 0.04, 0.03) * (1.0 - smoothstep(160.0, 380.0, dist) * 0.6);
    ink = max(ink, e);
    // print irregularity: ink a little thin in places
    ink *= 0.86 + 0.14 * n2(gl_FragCoord.xy * 0.08 + 3.0);
    // second plate: a warm red-brown laid under the lines on roofs and brick
    float warmth = clamp((cs.r - cs.b) * 3.0 - 0.15, 0.0, 1.0) * (1.0 - sky);
    vec3 base = mix(paper, paper * vec3(0.86, 0.62, 0.46), warmth * 0.75);
    c = mix(base, inkc, clamp(ink, 0.0, 1.0));
    vec2 v = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0); c *= 1.0 - 0.15 * smoothstep(0.55, 1.1, length(v));
    gl_FragColor = vec4(c, 1.0); }`;

// saga: flat banded colour from a short list of noble pigments, a firm umber outline
const SAGA = `${GEO} uniform sampler2D tPaint;
  void main(){
    vec3 W, N; float dist, sky; geo(vUv, W, N, dist, sky);
    vec3 c = texture2D(tPaint, vUv).rgb;
    float l = lum(c);
    // the palette: oxblood, ochre, parchment, forest, slate, umber, moss
    vec3 P[7]; P[0] = vec3(0.62, 0.2, 0.14); P[1] = vec3(0.78, 0.58, 0.26); P[2] = vec3(0.9, 0.84, 0.68);
    P[3] = vec3(0.24, 0.38, 0.2); P[4] = vec3(0.36, 0.45, 0.56); P[5] = vec3(0.46, 0.32, 0.2); P[6] = vec3(0.5, 0.52, 0.3);
    vec3 ch = mix(vec3(1.0), c / max(l, 0.02), 2.2);
    int bi = 0; float bd = 1e9;
    for (int i = 0; i < 7; i++) { vec3 pc = mix(vec3(1.0), P[i] / lum(P[i]), 1.0); float d = dot(ch - pc, ch - pc) + (i == 0 ? 0.35 : 0.0); if (d < bd) { bd = d; bi = i; } }
    vec3 pick = P[0]; for (int i = 0; i < 7; i++) if (i == bi) pick = P[i];
    // value in four bands, the band edges kept crisp but not jagged
    float x = l * 5.0, fx = fract(x), aa = fwidth(x) * 0.75;
    float band = (floor(x) + smoothstep(1.0 - aa, 1.0, fx)) / 5.0;
    band = clamp(band + 0.1, 0.12, 1.0);
    vec3 o = pick / lum(pick) * band;
    o = mix(o, mix(vec3(0.2, 0.22, 0.32), o, 0.55), smoothstep(0.3, 0.12, band));   // shade bands lean to slate
    o = mix(o, c * band / max(l, 0.02), 0.3);
    if (sky > 0.5) { float y = floor(vUv.y * 6.0) / 6.0; o = mix(vec3(0.86, 0.78, 0.6), vec3(0.42, 0.52, 0.62), smoothstep(0.55, 1.0, y)); }
    float e = edgeAt(vUv, 1.3, 0.035, 0.035) * (1.0 - smoothstep(150.0, 400.0, dist) * 0.6);
    o = mix(o, vec3(0.13, 0.08, 0.06), clamp(e, 0.0, 1.0) * 0.92);
    vec2 v = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0); o *= 1.0 - 0.18 * smoothstep(0.5, 1.05, length(v));
    gl_FragColor = vec4(clamp(o, 0.0, 1.0), 1.0); }`;

// war table: a miniature under studio light. Tilt-shift blur above and below the plane in focus.
const BLUR = `${GEO} uniform vec2 uDir;
  void main(){ vec3 s = vec3(0.0); float w = 0.0;
    for (int i = -6; i <= 6; i++) { float k = exp(-float(i * i) / 18.0); s += texture2D(tIn, vUv + uDir * float(i)).rgb * k; w += k; }
    gl_FragColor = vec4(s / w, 1.0); }`;
const TABLE = `${GEO} uniform sampler2D tBlur; uniform float uFocus;
  void main(){
    vec3 c = texture2D(tIn, vUv).rgb, b = texture2D(tBlur, vUv).rgb;
    float z = -viewAt(vUv).z;
    float k = smoothstep(0.08, 0.36, abs(vUv.y - 0.44)) ;
    k = max(k, smoothstep(0.25, 0.9, abs(1.0 / max(z, 0.1) - 1.0 / uFocus) * uFocus * 1.2));
    c = mix(c, b, clamp(k, 0.0, 1.0));
    c = mix(vec3(lum(c)), c, 1.28);
    c = (c - 0.5) * 1.08 + 0.5;
    vec2 v = (vUv - vec2(0.5, 0.47)) * vec2(uRes.x / uRes.y, 1.0);
    c *= mix(vec3(1.04, 1.0, 0.95), vec3(0.32, 0.27, 0.24), smoothstep(0.28, 0.95, length(v)));
    gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0); }`;

export function makeLooks(post) {
  const mk = (frag, extra = {}) => new THREE.ShaderMaterial({
    uniforms: { tIn: { value: null }, tDepth: post.common.tDepth, uProjInv: post.common.uProjInv, uViewInv: post.air.uViewInv, uCamPos: post.air.uCamPos, uRes: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 }, ...extra },
    vertexShader: FULL, fragmentShader: frag, depthTest: false, depthWrite: false,
  });
  const M = {
    tensor: mk(TENSOR), tblur: mk(TBLUR, { uDir: { value: new THREE.Vector2() } }),
    kuw: mk(KUW, { tTensor: { value: null }, uRadius: { value: 4 }, uNear: { value: 60 } }),
    oil: mk(OIL, { tPaint: { value: null }, tTensor: { value: null } }),
    wash: mk(WASH), ink: mk(INK, { tWash: { value: null } }),
    wood: mk(WOOD, { tTone: { value: null } }),
    saga: mk(SAGA, { tPaint: { value: null } }),
    blur: mk(BLUR, { uDir: { value: new THREE.Vector2() } }), table: mk(TABLE, { tBlur: { value: null }, uFocus: { value: 60 } }),
  };
  const half = () => [post.hA, post.hB, post.hC];
  const res = (m, rt) => { m.uniforms.uRes.value.set(rt ? rt.width : post.w, rt ? rt.height : post.h); return m; };
  const run = (m, src, dst) => { m.uniforms.tIn.value = src; res(m, dst); post.pass(m, dst); };
  // the paint (oil and saga): structure, smoothed, then the brush
  function paint(src, radius) {
    const [A, B, C] = half();
    run(M.tensor, src, A);
    M.tblur.uniforms.uDir.value.set(1 / A.width, 0); run(M.tblur, A.texture, B);
    M.tblur.uniforms.uDir.value.set(0, 1 / A.height); run(M.tblur, B.texture, A);
    M.kuw.uniforms.tTensor.value = A.texture; M.kuw.uniforms.uRadius.value = radius; M.kuw.uniforms.uNear.value = 60;
    run(M.kuw, src, C);
    return C.texture;
  }
  const passes = {
    oil(src) { M.oil.uniforms.tPaint.value = paint(src, 4.5); M.oil.uniforms.tTensor.value = post.hA.texture; run(M.oil, src, null); },
    saga(src) { M.saga.uniforms.tPaint.value = paint(src, 5); run(M.saga, src, null); },
    ink(src) { run(M.wash, src, post.hA); M.ink.uniforms.tWash.value = post.hA.texture; run(M.ink, src, null); },
    woodcut(src) { run(M.wash, src, post.hA); M.wood.uniforms.tTone.value = post.hA.texture; run(M.wood, src, null); },
    tabletop(src, focus) {
      M.blur.uniforms.uDir.value.set(1.6 / post.hA.width, 0); run(M.blur, src, post.hA);
      M.blur.uniforms.uDir.value.set(0, 1.6 / post.hA.height); run(M.blur, post.hA.texture, post.hB);
      M.table.uniforms.tBlur.value = post.hB.texture; M.table.uniforms.uFocus.value = focus; run(M.table, src, null);
    },
  };
  return { passes, mats: M };
}
