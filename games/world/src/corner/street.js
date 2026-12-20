// Street view: one button flies the camera down to eye height on the lane nearest the middle of
// the picture, and the same button flies it back up to the view it left.
//
// On the street: one finger drags to look round (the picture follows the finger), pinching or
// two fingers up and down walk forward and back, a tap on the ground walks there. The eye stays
// out of walls and crowns (world.clear): a step that would go into one is not taken.
//
// "Look with phone" (only on the street, off until asked): the camera follows the phone as it is
// held up and turned (DeviceOrientationEvent; on iOS the permission is asked from that tap). The
// readings are smoothed; dragging still turns the heading. If permission is refused, the API is
// missing or no readings come (blocked, as in some embedded frames), it turns itself off and says
// so in one line.
import * as THREE from "three";

const EYE = 1.7;
const D2R = Math.PI / 180;

const CSS = (U) => `
.st-btn { position: fixed; z-index: 30; width: 52px; height: 52px; padding: 0; border: 0; border-radius: 50%; cursor: pointer; color: #c9a964;
  display: grid; place-items: center; -webkit-tap-highlight-color: transparent; touch-action: manipulation;
  background: radial-gradient(circle at 38% 32%, rgba(255,236,205,0.16), rgba(0,0,0,0.35) 70%), ${U("metal.webp")} 0 0 / 192px, #1a1d22;
  box-shadow: inset 1px 1px 0 rgba(255,240,215,0.3), inset -1px -1px 0 rgba(0,0,0,0.85), 0 0 0 1px rgba(0,0,0,0.6), 0 3px 6px rgba(0,0,0,0.55); }
.st-btn:active { box-shadow: inset 1px 2px 5px rgba(0,0,0,0.95), 0 0 0 1px rgba(0,0,0,0.6); color: #f0d48e; }
.st-btn:focus-visible { outline: 1px solid #f0d48e; outline-offset: 2px; }
.st-btn svg { width: 30px; height: 30px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round;
  filter: drop-shadow(0 -1px 0 rgba(0,0,0,0.9)); }
.st-go { right: calc(18px + env(safe-area-inset-right)); bottom: calc(36px + env(safe-area-inset-bottom)); }
.st-tilt { left: calc(18px + env(safe-area-inset-left)); bottom: calc(36px + env(safe-area-inset-bottom)); }
.st-tilt[hidden] { display: none; }
.st-tilt.on { color: #f3d891; box-shadow: inset 0 0 0 1px rgba(201,169,100,0.9), inset 1px 2px 4px rgba(0,0,0,0.7), 0 0 0 1px rgba(0,0,0,0.6); }
.st-line { position: fixed; left: 50%; bottom: calc(104px + env(safe-area-inset-bottom)); z-index: 30; transform: translateX(-50%); max-width: 86vw;
  padding: 8px 14px; border-radius: 3px; color: #ebe6da; font: 500 15px/1.25 "CS Book", "EB Garamond", Georgia, serif; text-align: center;
  background: rgba(10,11,13,0.82); box-shadow: inset 0 0 0 1px rgba(201,169,100,0.35); pointer-events: none; transition: opacity 0.3s; }
.st-line:empty { opacity: 0; }
`;
// a figure standing on a lane (down), and a figure with an arrow up (back up)
const DOWN = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="2.2"/><path d="M12 7.5V14M12 14L9.5 19.5M12 14L14.5 19.5M8.5 10.5L12 9L15.5 10.5"/><path d="M4 21.5H20"/></svg>`;
const UP = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M6.5 10.5L12 5L17.5 10.5"/><path d="M4 21.5H20"/></svg>`;
const PHONE = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="3" width="8" height="15" rx="1.6"/><path d="M11 15.5H13"/><path d="M4.5 9A8 8 0 0 0 4.5 15M19.5 9A8 8 0 0 1 19.5 15"/></svg>`;

function addStyles(css) {
  try { const s = new CSSStyleSheet(); s.replaceSync(css); document.adoptedStyleSheets = [...document.adoptedStyleSheets, s]; }
  catch { const e = document.createElement("style"); e.textContent = css; document.head.appendChild(e); }
}
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function attachStreet({ canvas, camera, hAt, clear, lines = [], bound = 100, groundAt, heading = () => 0, base = "/art/real/", buttons = true }) {
  const U = (f) => `url("${base}ui/${f}")`;
  addStyles(CSS(U));
  // ---- where an eye fits on the lanes: points every 2 m ----
  const spots = [];
  for (const l of lines) for (let i = 1; i < l.p.length; i++) {
    const [a, b] = [l.p[i - 1], l.p[i]], len = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(len / 2));
    const dir = Math.atan2(b[0] - a[0], b[1] - a[1]) / D2R;   // compass bearing of the lane
    for (let k = 0; k <= n; k++) { const x = a[0] + (b[0] - a[0]) * k / n, y = a[1] + (b[1] - a[1]) * k / n; if (Math.hypot(x, y) < bound) spots.push([x, y, dir]); }
  }
  const fits = (x, y) => Math.hypot(x, y) < bound && clear(x, y) <= hAt(x, y) + EYE + 0.05;

  const S = { on: false, x: 0, y: 0, heading: 0, look: 0, fly: null, walk: null, motion: false };
  const pose = { p: new THREE.Vector3(), q: new THREE.Quaternion() }, from = { p: new THREE.Vector3(), q: new THREE.Quaternion() };
  const tmpE = new THREE.Euler(0, 0, 0, "YXZ"), tmpQ = new THREE.Quaternion();
  let streetQ = new THREE.Quaternion(), lastT = performance.now();
  const line = (t) => { msg.textContent = t || ""; clearTimeout(line.t); if (t) line.t = setTimeout(() => { msg.textContent = ""; }, 4500); };

  /// The street pose: eye height over the ground, looking along heading, tipped by look (degrees).
  function streetPose(out) {
    out.p.set(S.x, hAt(S.x, S.y) + EYE, -S.y);
    if (S.motion && dev.q) { out.q.copy(dev.q); }
    else { tmpE.set(S.look * D2R, -S.heading * D2R, 0, "YXZ"); out.q.setFromEuler(tmpE); }
    return out;
  }
  /// Down: to the lane point nearest the ground under (sx, sy), facing along the lane the way
  /// the view already faces.
  function goDown(sx, sy) {
    const r = canvas.getBoundingClientRect();
    const g = groundAt(sx ?? r.left + r.width / 2, sy ?? r.top + r.height / 2) || [camera.position.x, -camera.position.z];
    let best = null, bd = Infinity;
    for (const s of spots) { const d = Math.hypot(s[0] - g[0], s[1] - g[1]); if (d < bd && fits(s[0], s[1])) { bd = d; best = s; } }
    if (!best) { line("No lane here to stand on."); return false; }
    // along the lane, whichever way has the longer run of open lane ahead (the way the view
    // already faces when they are alike)
    const run = (hd) => { let n = 0; const r = hd * D2R; for (let d = 2; d <= 30; d += 2) { if (!fits(best[0] + Math.sin(r) * d, best[1] + Math.cos(r) * d)) break; n++; } return n; };
    const h = heading(), dd = ((best[2] - h + 540) % 360) - 180, a = Math.abs(dd) <= 90 ? best[2] : best[2] + 180, b = a + 180;
    S.x = best[0]; S.y = best[1]; S.heading = run(b) > run(a) + 2 ? b : a; S.look = 0; S.walk = null;
    from.p.copy(camera.position); from.q.copy(camera.quaternion);
    S.fly = { t: 0, dur: 1.5, down: true }; S.on = true;
    sync();
    return true;
  }
  function goUp() {
    setMotion(false);
    streetPose(from);
    S.fly = { t: 0, dur: 1.3, down: false };
    sync();
  }
  function toggle(sx, sy) { if (S.fly) return S.on; if (S.on && !S.fly) goUp(); else goDown(sx, sy); return S.on; }

  /// Each frame, after the aerial camera is placed: put the camera on the street or on the way.
  /// Returns true when it placed the camera.
  function apply() {
    const t = performance.now(), dt = Math.min(0.1, (t - lastT) / 1000); lastT = t;
    if (!S.on) return false;
    if (S.walk) {
      const dx = S.walk[0] - S.x, dy = S.walk[1] - S.y, d = Math.hypot(dx, dy), step = Math.min(d, Math.max(1.2, d * 2.5) * dt);
      if (d < 0.05) S.walk = null;
      else { const nx = S.x + dx / d * step, ny = S.y + dy / d * step; if (fits(nx, ny)) { S.x = nx; S.y = ny; } else S.walk = null; }
    }
    if (S.motion) dev.update();
    streetPose(pose);
    if (S.fly) {
      S.fly.t += dt;
      const k = ease(Math.min(1, S.fly.t / S.fly.dur));
      if (S.fly.down) {
        // straight down to the lane, turning to level at eye height a little before landing
        camera.position.lerpVectors(from.p, pose.p, k);
        camera.quaternion.slerpQuaternions(from.q, pose.q, Math.min(1, k * 1.15));
      } else {
        // the aerial camera has just been placed for this frame: fly to it from the street
        tmpQ.copy(camera.quaternion);
        const to = camera.position.clone();
        camera.position.lerpVectors(from.p, to, k);
        camera.quaternion.slerpQuaternions(from.q, tmpQ, k);
      }
      if (S.fly.t >= S.fly.dur) { const down = S.fly.down; S.fly = null; if (!down) { S.on = false; sync(); return false; } streetQ.copy(pose.q); }
    } else {
      camera.position.copy(pose.p);
      // smooth the turn (phone readings are noisy; drags are already smooth)
      streetQ.slerp(pose.q, S.motion ? 0.25 : 1);
      camera.quaternion.copy(streetQ);
    }
    const above = camera.position.y - hAt(camera.position.x, -camera.position.z);
    const nearP = THREE.MathUtils.clamp(above * 0.08, 0.08, 1.0);
    if (Math.abs(camera.near - nearP) > 0.01) { camera.near = nearP; camera.updateProjectionMatrix(); }
    camera.updateMatrixWorld();
    return true;
  }

  // ---- looking and walking on the street ----
  const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hitV = new THREE.Vector3();
  /// The ground under a screen point, taken level with where the eye stands.
  function groundHere(px, py) {
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((px - r.left) / r.width) * 2 - 1, -((py - r.top) / r.height) * 2 + 1), camera);
    plane.constant = -hAt(S.x, S.y);
    return ray.ray.intersectPlane(plane, hitV) ? [hitV.x, -hitV.z] : null;
  }
  const pts = new Map();
  let downT = 0, moved = false;
  function walkBy(m) {
    const h = S.heading * D2R, nx = S.x + Math.sin(h) * m, ny = S.y + Math.cos(h) * m;
    if (fits(nx, ny)) { S.x = nx; S.y = ny; }
  }
  function pdown(e) {
    if (!S.on || S.fly) return;
    try { canvas.setPointerCapture(e.pointerId); } catch { /* not a live pointer */ }
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY });
    if (pts.size === 1) { downT = e.timeStamp; moved = false; }
    S.walk = null;
  }
  function pmove(e) {
    const p = pts.get(e.pointerId); if (!p || !S.on || S.fly) return;
    const px = p.x, py = p.y; p.x = e.clientX; p.y = e.clientY;
    if (Math.hypot(p.x - p.x0, p.y - p.y0) > 10) moved = true;
    const k = camera.fov / (canvas.clientHeight || innerHeight);   // degrees per pixel: the picture follows the finger
    if (pts.size === 1) {
      S.heading -= (p.x - px) * k * 1.1;
      if (!S.motion) S.look = THREE.MathUtils.clamp(S.look + (p.y - py) * k, -70, 70);
      if (S.motion) dev.offset += (p.x - px) * k * 1.1 * D2R;
      return;
    }
    if (pts.size !== 2) return;
    const o = [...pts.values()].find((q) => q !== p);
    const d0 = Math.hypot(px - o.x, py - o.y), d1 = Math.hypot(p.x - o.x, p.y - o.y);
    walkBy((d1 - d0) * 0.06 - (p.y - py) * 0.5 * 0.05);   // spread or push both up: forward
  }
  function pup(e) {
    const p = pts.get(e.pointerId); if (!p) return;
    const was = pts.size; pts.delete(e.pointerId);
    if (was === 1 && !moved && e.timeStamp - downT < 300 && S.on && !S.fly) {
      const g = groundHere(e.clientX, e.clientY);
      if (g) {
        let dx = g[0] - S.x, dy = g[1] - S.y; const d = Math.hypot(dx, dy);
        if (d > 40) { dx *= 40 / d; dy *= 40 / d; }
        S.walk = [S.x + dx, S.y + dy];
      }
    }
  }
  canvas.addEventListener("pointerdown", pdown); canvas.addEventListener("pointermove", pmove);
  canvas.addEventListener("pointerup", pup); canvas.addEventListener("pointercancel", pup);

  // ---- the phone's turn ----
  const dev = {
    q: null, raw: null, offset: 0, got: false, timer: 0,
    onEv(e) {
      if (e.alpha == null && e.beta == null && e.gamma == null) return;
      dev.raw = { a: e.alpha || 0, b: e.beta || 0, g: e.gamma || 0 }; dev.got = true;
    },
    update() {
      if (!dev.raw) return;
      const o = ((screen.orientation && screen.orientation.angle) ?? window.orientation ?? 0) * D2R;
      // as three's DeviceOrientationControls: device frame to camera, then the screen's turn
      tmpE.set(dev.raw.b * D2R, dev.raw.a * D2R, -dev.raw.g * D2R, "YXZ");
      const q = new THREE.Quaternion().setFromEuler(tmpE);
      q.multiply(new THREE.Quaternion(-Math.SQRT1_2, 0, 0, Math.SQRT1_2));
      q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -o));
      if (dev.offset == null || dev.needZero) {
        // keep the heading the street view had: the yaw the phone gives now becomes that heading
        const f = new THREE.Vector3(0, 0, -1).applyQuaternion(q), yaw = Math.atan2(-f.x, -f.z);
        dev.offset = -S.heading * D2R - yaw; dev.needZero = false;
      }
      dev.q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), dev.offset).multiply(q);
      const f = new THREE.Vector3(0, 0, -1).applyQuaternion(dev.q);
      S.heading = -Math.atan2(-f.x, -f.z) / D2R;   // walking follows where the phone faces
    },
  };
  addEventListener("deviceorientation", dev.onEv);
  async function setMotion(on) {
    if (!on) { S.motion = false; dev.q = null; clearTimeout(dev.timer); sync(); return false; }
    const DOE = typeof DeviceOrientationEvent !== "undefined" ? DeviceOrientationEvent : null;
    if (!DOE) { line("This device cannot follow the phone's turn here."); sync(); return false; }
    if (typeof DOE.requestPermission === "function") {
      let r = "denied";
      try { r = await DOE.requestPermission(); } catch { r = "denied"; }
      if (r !== "granted") { line("Motion was not allowed, so the view stays on drag."); sync(); return false; }
    }
    S.motion = true; dev.got = false; dev.raw = null; dev.needZero = true; streetQ.copy(camera.quaternion);
    clearTimeout(dev.timer);
    dev.timer = setTimeout(() => { if (S.motion && !dev.got) { S.motion = false; dev.q = null; line("No motion readings here, so the view stays on drag."); sync(); } }, 1500);
    sync();
    return true;
  }

  // ---- buttons and the one line ----
  const msg = document.createElement("div"); msg.className = "st-line"; msg.setAttribute("role", "status");
  const go = document.createElement("button"); go.type = "button"; go.className = "st-btn st-go";
  const tilt = document.createElement("button"); tilt.type = "button"; tilt.className = "st-btn st-tilt"; tilt.innerHTML = PHONE;
  tilt.setAttribute("aria-label", "Look with phone"); tilt.hidden = true;
  go.addEventListener("click", () => toggle());
  tilt.addEventListener("click", () => setMotion(!S.motion));
  function sync() {
    const street = S.on && !(S.fly && !S.fly.down);
    go.innerHTML = street ? UP : DOWN;
    go.setAttribute("aria-label", street ? "Back up to the view from above" : "Down to street view");
    tilt.hidden = !street; tilt.classList.toggle("on", S.motion); tilt.setAttribute("aria-pressed", S.motion);
  }
  sync();
  if (buttons) document.body.append(go, tilt, msg); else document.body.append(msg);

  return {
    apply, toggle, active: () => S.on,
    /// For the shadows and the haze while on the street: where the eye is and how far it cares.
    focus: () => (S.on && !S.fly ? { x: S.x, y: S.y, dist: 24 } : null),
    motion: (on) => (on === undefined ? S.motion : setMotion(on)),
    state: () => ({ camUp: +(Math.asin(THREE.MathUtils.clamp(new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion).y, -1, 1)) / D2R).toFixed(1), on: S.on, flying: !!S.fly, x: +S.x.toFixed(2), y: +S.y.toFixed(2), heading: +S.heading.toFixed(1), look: +S.look.toFixed(1), motion: S.motion, eye: camera.position.toArray().map((v) => +v.toFixed(2)), ground: +hAt(camera.position.x, -camera.position.z).toFixed(2) }),
    detach() {
      canvas.removeEventListener("pointerdown", pdown); canvas.removeEventListener("pointermove", pmove);
      canvas.removeEventListener("pointerup", pup); canvas.removeEventListener("pointercancel", pup);
      removeEventListener("deviceorientation", dev.onEv); clearTimeout(dev.timer);
      go.remove(); tilt.remove(); msg.remove();
    },
  };
}
