// The feel of building and tearing down: flung debris, billowing dust, quick tweens, a small
// synthesised sound and a haptic tick, with a combo that rises when actions come quickly.
// Cheap: one instanced mesh of chunks and one point cloud of dust, both capped per tier, and
// everything runs on the frame tick. prefers-reduced-motion gives a calm version.
import * as THREE from "three";

export function makeJuice(three, { phone = false, wind = () => [1, 0], instant = false } = {}) {
  const calm = matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const MAXC = phone ? 160 : 480, MAXD = phone ? 140 : 400;
  // Chunks: little boxes thrown out on arcs, tumbling, settling, then sinking away.
  const cg = new THREE.BoxGeometry(1, 1, 1);
  const chunks = new THREE.InstancedMesh(cg, new THREE.MeshStandardMaterial({ roughness: 0.9 }), MAXC);
  chunks.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  chunks.count = 0; chunks.castShadow = true; chunks.frustumCulled = false;
  chunks.setColorAt(0, new THREE.Color(1, 1, 1));
  three.add(chunks);
  const C = [];   // { p, v, r, w, s, t, life, col }
  // Dust: soft points that grow, rise a little, drift downwind and fade.
  const dg = new THREE.BufferGeometry();
  const dpos = new Float32Array(MAXD * 3), dsz = new Float32Array(MAXD), dal = new Float32Array(MAXD);
  dg.setAttribute("position", new THREE.BufferAttribute(dpos, 3).setUsage(THREE.DynamicDrawUsage));
  dg.setAttribute("size", new THREE.BufferAttribute(dsz, 1).setUsage(THREE.DynamicDrawUsage));
  dg.setAttribute("alpha", new THREE.BufferAttribute(dal, 1).setUsage(THREE.DynamicDrawUsage));
  const dust = new THREE.Points(dg, new THREE.ShaderMaterial({
    uniforms: { uScale: { value: 800 }, uColor: { value: new THREE.Color(0xb8a184) } },
    vertexShader: "attribute float size, alpha; uniform float uScale; varying float vA; void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = min(size * uScale / -mv.z, 260.0); vA = alpha; }",
    fragmentShader: "uniform vec3 uColor; varying float vA; void main() { vec2 d = gl_PointCoord - 0.5; float f = exp(-dot(d, d) * 9.0); gl_FragColor = vec4(uColor, f * vA); }",
    transparent: true, depthWrite: false,
  }));
  dust.frustumCulled = false; dust.renderOrder = 3;
  three.add(dust);
  const D = [];   // { p, v, s, g, t, life }
  const tweens = [];
  const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), e3 = new THREE.Euler(), v3 = new THREE.Vector3(), s3 = new THREE.Vector3(), col = new THREE.Color();
  const P = (x, y, z) => new THREE.Vector3(x, z, -y);

  // ---- combo: quick actions in a row raise the pitch and the size of the flourish ----
  let combo = 0, lastAct = 0;
  function act() { const t = performance.now(); combo = t - lastAct < 1300 ? Math.min(combo + 1, 8) : 0; lastAct = t; return combo; }

  // ---- sound: tiny synthesised thumps, crumbles and pops, off until the first touch ----
  let ctx = null, muted = false;
  function audio() { if (muted) return null; if (!ctx) try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } if (ctx.state === "suspended") ctx.resume(); return ctx; }
  function noise(a, dur) { const b = a.createBuffer(1, Math.ceil(a.sampleRate * dur), a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2; const s = a.createBufferSource(); s.buffer = b; return s; }
  function sound(kind, k = combo) {
    const a = audio(); if (!a) return;
    const t = a.currentTime, out = a.createGain(); out.connect(a.destination);
    const pitch = 1 + k * 0.07;
    if (kind === "place" || kind === "pop") {
      const o = a.createOscillator(); o.type = "triangle"; o.frequency.setValueAtTime((kind === "pop" ? 520 : 180) * pitch, t); o.frequency.exponentialRampToValueAtTime((kind === "pop" ? 900 : 90) * pitch, t + 0.12);
      out.gain.setValueAtTime(0.0001, t); out.gain.exponentialRampToValueAtTime(0.25, t + 0.01); out.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      o.connect(out); o.start(t); o.stop(t + 0.25);
    }
    if (kind === "place" || kind === "crash" || kind === "thud") {
      const n = noise(a, kind === "crash" ? 0.9 : 0.25), f = a.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = (kind === "crash" ? 900 : 400) * pitch;
      const g = a.createGain(); g.gain.value = kind === "crash" ? 0.5 : 0.3; n.connect(f); f.connect(g); g.connect(a.destination); n.start(t);
    }
  }
  /// A light tick on phones that can, and a hook the app round the page can answer natively.
  function haptic(kind) {
    try { window.webkit?.messageHandlers?.haptic?.postMessage(kind); } catch { /* not in the app */ }
    if (window.LayrHaptic) try { window.LayrHaptic(kind); } catch { /* ignore */ }
    else if (navigator.vibrate) navigator.vibrate(kind === "crash" ? [12, 30, 18] : 8);
  }

  /// Throw n chunks out of a footprint of radius r at ground height z, coloured from cols.
  function burst(x, y, z, r, cols = [0x8a7058, 0xa0482c, 0x9a9488], n = 30, h = 4) {
    if (calm) n = Math.round(n / 3);
    n = Math.round(n * (1 + combo * 0.12));
    for (let i = 0; i < n; i++) {
      if (C.length >= MAXC) C.shift();
      const a = Math.random() * Math.PI * 2, d = Math.random() * r, sp = 3 + Math.random() * 6;
      C.push({ p: P(x + Math.cos(a) * d, y + Math.sin(a) * d, z + Math.random() * h), v: new THREE.Vector3(Math.cos(a) * sp, 4 + Math.random() * 7, -Math.sin(a) * sp), r: new THREE.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6), w: new THREE.Vector3(Math.random() * 9 - 4.5, Math.random() * 9 - 4.5, Math.random() * 9 - 4.5), s: 0.15 + Math.random() * (r > 3 ? 0.55 : 0.25), t: 0, life: 1.3 + Math.random() * 0.4, ground: z, col: cols[i % cols.length] });
    }
  }
  /// A ring and cloud of dust.
  function puff(x, y, z, r, n = 24, colour = 0xb8a184) {
    if (calm) n = Math.round(n / 2);
    n = Math.round(n * (1 + combo * 0.15));
    dust.material.uniforms.uColor.value.setHex(colour);
    for (let i = 0; i < n; i++) {
      if (D.length >= MAXD) D.shift();
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.3, sp = 1.5 + Math.random() * 2.5;
      D.push({ p: P(x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8, z + 0.3 + Math.random() * 1.5), v: new THREE.Vector3(Math.cos(a) * sp, 0.6 + Math.random() * 1.4, -Math.sin(a) * sp), s: r * 0.25 + 0.8, g: 1.5 + Math.random() * 2, t: 0, life: 1.4 + Math.random() * 0.8 });
    }
  }
  /// Run fn(k) for k from 0 to 1 over dur seconds, then done().
  function tween(dur, fn, done) { if (instant) { fn(1); done?.(); return null; } const tw = { t: 0, dur: calm ? dur * 0.5 : dur, fn, done }; tweens.push(tw); fn(0); return tw; }

  function frame(dt) {
    for (let i = tweens.length - 1; i >= 0; i--) {
      const tw = tweens[i]; tw.t += dt; const k = Math.min(1, tw.t / tw.dur);
      tw.fn(k); if (k >= 1) { tweens.splice(i, 1); tw.done?.(); }
    }
    const [wx, wy] = wind();
    let n = 0;
    for (let i = C.length - 1; i >= 0; i--) {
      const c = C[i]; c.t += dt;
      if (c.t > c.life) { C.splice(i, 1); continue; }
      c.v.y -= 22 * dt; c.p.addScaledVector(c.v, dt); c.r.addScaledVector(c.w, dt);
      if (c.p.y < c.ground + c.s * 0.5) { c.p.y = c.ground + c.s * 0.5; c.v.multiplyScalar(0.35); c.v.y = Math.abs(c.v.y) * 0.3; c.w.multiplyScalar(0.5); }
      const sink = Math.max(0, (c.t - c.life + 0.4) / 0.4);
      q4.setFromEuler(e3.set(c.r.x, c.r.y, c.r.z));
      s3.set(c.s * 1.6, c.s * 0.7, c.s).multiplyScalar(1 - sink);
      chunks.setMatrixAt(n, m4.compose(v3.copy(c.p), q4, s3));
      chunks.setColorAt(n, col.setHex(c.col));
      n++;
    }
    chunks.count = n; chunks.instanceMatrix.needsUpdate = true; if (chunks.instanceColor) chunks.instanceColor.needsUpdate = true;
    let m = 0;
    for (let i = D.length - 1; i >= 0; i--) {
      const d = D[i]; d.t += dt;
      if (d.t > d.life) { D.splice(i, 1); continue; }
      d.v.multiplyScalar(1 - 1.8 * dt); d.v.x += wx * 0.8 * dt; d.v.z -= wy * 0.8 * dt;
      d.p.addScaledVector(d.v, dt);
      const k = d.t / d.life;
      dpos[m * 3] = d.p.x; dpos[m * 3 + 1] = d.p.y; dpos[m * 3 + 2] = d.p.z;
      dsz[m] = d.s * (1 + d.g * Math.sqrt(k)); dal[m] = 0.55 * (1 - k) * Math.min(1, k * 8);
      m++;
    }
    dg.setDrawRange(0, m);
    for (const k of ["position", "size", "alpha"]) dg.attributes[k].needsUpdate = true;
    return n > 0 || m > 0 || tweens.length > 0;
  }
  return {
    act, burst, puff, tween, frame, sound, haptic, calm,
    get busy() { return C.length > 0 || D.length > 0 || tweens.length > 0; },
    mute(on) { muted = on; },
  };
}
