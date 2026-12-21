// The sun's shadow map, fitted to what the camera sees.
//
// One orthographic shadow map covers the ground in view, out to a shadow distance that grows with
// the camera's height (about 80 m on the street, the whole territory from the sky). Its square is
// found from rays through the picture, turned into the sun's frame, kept a little larger than it
// needs (so it is redrawn only now and then), sized in steps and moved in whole texels, so a shadow
// edge never swims as the view moves. Past the shadow distance, and in the last few per cent before
// the square's edge, the shadows fade out softly: the square's edge never shows as a line.
//
// The fade lives in three's own shadow lookup (getShadow), patched once here; the materials that
// take shadows get its five uniforms (wrap()). A material without them gets no fade (csOn = 0).
import * as THREE from "three";

let patched = false;
function patchChunk() {
  if (patched) return; patched = true;
  const C = THREE.ShaderChunk;
  const head = `
  uniform float csOn; uniform vec4 csM; uniform vec2 csO; uniform vec3 csEye; uniform vec2 csFade;
  // how much of the sun's shadow to keep at this shadow-map point: soft to nothing at the square's
  // edge, and from the shadow distance on (csM, csO: shadow uv -> ground metres, for a flat ground)
  float csKeep(vec2 uv) {
    if (csOn < 0.5) return 1.0;
    vec2 e = min(uv, 1.0 - uv);
    float k = smoothstep(0.0, 0.035, min(e.x, e.y));
    vec2 g = mat2(csM.xy, csM.zw) * uv + csO;
    float d = length(g - csEye.xy);
    return k * (1.0 - smoothstep(csFade.x, csFade.y, d));
  }
  float getShadow(`;
  const src = C.shadowmap_pars_fragment;
  if (!src.includes("float getShadow(")) return;
  let s = src.replace("float getShadow(", head);
  // (the first "return mix( 1.0, shadow, shadowIntensity );" after it is getShadow's own)
  const at = s.indexOf("float getShadow(");
  const r = s.indexOf("return mix( 1.0, shadow, shadowIntensity );", at);
  if (r < 0) return;
  s = s.slice(0, r) + "return mix( 1.0, shadow, shadowIntensity * csKeep( shadowCoord.xy ) );" + s.slice(r + "return mix( 1.0, shadow, shadowIntensity );".length);
  C.shadowmap_pars_fragment = s;
}

export function makeShadowFit({ sun, camera, hAt, R, mapSize, phone }) {
  patchChunk();
  const U = { csOn: { value: 1 }, csM: { value: new THREE.Vector4(1, 0, 0, 1) }, csO: { value: new THREE.Vector2() }, csEye: { value: new THREE.Vector3() }, csFade: { value: new THREE.Vector2(1e5, 1e5 + 1) } };
  const done = new WeakSet();
  /// Give every shadow-taking material under root the fade's uniforms (once each).
  function wrap(root) {
    root.traverse((o) => {
      if (!o.isMesh || !o.receiveShadow) return;
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
        if (!m || done.has(m) || m.isShaderMaterial && !m.lights) continue;
        done.add(m);
        const prev = m.onBeforeCompile;
        m.onBeforeCompile = function (sh, r) { if (prev) prev.call(this, sh, r); Object.assign(sh.uniforms, U); };
        // (three keys its programs by onBeforeCompile's text unless a material says otherwise: keep each
        // material's own key, or the wrapped ones would all share one program)
        const key = m.customProgramCacheKey, own = key !== THREE.Material.prototype.customProgramCacheKey;
        const prevText = prev ? prev.toString() : "";
        m.customProgramCacheKey = function () { return (own ? key.call(this) : prevText) + "|cs"; };
        m.needsUpdate = true;
      }
    });
  }

  // the sun's frame: x, y across the light, z along it (toward the sun)
  const lx = new THREE.Vector3(), ly = new THREE.Vector3(), lz = new THREE.Vector3();
  const cur = { cx: 1e9, cy: 0, S: 0, dir: new THREE.Vector3() };
  const ndc = new THREE.Vector3(), dir = new THREE.Vector3(), p = new THREE.Vector3(), eye = new THREE.Vector3();
  const N = 7;   // rays through the picture, N x N
  let lastDs = 0;

  /// Fit the map to the view; sunDir: toward the sun. Returns true when the map must be redrawn.
  function fit(sunDir, force = false) {
    lz.copy(sunDir).normalize();
    const up = Math.abs(lz.y) > 0.99 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    lx.crossVectors(up, lz).normalize(); ly.crossVectors(lz, lx).normalize(); sun.shadow.camera.up.copy(up);
    const turned = cur.dir.angleTo(lz) > 1e-4;
    eye.copy(camera.position);
    const gE = hAt(eye.x, -eye.z), above = Math.max(0, eye.y - gE);
    camera.updateMatrixWorld();
    // the shadow distance: ~90 m from the street, the whole territory from high up
    const Ds = THREE.MathUtils.clamp(80 + 2.4 * above, 90, Math.max(160, 2.2 * R));
    lastDs = Ds;
    // the ground seen, out to Ds, in the sun's frame (a roof's height above it as well)
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    const add = (q) => { const a = q.dot(lx), b = q.dot(ly); x0 = Math.min(x0, a); x1 = Math.max(x1, a); y0 = Math.min(y0, b); y1 = Math.max(y1, b); };
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      ndc.set((i / (N - 1)) * 2 - 1, (j / (N - 1)) * 2 - 1, 0.5).unproject(camera);
      dir.copy(ndc).sub(eye).normalize();
      // where the ray meets the ground (stepped against the real heights), or Ds along it
      let t = Ds;
      if (dir.y < -1e-3) {
        let tt = (eye.y - gE) / -dir.y;
        for (let k = 0; k < 3; k++) { p.copy(eye).addScaledVector(dir, tt); const g = hAt(THREE.MathUtils.clamp(p.x, -R, R), THREE.MathUtils.clamp(-p.z, -R, R)); tt = Math.max(0, (eye.y - g) / -dir.y); }
        t = Math.min(t, tt);
      }
      p.copy(eye).addScaledVector(dir, t);
      p.x = THREE.MathUtils.clamp(p.x, -R - 30, R + 30); p.z = THREE.MathUtils.clamp(p.z, -R - 30, R + 30);
      add(p); p.y += 28; add(p);
    }
    // the ground right under and round the eye (rays from the street miss what is beside it)
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { p.set(eye.x + a * 12, gE, eye.z + b * 12); add(p); }
    const needCx = (x0 + x1) / 2, needCy = (y0 + y1) / 2, needS = Math.max(x1 - x0, y1 - y0) / 2 + 3;
    // keep the map while it holds what is needed with some room, and is not far too big for it
    const holds = cur.S > 0 && x0 > cur.cx - cur.S * 0.92 && x1 < cur.cx + cur.S * 0.92 && y0 > cur.cy - cur.S * 0.92 && y1 < cur.cy + cur.S * 0.92 && cur.S < needS * 1.7;
    if (!force && !turned && holds) { setFade(); return false; }
    // sizes in steps of 15 %, a little room round what is needed; centred on a whole texel
    const S = Math.pow(1.15, Math.ceil(Math.log(needS * 1.12) / Math.log(1.15)));
    const tex = (2 * S) / mapSize;
    cur.cx = Math.round(needCx / tex) * tex; cur.cy = Math.round(needCy / tex) * tex; cur.S = S; cur.dir.copy(lz);
    // depth: the whole territory, from below its lowest ground to above its highest roof
    let z0 = 1e9, z1 = -1e9;
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) for (const h of [-170, 90]) { p.set(a * (R + 40), h, b * (R + 40)); const d = p.dot(lz); z0 = Math.min(z0, d); z1 = Math.max(z1, d); }
    const sc = sun.shadow.camera;
    const C0 = new THREE.Vector3().addScaledVector(lx, cur.cx).addScaledVector(ly, cur.cy);
    sun.position.copy(C0).addScaledVector(lz, z1 + 5); sun.target.position.copy(C0).addScaledVector(lz, z0 - 5); sun.target.updateMatrixWorld(); sun.updateMatrixWorld();
    sc.left = -S; sc.right = S; sc.top = S; sc.bottom = -S; sc.near = 0.5; sc.far = z1 - z0 + 10;
    sc.updateProjectionMatrix();
    setFade();
    return true;
  }

  // shadow uv -> ground metres (on a flat ground at the eye's ground height): the light's frame
  // point (cx + (2u-1)S, cy + (2v-1)S) slid along the sun's direction down to that height
  function setFade() {
    const gE = hAt(camera.position.x, -camera.position.z);
    // the light-frame origin on the plane y = gE, and the plane's x, y steps for unit moves in lx, ly
    const slide = (v) => { const t = -v.y / lz.y; return [v.x + lz.x * t, -(v.z + lz.z * t)]; };   // along lz onto y = 0 (corner x, y)
    const o = new THREE.Vector3().addScaledVector(lx, cur.cx - cur.S).addScaledVector(ly, cur.cy - cur.S); o.y -= gE;
    const O = slide(o), A = slide(lx.clone()), B = slide(ly.clone());
    const k = 2 * cur.S;
    // (uv: u along lx, v along ly; three's shadow coords run the same way)
    U.csM.value.set(A[0] * k, A[1] * k, B[0] * k, B[1] * k);
    U.csO.value.set(O[0], O[1]);
    U.csEye.value.set(camera.position.x, -camera.position.z, 0);
    U.csFade.value.set(lastDs * 0.78, lastDs);
    U.csOn.value = lz.y > 0.05 ? 1 : 0;
  }
  return { fit, wrap, uniforms: U, state: () => ({ S: +cur.S.toFixed(1), Ds: +lastDs.toFixed(0), texel: +((2 * cur.S) / mapSize).toFixed(3) }) };
}
