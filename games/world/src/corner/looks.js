// Looks: four ways to see the territory, switchable at once. "True" is the plain frame. "War Room"
// (id "tabletop") turns it into a miniature under studio light with a few full-screen passes
// after the lens (post.js), run at half size. "Night Raid" ("raid") and "Winter" are light and
// weather presets: they change the sun and the air (main.js) and add their part inside the lens.
import * as THREE from "three";

export const LOOKS = [
  { id: "true", name: "True" },
  { id: "tabletop", name: "War Room" },
  { id: "raid", name: "Night Raid" },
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

// war room: a miniature under studio light. Tilt-shift blur above and below the plane in focus.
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
    blur: mk(BLUR, { uDir: { value: new THREE.Vector2() } }), table: mk(TABLE, { tBlur: { value: null }, uFocus: { value: 60 } }),
  };
  const res = (m, rt) => { m.uniforms.uRes.value.set(rt ? rt.width : post.w, rt ? rt.height : post.h); return m; };
  const run = (m, src, dst) => { m.uniforms.tIn.value = src; res(m, dst); post.pass(m, dst); };
  const passes = {
    tabletop(src, focus) {
      M.blur.uniforms.uDir.value.set(1.6 / post.hA.width, 0); run(M.blur, src, post.hA);
      M.blur.uniforms.uDir.value.set(0, 1.6 / post.hA.height); run(M.blur, post.hA.texture, post.hB);
      M.table.uniforms.tBlur.value = post.hB.texture; M.table.uniforms.uFocus.value = focus; run(M.table, src, null);
    },
  };
  return { passes, mats: M };
}
