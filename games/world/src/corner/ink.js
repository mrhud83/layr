// Ink and paint: up close the frame is painted and inked like a feature-animation background;
// far off it stays the photograph, with only a faint fine line on the outlines. Behind a flag:
// ?inkwash=1 (or 0.6 / 1.4 for a lighter or heavier hand) and ?inklines=1 for the authored
// strokes; off by default. No paper, grain, granulation or dither anywhere: clean painted surfaces,
// lines fixed to the world, so a moving camera stays still like a painted film.
//
// The blend is per pixel, by distance from the eye: full treatment nearer than uStyleN (38 m),
// the photograph beyond uStyleF (75 m), and past that only silhouettes and the houses' mass lines
// at uResid (22 %) opacity, thin. So a street view keeps photoreal roofs beyond its inked foreground.
//
// Passes after the lens (post.js):
//  0. STROKES (inklines.js, when on): the pen lines authored from the house geometry and the lanes'
//     ruts and stones, drawn into their own one-channel picture, cut against the scene's depth.
//  1. WASH (half size, twice; once at quarter size on phones): a bilateral filter (13 taps) takes
//     the photo's texture noise out and keeps the shapes; alpha keeps the mean lightness.
//  2. INK (full size): the paint (the wash, its values gathered into soft steps, a few soft stains
//     fixed to the walls, warm sun and cool luminous shade with a little bounce, the ground laid in
//     earth tones, pigment darkening at the edges of washes), screen-space lines from the depth for
//     silhouettes and tree crowns, then the authored strokes; all faded to the photograph with distance.
// Cost per full-size pixel, desktop: wash ~7 reads (2 x 13 taps + depth at 1/4 the pixels); ink
// 14 depth + 1 frame + 1 wash + 1 strokes = ~17 reads, light ALU. Targets added: the strokes
// picture (full, RGBA8), two washes (half, RGBA8), the finished frame (full, RGBA8). Phone tier:
// one wash at 1/16 the pixels, ink 8 depth + 3 = ~11 reads, strokes of priority 2-3 only.
import * as THREE from "three";
import { featureStrokes, strokeMesh } from "./inklines.js";

const FULL = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const COMMON = `
uniform sampler2D tDepth; uniform mat4 uProj, uProjInv, uViewInv; uniform vec3 uCamPos;
float zLin(float d){ return uProj[3][2] / (d * 2.0 - 1.0 + uProj[2][2]); }   // distance along the view axis
float zAt(vec2 uv){ return zLin(texture2D(tDepth, uv).r); }
float lum(vec3 c){ return dot(c, vec3(0.3, 0.59, 0.11)); }
float hh(vec3 p){ p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hh(i), hh(i + vec3(1, 0, 0)), f.x), mix(hh(i + vec3(0, 1, 0)), hh(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(hh(i + vec3(0, 0, 1)), hh(i + vec3(1, 0, 1)), f.x), mix(hh(i + vec3(0, 1, 1)), hh(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
// noise fixed to the world whose grain keeps about the same size on screen: two octaves a
// factor two apart, blended by distance, so a dolly changes it smoothly and an orbit not at all
float pyr(vec3 A, float sz){ float L = log2(max(sz, 1e-3)), f = fract(L), s0 = exp2(floor(L));
  return mix(n3(A / s0), n3(A / (s0 * 2.0) + 11.3), f); }
`;

const WASH = `${COMMON} uniform sampler2D tIn; uniform vec2 uSrcPx; uniform float uR, uTol; varying vec2 vUv;
  // a bilateral wash: neighbours of like colour are averaged (texture noise goes), unlike ones are
  // not (edges and shapes stay). 12 taps on a disc whose size is set in pixels, smaller far away.
  void main(){
    float z = zAt(vUv);
    float r = uR * mix(1.0, 1.25, smoothstep(40.0, 400.0, z));   // far a little broader: gentle simplification
    vec3 c0 = texture2D(tIn, vUv).rgb, acc = c0; float ws = 1.0, box = lum(c0);
    for (int i = 0; i < 12; i++) {
      float fi = float(i), a = fi * 2.39996 + 0.5, rr = r * sqrt((fi + 0.5) / 12.0) * 1.6;
      vec3 c = texture2D(tIn, vUv + vec2(cos(a), sin(a)) * rr * uSrcPx).rgb;
      vec3 d = c - c0; float w = exp(-dot(d, d) * uTol);
      acc += c * w; ws += w; box += lum(c);
    }
    gl_FragColor = vec4(acc / ws, box / 13.0);
  }`;

const INK = (phone) => `${COMMON}
  uniform sampler2D tIn, tWash, tLines; uniform float uAuth; uniform vec2 uRes; uniform vec3 uSunW, uFogC; uniform float uFocus, uK, uScale, uDbg, uStyleN, uStyleF, uResid;
  varying vec2 vUv;
  const vec3 INKC = vec3(0.24, 0.16, 0.10);       // warm dark sepia, not black
  const vec3 PAPER = vec3(0.965, 0.925, 0.84);
  float stripe(float v, float wd){ float f = abs(fract(v) - 0.5) * 2.0, fw = fwidth(v) * 2.0; return 1.0 - smoothstep(wd - fw, wd + fw, f); }
  void main(){
    vec2 px = 1.0 / uRes;
    float d0 = texture2D(tDepth, vUv).r, sky = step(0.99999, d0);
    vec3 orig = texture2D(tIn, vUv).rgb; vec4 wash = texture2D(tWash, vUv);
    vec4 pp = uProjInv * vec4(vUv * 2.0 - 1.0, d0 * 2.0 - 1.0, 1.0); vec3 P = pp.xyz / pp.w;
    vec3 W = (uViewInv * vec4(P, 1.0)).xyz, rd = normalize(W - uCamPos);
    float dist = sky > 0.5 ? 1e4 : length(P);
    float wpp = 2.0 * max(-P.z, 0.05) / (uProj[1][1] * uRes.y);          // metres per pixel here
    vec3 A = sky > 0.5 ? rd * 600.0 : W;                                    // where the noise is fixed
    float wppA = sky > 0.5 ? 600.0 * 2.0 / (uProj[1][1] * uRes.y) : wpp;
    // the surface's facing, from the depth round the pixel
    vec3 N = vec3(0.0, 1.0, 0.0);
    if (sky < 0.5) {
      ${phone ? `vec4 R4 = uProjInv * vec4((vUv + vec2(px.x, 0.0)) * 2.0 - 1.0, texture2D(tDepth, vUv + vec2(px.x, 0.0)).r * 2.0 - 1.0, 1.0);
      vec4 U4 = uProjInv * vec4((vUv + vec2(0.0, px.y)) * 2.0 - 1.0, texture2D(tDepth, vUv + vec2(0.0, px.y)).r * 2.0 - 1.0, 1.0);
      N = normalize(mat3(uViewInv) * normalize(cross(R4.xyz / R4.w - P, U4.xyz / U4.w - P)));`
      : `vec2 o[4]; o[0] = vec2(px.x, 0.0); o[1] = vec2(-px.x, 0.0); o[2] = vec2(0.0, px.y); o[3] = vec2(0.0, -px.y);
      vec3 Q[4];
      for (int i = 0; i < 4; i++) { vec4 q = uProjInv * vec4((vUv + o[i]) * 2.0 - 1.0, texture2D(tDepth, vUv + o[i]).r * 2.0 - 1.0, 1.0); Q[i] = q.xyz / q.w; }
      vec3 dx = abs(Q[0].z - P.z) < abs(P.z - Q[1].z) ? Q[0] - P : P - Q[1], dy = abs(Q[2].z - P.z) < abs(P.z - Q[3].z) ? Q[2] - P : P - Q[3];
      N = normalize(mat3(uViewInv) * normalize(cross(dx, dy)));`}
    }
    float l0 = lum(orig), l0w0 = l0;
    // leaves: green against red and blue, judged relative to the lightness so pale hazy crowns count too
    float leafy = max(smoothstep(0.02, 0.12, (wash.g - max(wash.r * 0.93, wash.b * 1.05)) / max(lum(wash.rgb), 0.04)),
                      smoothstep(0.03, 0.14, (orig.g - max(orig.r * 0.93, orig.b * 1.05)) / max(l0w0, 0.04))) * (1.0 - sky);
    float shade = (1.0 - smoothstep(0.05, 0.2, l0)) * (1.0 - sky);
    float facing = sky > 0.5 ? 1.0 : dot(N, uSunW);
    float F = max(uFocus, 22.0);
    // near: inked and painted; far: the photograph, with only a faint fine ink on the outlines.
    // Blended per pixel by the distance from the eye, so a street view keeps photoreal roofs beyond.
    float near = sky > 0.5 ? 0.0 : 1.0 - smoothstep(uStyleN, uStyleF, dist);

    // ---- the paint ----
    // up close the photo's texture goes: the frame is laid in from the wash (two bilateral passes,
    // the noise of plaster and mud gone, the shapes kept), its values gathered into a few soft steps
    float kk = clamp(uK, 0.0, 1.4), notSky = 1.0 - sky;
    float flat0 = min(0.7, 0.6 * kk) * notSky + 0.3 * kk * sky;
    vec3 col = mix(orig, wash.rgb, flat0);
    { float lv = max(lum(col), 1e-3), b = lv * 5.0, lq = (floor(b) + smoothstep(0.3, 0.7, fract(b))) / 5.0;
      col *= mix(1.0, clamp(lq / lv, 0.6, 1.5), 0.32 * min(kk, 1.0) * notSky * (1.0 - leafy * 0.5)); }
    float sunF0 = sky > 0.5 ? 0.5 : smoothstep(-0.05, 0.45, facing) * smoothstep(0.1, 0.3, l0);
    // painted relief: the structure of the surface (stones, tiles, planks, joints) given a lit top
    // edge and a shadow under it, as a background painter models each one; from the wash, so the
    // photo's noise is not brought back, and only where the shapes are bigger than a couple of pixels
    if (sky < 0.5) {
      vec2 up = vec2(0.0, 1.5 * px.y);
      float e = lum(texture2D(tWash, vUv - up).rgb) - lum(texture2D(tWash, vUv + up).rgb);
      col *= 1.0 + clamp(e * 3.0, -0.2, 0.2) * min(kk, 1.0) * (1.0 - leafy * 0.6) * (1.0 - smoothstep(0.08, 0.3, wpp));
    }
    // brush-mottled stains on the walls and the road: a few soft blotches of the same pigment,
    // a little darker and warmer, with a darker rim where the wash dried (fixed in metres, so they
    // are the wall's own, not the screen's)
    if (sky < 0.5) {
      float m1 = n3(W * 0.55 + 4.1) * 0.65 + n3(W * 1.7 + 9.3) * 0.35;
      float fine = 1.0 - smoothstep(0.02, 0.06, wpp);   // (stains only where they are bigger than a pixel: no shimmer)
      float st0 = smoothstep(0.6, 0.72, m1) * fine, rim = smoothstep(0.58, 0.62, m1) * (1.0 - smoothstep(0.62, 0.68, m1)) * fine;
      col *= mix(vec3(1.0), vec3(0.9, 0.86, 0.8), st0 * 0.7 * min(kk, 1.0) * (1.0 - leafy));
      col *= 1.0 - rim * 0.07 * min(kk, 1.0) * (1.0 - leafy);
    }
    // the ground up close: soft earth tones, the photo's pale patches folded into the earth
    { float gnd = smoothstep(0.8, 0.92, N.y) * (1.0 - leafy) * notSky * min(kk, 1.0) * (1.0 - smoothstep(60.0, 160.0, dist));
      float lv = lum(col); vec3 earth = mix(vec3(0.36, 0.27, 0.19), vec3(0.84, 0.72, 0.54), smoothstep(0.05, 0.8, min(lv, 0.72)));
      col = mix(col, earth * (0.85 + 0.3 * smoothstep(0.0, 0.6, sunF0)), gnd * 0.3); }
    // brushwork in the surface itself: dry-brush strokes laid in the surface's own plane, fixed in
    // metres (so they hold still as the eye moves), a fine and a broad layer, each let go before it
    // gets smaller than a few pixels; lifted in the light (impasto), sunk in the shade, broken colour
    if (sky < 0.5) {
      vec3 an = abs(N); bool flatS = an.y > max(an.x, an.z);
      vec2 uvp = flatS ? W.xz : an.x > an.z ? vec2(W.z, W.y) : vec2(W.x, W.y);
      float b1 = n3(vec3(uvp.x * 2.6, uvp.y * 11.0, 3.0)) - 0.5;          // fine strokes, laid level
      float b2 = n3(vec3(uvp.x * 0.7, uvp.y * 2.8, 7.0)) - 0.5;           // broad strokes
      float f1 = 1.0 - smoothstep(0.012, 0.035, wpp), f2 = 1.0 - smoothstep(0.05, 0.16, wpp);
      float br = (b1 * f1 * 0.6 + b2 * f2 * 0.4) * min(kk, 1.0) * (1.0 - leafy * 0.7);
      float lv = lum(col);
      col *= 1.0 + br * mix(0.22, 0.34, smoothstep(0.35, 0.75, lv));
      col += vec3(0.03, 0.012, -0.02) * br * 2.0 * smoothstep(0.3, 0.7, lv);   // a warmer touch on the lifted strokes
      // moss and damp on the faces turned from the sun's side of the sky (north: -z), lower down most
      float north = smoothstep(0.3, 0.8, -N.z) * (1.0 - an.y) * (1.0 - leafy);
      float mo = smoothstep(0.45, 0.7, n3(W * 0.8 + 2.0) * 0.7 + n3(W * 3.1) * 0.3) * f2;
      col = mix(col, col * vec3(0.78, 0.86, 0.62), north * mo * 0.6 * min(kk, 1.0));
    }
    // pigment pooling at the edge of a wash: the darker side of a step in value darkens more
    col *= 1.0 - clamp(wash.a - lum(wash.rgb), 0.0, 0.25) * 2.2 * uK;
    float l1 = lum(col);
    // the light: warm where the sun falls, a cool blue-violet glaze where it does not
    float sunF = sky > 0.5 ? 0.5 : smoothstep(-0.05, 0.45, facing) * smoothstep(0.12, 0.35, l1);
    col *= mix(vec3(1.0), mix(vec3(0.9, 0.92, 1.06), vec3(1.07, 1.0, 0.86), sunF), 0.6 * min(kk, 1.0) * notSky);
    col = mix(col, col * vec3(0.88, 0.9, 1.08), shade * 0.4 * uK);
    // a soft bounce: shade picks up a little of the warm ground and walls it faces
    col += vec3(0.05, 0.035, 0.02) * shade * (1.0 - smoothstep(0.2, 0.8, N.y)) * min(kk, 1.0) * notSky;
    { float lv = lum(col), sh = 1.0 - smoothstep(0.08, 0.4, lv), hi = smoothstep(0.55, 0.9, lv);
      vec3 g2 = col * mix(vec3(1.0), vec3(0.8, 0.84, 1.06), sh * 0.35);            // deep cool shadows
      g2 = mix(g2, g2 * vec3(1.1, 0.98, 0.8) + vec3(0.04, 0.025, 0.0), hi * 0.6);   // glowing warm lights
      vec3 mid = mix(vec3(lv), col, 1.18);                                        // a little more colour in the mids
      g2 = mix(g2, mid * vec3(1.03, 0.98, 0.93), (1.0 - sh) * (1.0 - hi) * 0.5);  // toward earth and rust
      col = mix(col, g2, min(kk, 1.0) * notSky); }
    float haze = sky > 0.5 ? 0.15 : smoothstep(F * 1.3, F * 5.0, dist);
    col = mix(col, mix(col, uFogC * (0.7 + 0.5 * lum(col)), 0.35), haze * 0.18 * uK);   // atmospheric depth, in the sky's own colour
    float hatD = 0.0, hatV = 0.0;
    // ---- ink lines ----
    float wpx = uScale * mix(2.1, 0.85, smoothstep(uStyleN * 0.25, uStyleF * 1.6, dist)) * (1.0 + 0.45 * shade + 0.25 * (1.0 - smoothstep(-0.3, 0.1, facing)));
    vec2 j = (vec2(pyr(A, 26.0 * wppA), pyr(A + 41.0, 26.0 * wppA)) - 0.5) * 0.5 * wpx * px;  // a little of the hand's wobble
    vec2 c = vUv + j, e = wpx * px;
    float zc = zAt(c);
    ${phone
      ? `float za = zAt(c + e), zb = zAt(c - e), zd = zAt(c + vec2(e.x, -e.y)), ze = zAt(c - vec2(e.x, -e.y));
      float zmin = min(min(za, zb), min(zd, ze));
      float dzA = max(max(abs(za - zc), abs(zb - zc)), max(abs(zd - zc), abs(ze - zc))), st = dzA / zc;
      float cr = abs(zc / za + zc / zb - 2.0) + abs(zc / zd + zc / ze - 2.0);`
      : `float za = zAt(c + vec2(e.x, 0.0)), zb = zAt(c - vec2(e.x, 0.0)), zd = zAt(c + vec2(0.0, e.y)), ze = zAt(c - vec2(0.0, e.y));
      float zf = zAt(c + e * 0.72), zg = zAt(c - e * 0.72), zh = zAt(c + vec2(e.x, -e.y) * 0.72), zi = zAt(c - vec2(e.x, -e.y) * 0.72);
      float zmin = min(min(min(za, zb), min(zd, ze)), min(min(zf, zg), min(zh, zi)));
      float dzA = max(max(max(abs(za - zc), abs(zb - zc)), max(abs(zd - zc), abs(ze - zc))), max(max(abs(zf - zc), abs(zg - zc)), max(abs(zh - zc), abs(zi - zc)))), st = dzA / zc;
      float cr = max(abs(zc / za + zc / zb - 2.0) + abs(zc / zd + zc / ze - 2.0), abs(zc / zf + zc / zg - 2.0) + abs(zc / zh + zc / zi - 2.0));`}
    float nearSide = step(zc, zmin + zc * 0.015);                       // only the front side of a step draws
    float kS = mix(0.03, 0.3, leafy);
    // and a step must be real in metres too: a leaf clump in front of the next is not an outline
    float mS = mix(0.12, max(4.0, 0.45 * zc), leafy);   // crowns: only their outline against what is well behind
    float lS = smoothstep(kS, kS * 2.2, st) * smoothstep(mS, mS * 2.0, dzA) * nearSide;
    lS *= 1.0 - leafy * (0.45 + 0.4 * (1.0 - smoothstep(0.3, 0.6, pyr(A + 19.0, 22.0 * wppA))));   // crowns: a light, broken contour
    float kC = 0.006 * wpx;
    float lC = smoothstep(kC, kC * 2.5, cr) * (1.0 - leafy) * (1.0 - smoothstep(0.02, 0.2, st) * (1.0 - nearSide));
    float line = max(lS, lC * 0.85 * (1.0 - uAuth)), lW = 0.0;
    ${phone ? "" : `// colour steps in the wash where the depth is smooth: timber against plaster, a door in its wall
    if (uAuth < 0.5) { vec3 ca = texture2D(tWash, c + vec2(e.x, 0.0)).rgb, cb = texture2D(tWash, c + vec2(0.0, e.y)).rgb,
           cc = texture2D(tWash, c - vec2(e.x, 0.0)).rgb, cd = texture2D(tWash, c - vec2(0.0, e.y)).rgb;
      vec3 w0 = texture2D(tWash, c).rgb; float l0w = lum(w0);
      float dmax = max(max(length(ca - w0) * step(l0w, lum(ca)), length(cb - w0) * step(l0w, lum(cb))), max(length(cc - w0) * step(l0w, lum(cc)), length(cd - w0) * step(l0w, lum(cd))));
      lW = smoothstep(mix(0.16, 0.3, smoothstep(0.6, 0.9, N.y)), mix(0.34, 0.5, smoothstep(0.6, 0.9, N.y)), dmax) * 0.6 * (1.0 - leafy) * near * (1.0 - uAuth); line = max(line, lW); }`}
    // broken here and there, as a pen lifts
    line *= 0.8 + 0.2 * smoothstep(0.1, 0.3, pyr(A + 9.0, 90.0 * wppA));   // confident: only a rare lift of the pen
    // painted at every distance (no photograph anywhere); only the lines thin out and go with distance
    // far: outlines only (silhouettes and crowns), faint, fading out into the haze
    float resid = lS * uResid * (1.0 - near) * (1.0 - smoothstep(500.0, 1400.0, dist));
    line = max(line * near * (0.78 + 0.3 * shade), resid) * clamp(uK, 0.0, 1.5);
    // the authored strokes (inklines.js): their own fade and weight are drawn in already
    float auth = uAuth > 0.5 ? texture2D(tLines, vUv).r * clamp(uK, 0.0, 1.5) : 0.0;
    line = max(line, auth);
    line *= 1.0 - 0.6 * smoothstep(0.6, 0.92, l0) * (1.0 - near);   // far ink seen through sunlit haze goes pale
    // checks: 3 the drawing alone, ink on bare paper
    if (uDbg > 2.5) { vec3 pc = PAPER;
      pc *= mix(vec3(1.0), vec3(0.55, 0.48, 0.42), clamp(hatV * 0.55 * uK, 0.0, 0.8));
      pc = mix(pc, INKC, clamp(line, 0.0, 1.0) * 0.95); gl_FragColor = vec4(pc, 1.0); return; }
    // checks: 1 the line mask (red steps, green creases, blue colour steps), 2 leafy / shade / hatching
    if (uDbg > 1.5) { gl_FragColor = vec4(leafy, hatD, hatV, 1.0); return; }
    if (uDbg > 0.5) { gl_FragColor = vec4(lS, lC, lW, 1.0); return; }
    col = mix(col, INKC * (0.75 + 0.5 * lum(col)), clamp(line, 0.0, 1.0) * mix(0.55, 0.86, near));   // sepia at about 85 % up close: the paint shows through a little
    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }`;

export class Ink {
  constructor(post, { phone = false } = {}) {
    this.post = post; this.phone = phone; this.k = 0; this.on = false;
    this.src = new THREE.WebGLRenderTarget(4, 4, { type: THREE.UnsignedByteType, depthBuffer: false });   // the finished frame
    this.linesRT = new THREE.WebGLRenderTarget(4, 4, { type: THREE.UnsignedByteType, depthBuffer: false });
    this.strokes = null; this.strokeScene = new THREE.Scene();
    this.wash = new THREE.WebGLRenderTarget(4, 4, { type: THREE.UnsignedByteType, depthBuffer: false, magFilter: THREE.LinearFilter, minFilter: THREE.LinearFilter });
    this.wash0 = this.wash.clone();   // the first of the two wash passes
    const shared = { tDepth: post.common.tDepth, uProj: post.common.uProj, uProjInv: post.common.uProjInv, uViewInv: post.air.uViewInv, uCamPos: post.air.uCamPos };
    this.washMat = new THREE.ShaderMaterial({ uniforms: { ...shared, tIn: { value: null }, uSrcPx: { value: new THREE.Vector2() }, uR: { value: 2.2 }, uTol: { value: 220 } }, vertexShader: FULL, fragmentShader: WASH, depthTest: false, depthWrite: false });
    this.inkMat = new THREE.ShaderMaterial({
      uniforms: { ...shared, tIn: { value: null }, tWash: { value: this.wash.texture }, uRes: { value: new THREE.Vector2() }, uSunW: post.air.uSunW, uFogC: post.air.uFogC, uFocus: { value: 60 }, uK: { value: 1 }, uScale: { value: 1 }, uDbg: { value: 0 }, uStyleN: { value: 38 }, uStyleF: { value: 75 }, uResid: { value: 0.22 }, tLines: { value: this.linesRT.texture }, uAuth: { value: 0 } },
      vertexShader: FULL, fragmentShader: INK(phone), depthTest: false, depthWrite: false,
    });
  }
  /// Strength: 0 off, ~0.6 a light hand, 1 the medium look, ~1.4 heavy.
  set(k) { this.k = Math.max(0, +k || 0); this.on = this.k > 0.001; this.inkMat.uniforms.uK.value = this.k; this.washMat.uniforms.uR.value = 1.4 + 1.0 * Math.min(this.k, 1.4); }
  /// Authored strokes from the house meshes (inklines.js); null meshes takes them away.
  setStrokes(meshes, extra = null) {
    if (this.strokes) { this.strokeScene.remove(this.strokes.mesh); this.strokes.mesh.children.forEach((m) => m.geometry.dispose()); this.strokes = null; }
    this.inkMat.uniforms.uAuth.value = 0;
    if (!meshes || !meshes.length) return null;
    const t0 = performance.now(), f = featureStrokes(meshes);
    if (extra) { f.strokes.push(...extra); f.counts.ground = extra.length; }
    if (this.phone) f.strokes = f.strokes.filter((st) => st.p >= 2);   // phones: mass lines and members only
    const u = this.inkMat.uniforms;
    this.strokes = strokeMesh(f.strokes, { uStyleN: u.uStyleN, uStyleF: u.uStyleF, uResid: u.uResid, tDepth: u.tDepth, uProj: u.uProj, uRes: u.uRes, uScale: u.uScale, uSunW: u.uSunW, uCamPos: u.uCamPos });
    this.strokeScene.add(this.strokes.mesh); u.uAuth.value = 1;
    return { ...f.counts, tris: this.strokes.tris, cells: this.strokes.cells, ms: Math.round(performance.now() - t0) };
  }
  /// Turn the authored strokes on or off without building them again.
  useStrokes(on) { this.inkMat.uniforms.uAuth.value = on && this.strokes ? 1 : 0; return { on: !!this.inkMat.uniforms.uAuth.value }; }
  setSize(w, h) {
    this.linesRT.setSize(w, h); this.src.setSize(w, h);
    const sh = this.phone ? 2 : 1;
    this.wash.setSize(Math.max(1, w >> sh), Math.max(1, h >> sh)); this.wash0.setSize(Math.max(1, w >> sh), Math.max(1, h >> sh)); this.washPx = [1 / Math.max(1, w >> sh), 1 / Math.max(1, h >> sh)];
    this.washMat.uniforms.uSrcPx.value.set(1 / w, 1 / h); this.srcPx = [1 / w, 1 / h];
    this.inkMat.uniforms.uRes.value.set(w, h);
    // line weights are drawn for a phone-sized picture (852 px tall), scaled to the real size
    this.inkMat.uniforms.uScale.value = Math.max(0.8, Math.min(h, w * 1.6) / 852);
  }
  render(src, focus, camera) {
    const p = this.post;
    if (this.strokes && camera && this.inkMat.uniforms.uAuth.value > 0.5) {
      this.strokes.material.uniforms.uNear.value = camera.near * 1.05;
      this.strokeTris = this.strokes.update(camera, this.inkMat.uniforms.uStyleN.value, this.inkMat.uniforms.uStyleF.value * 1.2);
      p.r.setRenderTarget(this.linesRT); p.r.setClearColor(0x000000, 0); p.r.clear(true, false, false);
      p.r.render(this.strokeScene, camera);
    }
    // the wash in two passes (texture noise goes, shapes stay); phones one
    const wu = this.washMat.uniforms;
    if (this.phone) { wu.tIn.value = src; p.pass(this.washMat, this.wash); }
    else {
      wu.tIn.value = src; wu.uSrcPx.value.set(this.srcPx[0], this.srcPx[1]); p.pass(this.washMat, this.wash0);
      wu.tIn.value = this.wash0.texture; wu.uSrcPx.value.set(this.washPx[0], this.washPx[1]); p.pass(this.washMat, this.wash);
    }
    this.inkMat.uniforms.tIn.value = src; this.inkMat.uniforms.uFocus.value = focus; p.pass(this.inkMat, null);
  }
}
