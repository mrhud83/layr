// What moves in the air over the corner: rooks wheeling high in a loose flock (flap and glide,
// banking into their turns, a few stragglers), swifts darting low over the roofs at evening,
// pigeons lifting off a ridge and settling again; smoke from the chimneys rising, curling and
// leaning with the wind and catching the low sun; motes and seeds drifting in the light; windows
// glowing as the light goes. Everything follows the hour (U.uNight, the sun) and the wind.
// Birds are one instanced draw, smoke one, motes one.
import * as THREE from "three";

const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

/// A bird: body, tail and two wings, each wing an inner arm and a fingered hand (a rook's
/// silhouette, about 0.9 m across at scale 1). Attributes: aw = how far out along the wing
/// (0 body .. 1 tip), side = -1/1 (0 for body).
function birdGeometry() {
  const P = [], W = [], S = [], I = [];
  const v = (x, y, z, w, s) => { P.push(x, y, z); W.push(w); S.push(s); return P.length / 3 - 1; };
  // body: a slim double cone along +x (forward), with a head
  const b = [v(0.25, 0.005, 0, 0, 0), v(0.04, 0.055, 0, 0, 0), v(0.04, -0.035, 0.06, 0, 0), v(0.04, -0.035, -0.06, 0, 0), v(-0.2, 0.01, 0, 0, 0)];
  I.push(b[0], b[1], b[2], b[0], b[3], b[1], b[0], b[2], b[3], b[4], b[2], b[1], b[4], b[1], b[3], b[4], b[3], b[2]);
  // tail: a wedge fanning back
  const t = [v(-0.16, 0.005, 0, 0, 0), v(-0.34, 0.0, 0.08, 0, 0), v(-0.34, 0.0, -0.08, 0, 0)];
  I.push(t[0], t[1], t[2]);
  for (const s of [-1, 1]) {
    // arm (broad, root at the body) then hand with three primaries spread like fingers
    const r0 = v(0.09, 0.02, 0.03 * s, 0, s), r1 = v(-0.1, 0.02, 0.03 * s, 0, s);
    const e0 = v(0.07, 0.02, 0.24 * s, 0.5, s), e1 = v(-0.12, 0.02, 0.24 * s, 0.5, s);
    I.push(r0, e0, e1, r0, e1, r1);
    const f = [[0.03, 0.46], [-0.03, 0.47], [-0.09, 0.43], [-0.13, 0.36]];
    const tips = f.map(([x, z], k) => v(x, 0.02, z * s, 1.0 - k * 0.04, s));
    I.push(e0, tips[0], tips[1], e0, tips[1], e1, e1, tips[1], tips[2], e1, tips[2], tips[3]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute("aw", new THREE.Float32BufferAttribute(W, 1));
  g.setAttribute("side", new THREE.Float32BufferAttribute(S, 1));
  g.setIndex(I); g.computeVertexNormals();
  // wings and tail are thin sheets: light them as sheets facing up (both faces, by the material),
  // so no edge catches a glint; the body keeps a rounded normal leaning up
  const n = g.attributes.normal;
  for (let i = 0; i < n.count; i++) { if (S[i] !== 0 || i >= 5) n.setXYZ(i, 0, 1, 0); else { const y = n.getY(i) * 0.5 + 0.5; n.setXYZ(i, n.getX(i) * 0.5, y + 0.3, n.getZ(i) * 0.5); } }
  return g;
}

export function buildLife({ chimneys, hAt, U, glass, R, center = [0, 0] }) {
  const C0 = center;
  const group = new THREE.Group(); group.name = "life";
  const g0 = hAt(0, 0);

  // ---- birds ----
  const ROOKS = 6, SWIFTS = 0, PIGEONS = 2, NB = ROOKS + SWIFTS + PIGEONS;
  const bg = birdGeometry();
  const flap = new Float32Array(NB * 2);   // phase, amplitude
  bg.setAttribute("aFlap", new THREE.InstancedBufferAttribute(flap, 2));
  // matte feathers, never pure black: rooks a deep blue-black brown, pigeons slate grey (instance colours)
  const bm = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, metalness: 0, side: THREE.DoubleSide, envMapIntensity: 0.6 });
  bm.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float aw; attribute float side; attribute vec2 aFlap;")
      .replace("#include <begin_vertex>", `#include <begin_vertex>
        if (side != 0.0) {
          // the arm swings from the shoulder; the hand lags and bends further on the downstroke
          float a = sin(aFlap.x) * aFlap.y, a2 = sin(aFlap.x - 0.7) * aFlap.y * 0.6;
          float ang = (a * 0.9 + 0.12) * min(aw * 2.0, 1.0) + a2 * max(aw * 2.0 - 1.0, 0.0);
          float r = abs(transformed.z), y0 = transformed.y;
          transformed.z = side * r * cos(ang);
          transformed.y = y0 + r * sin(ang) - max(aw - 0.5, 0.0) * 0.06;
        }`);
  };
  bm.customProgramCacheKey = () => "birds";
  const birds = new THREE.InstancedMesh(bg, bm, NB);
  birds.frustumCulled = false; birds.castShadow = false; birds.name = "birds";
  const birdCol = [...Array(NB)].map((_, i) => { const pg = i >= ROOKS + SWIFTS, sw = i >= ROOKS && !pg; return new THREE.Color(...(pg ? [0.34, 0.35, 0.38] : sw ? [0.12, 0.11, 0.1] : [0.085, 0.082, 0.09])).multiplyScalar(0.9 + 0.2 * hash(i * 9.1)); });
  birdCol.forEach((c, i) => birds.setColorAt(i, c));
  group.add(birds);
  const seeds = [...Array(NB)].map((_, i) => ({ a: hash(i * 1.7), b: hash(i * 3.1), c: hash(i * 5.3), d: hash(i * 7.9) }));
  // rooks: the flock's centre wheels in slow loops over the town; each bird keeps its own place
  // in it, drifting, and the stragglers trail behind
  const flockAt = (t, out) => {
    const a = t * 0.05 + 3.3;
    out.set(C0[0] + 70 + Math.sin(a) * 40 + Math.sin(a * 2.3 + 1) * 12, g0 + 30 + Math.sin(a * 1.7) * 1.5, -(C0[1] + Math.cos(a * 0.9) * 32 + Math.cos(a * 3.1) * 10));
    return out;
  };
  const birdAt = (i, t, out) => {
    const sd = seeds[i];
    if (i < ROOKS) {
      const lag = sd.d < 0.12 ? 2.5 + sd.a * 4 : 0;   // stragglers
      flockAt(t - lag, out);
      const k = t * (0.25 + sd.b * 0.2) + sd.a * 6.28;
      out.x += Math.sin(k) * (4 + sd.c * 6) + (sd.a - 0.5) * 12; out.y += Math.sin(k * 1.3) * 1.0 + (sd.b - 0.5) * 3; out.z += Math.cos(k * 0.8) * (4 + sd.b * 6) + (sd.c - 0.5) * 12;
    } else if (i < ROOKS + SWIFTS) {
      // swifts: fast, low, in screaming parties round the roofs
      const k = t * (0.55 + sd.a * 0.25) + sd.b * 6.28;
      out.set(Math.sin(k) * (22 + sd.c * 20) + Math.sin(k * 2.7) * 8, g0 + 6 + sd.d * 4 + Math.sin(k * 3.3) * 2.5, -(Math.cos(k * 1.2) * (20 + sd.a * 18) + Math.cos(k * 3.1) * 6));
    } else {
      // pigeons: sit on a ridge, now and then go round in a short loop and land again
      const home = chimneys[Math.floor(sd.a * chimneys.length)] || [0, 0, g0 + 10];
      const cyc = 26 + sd.b * 20, ph = ((t + sd.c * cyc) % cyc) / cyc, fly = ph > 0.72 ? (ph - 0.72) / 0.28 : 0;
      const ang = fly * Math.PI * 2, rr = 14 * Math.sin(fly * Math.PI);
      out.set(home[0] + Math.sin(ang) * rr + (sd.d - 0.5) * 1.2, home[2] - 1.75 + Math.sin(fly * Math.PI) * 9, -(home[1] + (1 - Math.cos(ang)) * rr * 0.6));
      return fly;
    }
    return 1;
  };
  const M = new THREE.Matrix4(), p0 = new THREE.Vector3(), p1 = new THREE.Vector3(), p2 = new THREE.Vector3(), fwd = new THREE.Vector3(), q = new THREE.Quaternion(), qr = new THREE.Quaternion(), X = new THREE.Vector3(1, 0, 0), scl = new THREE.Vector3();
  const camP = new THREE.Vector3();
  function updateBirds(t, camera) {
    if (camera) camP.setFromMatrixPosition(camera.matrixWorld);
    const night = U.uNight.value, wind = U.uWind.value;
    let n = 0;
    for (let i = 0; i < NB; i++) {
      const sd = seeds[i], swift = i >= ROOKS && i < ROOKS + SWIFTS, pigeon = i >= ROOKS + SWIFTS;
      // roost at night; swifts only in the evening; fewer up in a strong wind
      if (night > 0.6 && !pigeon) continue;
      if (U.uRain && U.uRain.value > 0.35 && sd.c < U.uRain.value) continue;   // most take shelter in rain
      if (swift && (night > 0.3 || U.uSunEl.value > 24)) continue;
      if (!pigeon && sd.c < (wind - 1.4) * 0.5) continue;
      const fly = birdAt(i, t, p0); birdAt(i, t + 0.15, p1); birdAt(i, t + 0.3, p2);
      fwd.subVectors(p1, p0);
      const sp = fwd.length();
      if (sp < 1e-4) fwd.set(Math.cos(sd.a * 6.28), 0, Math.sin(sd.a * 6.28)); else fwd.divideScalar(sp);
      if (pigeon && fly === 0) fwd.y = 0;
      q.setFromUnitVectors(X, fwd.normalize());
      // bank into the turn: roll from the change of heading
      const turn = new THREE.Vector3().subVectors(p2, p1).normalize().cross(fwd).y;
      qr.setFromAxisAngle(X, THREE.MathUtils.clamp(-turn * 9, -0.9, 0.9)); q.multiply(qr);
      // true sizes (span: rook about 0.9 m, pigeon 0.65 m, swift 0.43 m); none comes nearer the eye
      // than about 40 m: closer ones shrink away and are dropped, so no bird fills the picture
      const dc = camera ? p0.distanceTo(camP) : 1e9;
      if (dc < 35) continue;
      const s = (swift ? 0.48 : pigeon ? 0.72 : 1.0 + sd.b * 0.15) * THREE.MathUtils.smoothstep(dc, 35, 45);
      M.compose(p0, q, scl.set(s, s, s));
      birds.setMatrixAt(n, M); birds.setColorAt(n, birdCol[i]);
      // flap and glide: rooks beat for a few seconds then sail; swifts flicker; pigeons clap
      const cycle = (t * (0.18 + sd.d * 0.1) + sd.a) % 1, gliding = !swift && !pigeon && cycle > 0.55;
      const climbing = p1.y - p0.y > 0.05;
      flap[n * 2] = t * (swift ? 15 : pigeon ? 12 : 7.5) * (0.9 + sd.c * 0.2) + sd.b * 6.28;
      flap[n * 2 + 1] = pigeon && fly === 0 ? 0.0 : gliding && !climbing ? 0.06 : swift ? 0.75 : 0.85;
      if (pigeon && fly === 0) flap[n * 2] = -1.2;   // folded
      n++;
    }
    birds.count = n; birds.instanceMatrix.needsUpdate = true; if (birds.instanceColor) birds.instanceColor.needsUpdate = true; bg.attributes.aFlap.needsUpdate = true;
  }

  // ---- chimney smoke: soft puffs rising, swelling, curling and drifting with the wind ----
  const stacks = chimneys.filter((c, i) => hash(i * 2.1 + c[0]) < 0.32 && Math.hypot(c[0], c[1]) < R + 20).slice(0, 48);
  const PER = 16, NS = stacks.length * PER;
  const quad = new THREE.PlaneGeometry(1, 1);
  const sg = new THREE.InstancedBufferGeometry(); sg.index = quad.index; sg.setAttribute("position", quad.attributes.position); sg.setAttribute("uv", quad.attributes.uv);
  const base = new Float32Array(NS * 4);
  stacks.forEach((c, k) => { for (let j = 0; j < PER; j++) base.set([c[0], c[2] + 0.2, -c[1], j / PER + hash(k * 3.3) * 0.07], (k * PER + j) * 4); });
  sg.setAttribute("aBase", new THREE.InstancedBufferAttribute(base, 4)); sg.instanceCount = NS;
  const smokeU = { uTime: U.uTime, uWind: U.uWind, uSunW: U.uSunW, uSunCol: U.uSunCol, uNight: U.uNight, uWindDir: { value: new THREE.Vector2(0.8, 0.6) } };
  const sm = new THREE.ShaderMaterial({
    uniforms: smokeU, transparent: true, depthWrite: false,
    vertexShader: `attribute vec4 aBase; uniform float uTime, uWind; uniform vec2 uWindDir; varying vec2 vUv; varying float vAge; varying vec3 vWp; varying float vSeed;
      void main(){ float life = 9.0; float age = fract(uTime / life + aBase.w); vAge = age; vSeed = aBase.w;
        float w = 0.35 + uWind;
        vec3 p = aBase.xyz;
        p.y += age * (5.5 + 2.0 / w) ;
        p.xz += uWindDir * age * age * 7.0 * w;
        p.x += sin(age * 6.0 + aBase.w * 40.0 + uTime * 0.3) * age * 0.9; p.z += cos(age * 5.0 + aBase.w * 33.0) * age * 0.9;
        float size = 0.3 + age * (1.2 + 0.5 * w);   // a thin wisp, not a cloud
        vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        float rot = aBase.w * 30.0 + age * 1.5; vec2 c = vec2(cos(rot), sin(rot)); vec2 o = mat2(c.x, -c.y, c.y, c.x) * position.xy;
        p += (right * o.x + up * o.y) * size; vWp = p; vUv = uv;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,
    fragmentShader: `uniform vec3 uSunW, uSunCol; uniform float uNight; varying vec2 vUv; varying float vAge; varying vec3 vWp; varying float vSeed;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      void main(){ vec2 d = vUv - 0.5; float r = length(d) * 2.0;
        float puff = (n(vUv * 4.0 + vSeed * 17.0) * 0.6 + n(vUv * 9.0 - vSeed * 9.0) * 0.4);
        // (edges always low to high: smoothstep with them reversed is undefined in GLSL; alpha held in 0..1)
        float a = (1.0 - smoothstep(0.25, 1.0, r + (puff - 0.5) * 0.7)) * smoothstep(0.0, 0.08, vAge) * (1.0 - smoothstep(0.35, 1.0, vAge)) * 0.1 * smoothstep(4.0, 12.0, distance(vWp, cameraPosition));   // none in the eye's face
        a = clamp(a, 0.0, 1.0);
        vec3 cam = normalize(vWp - cameraPosition);
        float toward = pow(max(dot(cam, uSunW), 0.0), 4.0);
        vec3 shade = vec3(0.36, 0.37, 0.41), lit = uSunCol * 0.16 * (0.6 + 0.4 * (1.0 - d.y));
        vec3 col = shade * (1.0 - 0.6 * uNight) + lit * (0.55 + 1.6 * toward) * (1.0 - uNight);
        gl_FragColor = vec4(clamp(col, 0.0, 4.0), a * (1.0 - 0.5 * uNight)); }`,
  });
  const smoke = new THREE.Mesh(sg, sm); smoke.frustumCulled = false; smoke.renderOrder = 5; smoke.name = "smoke";
  if (NS) group.add(smoke);

  // ---- motes and seeds drifting in the light, round where the eye looks ----
  const NM = 220, mp = new Float32Array(NM * 3);
  for (let i = 0; i < NM; i++) mp.set([hash(i * 1.1) , hash(i * 2.3), hash(i * 3.7)], i * 3);
  const mg = new THREE.BufferGeometry(); mg.setAttribute("position", new THREE.Float32BufferAttribute(mp, 3));
  const motesU = { uTime: U.uTime, uWind: U.uWind, uSunW: U.uSunW, uSunCol: U.uSunCol, uNight: U.uNight, uC: { value: new THREE.Vector3() }, uWindDir: smokeU.uWindDir };
  const mm = new THREE.ShaderMaterial({
    uniforms: motesU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float uTime, uWind; uniform vec3 uC; uniform vec2 uWindDir; varying float vA; varying float vBig;
      void main(){ vec3 s = position; vBig = step(0.93, fract(s.x * 91.7));
        vec3 box = vec3(36.0, 9.0, 36.0);
        vec3 p = s * box; p.xz += uWindDir * uTime * (0.4 + uWind * 1.2) * (1.0 + vBig); p.y += sin(uTime * 0.5 + s.z * 30.0) * 0.6 - vBig * uTime * 0.15;
        p.x += sin(uTime * 0.7 + s.y * 40.0) * 0.5;
        p = mod(p - uC + box * 0.5, box) - box * 0.5 + uC; p.y = uC.y - 2.0 + mod(p.y - uC.y + 2.0, box.y);
        vec4 mv = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
        float d = -mv.z; vA = smoothstep(60.0, 8.0, d) * smoothstep(1.5, 4.0, d);
        gl_PointSize = (vBig > 0.5 ? 2.6 : 1.5) * clamp(30.0 / d, 0.6, 3.0); }`,
    fragmentShader: `uniform vec3 uSunW, uSunCol; uniform float uNight; varying float vA; varying float vBig;
      void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d); if (r > 0.5) discard;
        gl_FragColor = vec4(uSunCol * (vBig > 0.5 ? 0.05 : 0.07) * smoothstep(0.5, 0.0, r) * vA * (1.0 - uNight), 1.0); }`,
  });
  const motes = new THREE.Points(mg, mm); motes.frustumCulled = false; motes.renderOrder = 6; motes.name = "motes";
  group.add(motes);

  // ---- windows glow as the light goes ----
  if (glass) {
    glass.emissive = new THREE.Color(1, 1, 1);
    glass.onBeforeCompile = (s) => {
      s.uniforms.uNight = U.uNight;
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vGw; varying vec3 vGn;").replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvGw = (modelMatrix * vec4(transformed, 1.0)).xyz; vGn = normalize(mat3(modelMatrix) * objectNormal);");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uNight; varying vec3 vGw; varying vec3 vGn;")
        .replace("#include <emissivemap_fragment>", `
          vec3 cellG = floor(vGw * vec3(0.9, 0.7, 0.9));
          float lit = step(0.45, fract(sin(dot(cellG, vec3(12.9898, 78.233, 37.719))) * 43758.5453));
          float flick = 0.85 + 0.15 * sin(dot(cellG, vec3(3.1, 1.7, 2.3)));
          totalEmissiveRadiance = vec3(1.0, 0.55, 0.22) * 2.2 * lit * flick * smoothstep(0.15, 0.9, uNight) * (1.0 - abs(vGn.y));`);
    };
    glass.customProgramCacheKey = () => "glass-glow";
    glass.needsUpdate = true;
  }

  const look = new THREE.Vector3();
  function update(t, camera) {
    updateBirds(t, camera);
    camera.getWorldDirection(look);
    motesU.uC.value.copy(camera.position).addScaledVector(look, 22);
    if (U.uWindDir) smokeU.uWindDir.value.copy(U.uWindDir.value); else { const a = 0.6 + t * 0.002; smokeU.uWindDir.value.set(Math.cos(a), Math.sin(a)); }
  }
  if (/[?&]shot/.test(location.search)) window.__birdAt = (i, t) => { const o = new THREE.Vector3(); birdAt(i, t, o); return o.toArray(); };
  return { group, update, stats: () => ({ birds: birds.count, smokePuffs: NS, motes: NM }) };
}
