// Ink and wash: up close the frame is drawn as an illustrator would ink and paint it; far off it
// stays the photograph, with only a faint fine ink on the outlines. Behind a flag: ?inkwash=1 (or 0.6 /
// 1.4 for a lighter or heavier hand) and ?inklines=1 for the authored strokes; off by default.
//
// The blend is per pixel, by distance from the eye: full treatment nearer than uStyleN (30 m),
// the photograph beyond uStyleF (85 m), and past that only silhouettes and the houses' mass lines
// at uResid (22 %) opacity, thin. So a street view keeps photoreal roofs beyond its inked foreground.
//
// Passes after the lens (post.js):
//  0. STROKES (inklines.js, when on): the pen lines authored from the house geometry, drawn into
//     their own one-channel picture, cut against the scene's depth.
//  1. WASH (half size; quarter on phones): a bilateral filter (13 taps) lays the colour in
//     washes; its alpha keeps the neighbourhood's mean lightness, for pooling at wash edges.
//  2. INK (full size): screen-space lines from the depth (steps: silhouettes and tree crowns;
//     without authored strokes also creases and colour steps), weight by distance and shade, wobble
//     and breaks from noise fixed to the world (no crawl); then the authored strokes, pigment
//     granulation, paper grain, bleeding at shadow edges, hatching in deep shade, warm paper in the
//     lights, all faded to the photograph with distance.
// Cost per full-size pixel, desktop: wash ~3.5 reads (13 taps + depth at 1/4 the pixels); ink
// 14 depth + 1 frame + 2 wash + 1 strokes = ~18 reads (+5 wash taps without authored strokes),
// ALU noise. Targets added: the strokes picture (full, RGBA8), the wash (half, RGBA8); the finished
// frame (full, RGBA8). Phone tier: wash at 1/16 the pixels, ink 8 depth +
// 3 = ~11 reads, no bleed or colour-step lines, strokes of priority 2-3 only.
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

const WASH = `${COMMON} uniform sampler2D tIn; uniform vec2 uSrcPx; uniform float uR; varying vec2 vUv;
  // a bilateral wash: neighbours of like colour are averaged (texture noise goes), unlike ones are
  // not (edges and shapes stay). 12 taps on a disc whose size is set in pixels, smaller far away.
  void main(){
    float z = zAt(vUv);
    float r = uR * mix(1.0, 0.55, smoothstep(30.0, 300.0, z));
    vec3 c0 = texture2D(tIn, vUv).rgb, acc = c0; float ws = 1.0, box = lum(c0);
    for (int i = 0; i < 12; i++) {
      float fi = float(i), a = fi * 2.39996 + 0.5, rr = r * sqrt((fi + 0.5) / 12.0) * 1.6;
      vec3 c = texture2D(tIn, vUv + vec2(cos(a), sin(a)) * rr * uSrcPx).rgb;
      vec3 d = c - c0; float w = exp(-dot(d, d) * 60.0);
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
    float flat0 = 0.55 * clamp(uK, 0.0, 1.4) * (1.0 - 0.6 * sky);
    vec3 col = mix(orig, wash.rgb, flat0);
    // pigment pooling at the edge of a wash: the darker side of a step in value darkens a little more
    col *= 1.0 - clamp(wash.a - lum(wash.rgb), 0.0, 0.25) * 1.3 * uK;
    ${phone ? "" : `// bleeding: a wash creeps a few pixels over a shadow's edge, irregularly
    { vec2 bd = (vec2(pyr(A, 18.0 * wppA), pyr(A + 37.0, 18.0 * wppA)) - 0.5) * 9.0 * uScale * px;
      vec3 b = texture2D(tWash, vUv + bd).rgb; float dl = abs(lum(b) - lum(wash.rgb));
      col = mix(col, b, 0.45 * uK * smoothstep(0.03, 0.15, dl) * (1.0 - sky)); }`}
    // granulation: pigment settling in the paper's tooth, more where the paint is dense
    float g = pyr(A, 2.2 * wppA) * 0.55 + pyr(A + 5.0, 7.0 * wppA) * 0.45;
    float l1 = lum(col);
    col *= 1.0 + (g - 0.5) * 0.30 * uK * (0.25 + 0.75 * (1.0 - l1));
    // shade laid as a cooler, more transparent glaze; light gives way to the warm paper
    col = mix(col, col * vec3(0.86, 0.88, 1.08), shade * 0.6 * uK);   // cool blue-violet shade
    col = mix(col, col * vec3(1.05, 1.0, 0.9), smoothstep(0.35, 0.8, l1) * 0.35 * uK);   // warm light
    col = mix(col, PAPER * max(l1, 0.85), smoothstep(0.66, 0.98, l1) * 0.16 * uK * (1.0 - sky));
    float haze = sky > 0.5 ? 0.15 : smoothstep(F * 1.3, F * 5.0, dist);
    col = mix(col, mix(col, PAPER * (0.55 + 0.45 * lum(col)) + uFogC * 0.05, 0.5), haze * 0.22 * uK);
    // paper grain everywhere: fine fibres and a slow cockle
    float pg = pyr(A + 71.0, 1.4 * wppA) * 0.6 + pyr(A + 13.0, 40.0 * wppA) * 0.4;
    col *= 1.0 + (pg - 0.5) * 0.07 * uK;

    float hatD = 0.0, hatV = 0.0;
    // ---- hatching in deep shade, laid in the surface's own plane ----
    if (sky < 0.5) {
      vec3 an = abs(N); vec2 uvp = an.y > max(an.x, an.z) ? W.xz : an.x > an.z ? W.zy : W.xy;
      float sp = 5.5 * uScale * wpp, L = log2(sp), f = fract(L), s0 = exp2(floor(L));
      float wob = (pyr(A, 30.0 * wpp) - 0.5) * 0.9;
      float h1 = mix(stripe((uvp.x + uvp.y * 0.55) / s0 + wob, 0.22), stripe((uvp.x + uvp.y * 0.55) / (s0 * 2.0) + wob, 0.16), f);
      float h2 = mix(stripe((uvp.x * 0.55 - uvp.y) / s0 - wob, 0.2), stripe((uvp.x * 0.55 - uvp.y) / (s0 * 2.0) - wob, 0.14), f);
      float deep = shade * (1.0 - leafy * 0.8) * (0.6 + 0.4 * (1.0 - smoothstep(-0.4, 0.1, facing)));
      float brk = smoothstep(0.25, 0.55, pyr(A + 3.0, 14.0 * wpp));
      hatD = deep;
      float hat = (h1 * smoothstep(0.7, 0.95, deep) + h2 * smoothstep(0.9, 1.0, deep)) * brk * near * 0.6;   // a few strokes in the deepest pockets only
      col *= mix(vec3(1.0), vec3(0.55, 0.48, 0.42), clamp(hat * 0.55 * uK, 0.0, 0.8)); hatV = hat;
    }

    // ---- ink lines ----
    float wpx = uScale * mix(2.1, 0.85, smoothstep(uStyleN * 0.25, uStyleF * 1.6, dist)) * (1.0 + 0.45 * shade + 0.25 * (1.0 - smoothstep(-0.3, 0.1, facing)));
    wpx *= 0.85 + 0.3 * pyr(A + 23.0, 70.0 * wppA);                    // the pen's pressure
    vec2 j = (vec2(pyr(A, 26.0 * wppA), pyr(A + 41.0, 26.0 * wppA)) - 0.5) * 1.6 * wpx * px;  // the hand's wobble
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
    line *= smoothstep(0.18, 0.42, pyr(A + 7.0, 34.0 * wppA)) * 0.45 + 0.55 * smoothstep(0.1, 0.3, pyr(A + 9.0, 90.0 * wppA));
    vec3 styled = col; col = mix(orig, styled, near);   // the paint gives way to the photograph with distance
    // far: outlines only (silhouettes and crowns), faint, fading out into the haze
    float resid = lS * uResid * (1.0 - near) * (1.0 - smoothstep(500.0, 1400.0, dist));
    line = max(line * near * (0.78 + 0.3 * shade), resid) * clamp(uK, 0.0, 1.5);
    // the authored strokes (inklines.js): their own fade and weight are drawn in already
    float auth = uAuth > 0.5 ? texture2D(tLines, vUv).r * clamp(uK, 0.0, 1.5) : 0.0;
    line = max(line, auth);
    line *= 1.0 - 0.6 * smoothstep(0.6, 0.92, l0);   // ink seen through sunlit haze goes pale
    // checks: 3 the drawing alone, ink on bare paper
    if (uDbg > 2.5) { float pg2 = pyr(A + 71.0, 1.4 * wppA) * 0.6 + pyr(A + 13.0, 40.0 * wppA) * 0.4; vec3 pc = PAPER * (0.97 + (pg2 - 0.5) * 0.06);
      pc *= mix(vec3(1.0), vec3(0.55, 0.48, 0.42), clamp(hatV * 0.55 * uK, 0.0, 0.8));
      pc = mix(pc, INKC, clamp(line, 0.0, 1.0) * 0.95); gl_FragColor = vec4(pc, 1.0); return; }
    // checks: 1 the line mask (red steps, green creases, blue colour steps), 2 leafy / shade / hatching
    if (uDbg > 1.5) { gl_FragColor = vec4(leafy, hatD, hatV, 1.0); return; }
    if (uDbg > 0.5) { gl_FragColor = vec4(lS, lC, lW, 1.0); return; }
    col *= mix(vec3(1.0), INKC / 0.5, clamp(line, 0.0, 1.0) * 0.82);   // ink at about 80 %: the paint shows through
    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }`;

export class Ink {
  constructor(post, { phone = false } = {}) {
    this.post = post; this.phone = phone; this.k = 0; this.on = false;
    this.src = new THREE.WebGLRenderTarget(4, 4, { type: THREE.UnsignedByteType, depthBuffer: false });   // the finished frame
    this.linesRT = new THREE.WebGLRenderTarget(4, 4, { type: THREE.UnsignedByteType, depthBuffer: false });
    this.strokes = null; this.strokeScene = new THREE.Scene();
    this.wash = new THREE.WebGLRenderTarget(4, 4, { type: THREE.UnsignedByteType, depthBuffer: false, magFilter: THREE.LinearFilter, minFilter: THREE.LinearFilter });
    const shared = { tDepth: post.common.tDepth, uProj: post.common.uProj, uProjInv: post.common.uProjInv, uViewInv: post.air.uViewInv, uCamPos: post.air.uCamPos };
    this.washMat = new THREE.ShaderMaterial({ uniforms: { ...shared, tIn: { value: null }, uSrcPx: { value: new THREE.Vector2() }, uR: { value: 2.2 } }, vertexShader: FULL, fragmentShader: WASH, depthTest: false, depthWrite: false });
    this.inkMat = new THREE.ShaderMaterial({
      uniforms: { ...shared, tIn: { value: null }, tWash: { value: this.wash.texture }, uRes: { value: new THREE.Vector2() }, uSunW: post.air.uSunW, uFogC: post.air.uFogC, uFocus: { value: 60 }, uK: { value: 1 }, uScale: { value: 1 }, uDbg: { value: 0 }, uStyleN: { value: 30 }, uStyleF: { value: 85 }, uResid: { value: 0.22 }, tLines: { value: this.linesRT.texture }, uAuth: { value: 0 } },
      vertexShader: FULL, fragmentShader: INK(phone), depthTest: false, depthWrite: false,
    });
  }
  /// Strength: 0 off, ~0.6 a light hand, 1 the medium look, ~1.4 heavy.
  set(k) { this.k = Math.max(0, +k || 0); this.on = this.k > 0.001; this.inkMat.uniforms.uK.value = this.k; this.washMat.uniforms.uR.value = 1.4 + 1.1 * Math.min(this.k, 1.4); }
  /// Authored strokes from the house meshes (inklines.js); null meshes takes them away.
  setStrokes(meshes) {
    if (this.strokes) { this.strokeScene.remove(this.strokes.mesh); this.strokes.mesh.children.forEach((m) => m.geometry.dispose()); this.strokes = null; }
    this.inkMat.uniforms.uAuth.value = 0;
    if (!meshes || !meshes.length) return null;
    const t0 = performance.now(), f = featureStrokes(meshes);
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
    this.wash.setSize(Math.max(1, w >> sh), Math.max(1, h >> sh));
    this.washMat.uniforms.uSrcPx.value.set(1 / w, 1 / h);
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
    this.washMat.uniforms.tIn.value = src; p.pass(this.washMat, this.wash);
    this.inkMat.uniforms.tIn.value = src; this.inkMat.uniforms.uFocus.value = focus; p.pass(this.inkMat, null);
  }
}
