// Street view: one button flies the camera down to eye height on the lane nearest the middle of
// the picture, and the same button flies it back up to the view it left.
//
// On the street, as in a game: a thumbstick appears where the thumb lands in the lower left of
// the screen; push it to walk, push it right out to jog, and the walk eases in and out. One finger
// anywhere else drags to look round (turn, and a limited tip up and down); a tap on the ground
// walks there; two fingers pinched apart step forward. On a computer: W A S D or the arrow keys
// (left and right turn), the mouse drags to look, shift jogs.
//
// The walker keeps to the ground, steps over small things, and slides along the walls of the
// houses as they are drawn (their real footprints, the boxes the light is traced from) and round
// tree trunks; tree crowns are above the eye and do not stop it. A small head bob can be turned
// on (off unless asked: bob()).
//
// "Look with phone" (only on the street, off until asked): the camera follows the phone as it is
// held up and turned (DeviceOrientationEvent; on iOS the permission is asked from that tap), and
// the stick still walks, toward where the phone faces. The readings are smoothed; dragging still
// turns the heading. If permission is refused, the API is missing or no readings come, it turns
// itself off and says so in one line.
import * as THREE from "three";
import { askMotion } from "./motion.js";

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
.st-tilt { right: calc(18px + env(safe-area-inset-right)); bottom: calc(102px + env(safe-area-inset-bottom)); }
.st-tilt[hidden] { display: none; }
.st-tilt.on { color: #f3d891; box-shadow: inset 0 0 0 1px rgba(201,169,100,0.9), inset 1px 2px 4px rgba(0,0,0,0.7), 0 0 0 1px rgba(0,0,0,0.6); }
.st-line { position: fixed; left: 50%; bottom: calc(104px + env(safe-area-inset-bottom)); z-index: 30; transform: translateX(-50%); max-width: 86vw;
  padding: 8px 14px; border-radius: 3px; color: #ebe6da; font: 500 15px/1.25 "CS Book", "EB Garamond", Georgia, serif; text-align: center;
  background: rgba(10,11,13,0.82); box-shadow: inset 0 0 0 1px rgba(201,169,100,0.35); pointer-events: none; transition: opacity 0.3s; }
.st-line:empty { opacity: 0; }
.st-stick { position: fixed; z-index: 29; left: 0; top: 0; width: 132px; height: 132px; margin: -66px 0 0 -66px; border-radius: 50%; pointer-events: none;
  background: radial-gradient(circle, rgba(0,0,0,0.0) 52%, rgba(0,0,0,0.38) 53%, rgba(0,0,0,0.1) 70%), radial-gradient(circle at 40% 34%, rgba(255,236,205,0.1), rgba(0,0,0,0.45) 72%), ${U("metal.webp")} 0 0 / 220px, #15181c;
  box-shadow: inset 0 0 0 2px rgba(201,169,100,0.55), inset 0 0 0 4px rgba(0,0,0,0.6), inset 0 6px 14px rgba(0,0,0,0.7), 0 0 0 1px rgba(0,0,0,0.7), 0 4px 10px rgba(0,0,0,0.45);
  opacity: 0; transition: opacity 0.18s; }
.st-stick.on { opacity: 0.92; }
.st-stick.rest { opacity: 0.34; }
.st-stick[hidden] { display: none; }
.st-stick::before, .st-stick::after { content: ""; position: absolute; left: 50%; top: 50%; width: 6px; height: 6px; margin: -3px; background: rgba(201,169,100,0.6); transform: rotate(45deg); }
.st-stick::before { transform: translate(0, -52px) rotate(45deg); } .st-stick::after { transform: translate(0, 52px) rotate(45deg); }
.st-knob { position: absolute; left: 50%; top: 50%; width: 58px; height: 58px; margin: -29px 0 0 -29px; border-radius: 50%;
  background: radial-gradient(circle at 36% 30%, rgba(255,236,205,0.28), rgba(0,0,0,0.3) 66%), ${U("metal.webp")} 40px 20px / 160px, #2a2d31;
  box-shadow: inset 1px 1px 0 rgba(255,240,215,0.35), inset -1px -2px 0 rgba(0,0,0,0.85), 0 0 0 1px rgba(0,0,0,0.75), 0 5px 9px rgba(0,0,0,0.6); }
.st-knob::after { content: ""; position: absolute; inset: 15px; border-radius: 50%; box-shadow: inset 0 0 0 2px rgba(201,169,100,0.7), inset 0 1px 2px rgba(0,0,0,0.8); }
.st-stick.jog .st-knob::after { box-shadow: inset 0 0 0 2px #f3d891, 0 0 9px rgba(243,216,145,0.65); }
`;
// a figure standing on a lane (down), and a figure with an arrow up (back up)
const DOWN = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="2.2"/><path d="M12 7.5V14M12 14L9.5 19.5M12 14L14.5 19.5M8.5 10.5L12 9L15.5 10.5"/><path d="M4 21.5H20"/></svg>`;
const UP = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M6.5 10.5L12 5L17.5 10.5"/><path d="M4 21.5H20"/></svg>`;
const PHONE = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="3" width="8" height="15" rx="1.6"/><path d="M11 15.5H13"/><path d="M4.5 9A8 8 0 0 0 4.5 15M19.5 9A8 8 0 0 1 19.5 15"/></svg>`;

function addStyles(css) {
  try { const s = new CSSStyleSheet(); s.replaceSync(css); document.adoptedStyleSheets = [...document.adoptedStyleSheets, s]; }
  catch { const e = document.createElement("style"); e.textContent = css; document.head.appendChild(e); }
}
const smoothstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const WALK = 1.45, JOG = 3.6, BODY = 0.32, PITCH = 60;

/// The walker against the houses and trunks: pushed out of every box (oriented rectangles,
/// { c, u, a, b }) and trunk circle ({ x, y, r }) it overlaps, a few rounds. Returns the place
/// and whether it touched anything (with the last push's direction).
export function resolveBody(x, y, boxes, trunks, r = BODY) {
  let hit = false, nx = 0, ny = 0;
  for (let it = 0; it < 4; it++) {
    let moved = false;
    for (const b of boxes) {
      if (b.over) continue;   // a roof on posts (a market hall): walked under
      const R0 = b.a + b.b + r; if (Math.abs(x - b.c[0]) > R0 || Math.abs(y - b.c[1]) > R0) continue;
      const ux = b.u[0], uy = b.u[1], ul = Math.hypot(ux, uy) || 1, cu = ux / ul, su = uy / ul;
      const dx = x - b.c[0], dy = y - b.c[1], lx = dx * cu + dy * su, ly = -dx * su + dy * cu;
      const qx = Math.abs(lx) - b.a, qy = Math.abs(ly) - b.b;
      if (qx >= r || qy >= r) continue;
      let mx, my, pen;
      if (qx > 0 && qy > 0) { const d = Math.hypot(qx, qy); if (d >= r) continue; mx = Math.sign(lx) * qx / d; my = Math.sign(ly) * qy / d; pen = r - d; }
      else if (qx > qy) { mx = Math.sign(lx) || 1; my = 0; pen = r - qx; }
      else { mx = 0; my = Math.sign(ly) || 1; pen = r - qy; }
      const wx = mx * cu - my * su, wy = mx * su + my * cu;
      x += wx * (pen + 1e-3); y += wy * (pen + 1e-3); nx = wx; ny = wy; hit = moved = true;
    }
    for (const t of trunks) {
      const dx = x - t.x, dy = y - t.y, d = Math.hypot(dx, dy), m = t.r + r;
      if (d >= m) continue;
      const k = d > 1e-4 ? 1 / d : 0, wx = k ? dx * k : 1, wy = k ? dy * k : 0;
      x += wx * (m - d + 1e-3); y += wy * (m - d + 1e-3); nx = wx; ny = wy; hit = moved = true;
    }
    if (!moved) break;
  }
  return { x, y, hit, nx, ny };
}
/// True if the point (with the body's room) is inside a house box.
export function inBox(x, y, boxes, r = 0) {
  for (const b of boxes) {
    if (b.over) continue;
    const ul = Math.hypot(b.u[0], b.u[1]) || 1, cu = b.u[0] / ul, su = b.u[1] / ul, dx = x - b.c[0], dy = y - b.c[1];
    if (Math.abs(dx * cu + dy * su) < b.a + r && Math.abs(-dx * su + dy * cu) < b.b + r) return true;
  }
  return false;
}

export function attachStreet({ canvas, camera, hAt, lanes = null, boxes = () => [], trunks = [], bound = 100, groundAt, heading = () => 0, base = "/art/real/", buttons = true }) {
  const U = (f) => `url("${base}ui/${f}")`;
  addStyles(CSS(U));
  // ---- where an eye fits on the lanes: points every 2 m along the shaped lanes (lanes.js) ----
  const spots = lanes ? lanes.spots(bound) : [];
  const trunkList = trunks.map((t) => ({ x: t.x, y: t.y, r: Math.min(0.75, 0.15 + t.h * 0.025) }));
  const free = (x, y) => { const r = resolveBody(x, y, boxes(), trunkList); return !r.hit; };
  const fits = (x, y) => Math.hypot(x, y) < bound && free(x, y);

  const S = { on: false, x: 0, y: 0, heading: 0, look: 0, fly: null, walk: null, motion: false, vx: 0, vy: 0, eyeZ: 0, bob: false, phase: 0, hit: false, jog: false, stuck: 0 };
  const pose = { p: new THREE.Vector3(), q: new THREE.Quaternion() }, from = { p: new THREE.Vector3(), q: new THREE.Quaternion() };
  const tmpE = new THREE.Euler(0, 0, 0, "YXZ"), tmpQ = new THREE.Quaternion();
  let streetQ = new THREE.Quaternion(), lastT = performance.now();
  const line = (t) => { msg.textContent = t || ""; clearTimeout(line.t); if (t) line.t = setTimeout(() => { msg.textContent = ""; }, 4500); };

  /// The street pose: eye height over the ground, looking along heading, tipped by look (degrees).
  function streetPose(out) {
    const sp = Math.hypot(S.vx, S.vy), bob = S.bob ? Math.sin(S.phase * 2) * 0.022 * Math.min(1, sp / WALK) : 0;
    out.p.set(S.x, S.eyeZ + bob, -S.y);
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
    S.x = best[0]; S.y = best[1]; S.heading = run(b) > run(a) + 2 ? b : a; S.look = 0; S.walk = null; S.vx = S.vy = 0; S.eyeZ = hAt(S.x, S.y) + EYE;
    from.p.copy(camera.position); from.q.copy(camera.quaternion);
    S.fly = { t: 0, dur: 1.5, down: true }; S.on = true;
    sync();
    return true;
  }
  function goUp() {
    setMotion(false); stickEnd();
    streetPose(from);
    S.fly = { t: 0, dur: 1.3, down: false };
    sync();
  }
  function toggle(sx, sy) { if (S.fly) return S.on; if (S.on && !S.fly) goUp(); else goDown(sx, sy); return S.on; }

  // ---- walking: what the stick, the keys and a tap ask for, eased, against the walls ----
  const keys = new Set();
  /// the wanted walk: [forward, right] (each -1..1) and whether to jog
  function wish() {
    let f = 0, r = 0, jog = keys.has("ShiftLeft") || keys.has("ShiftRight");
    if (keys.has("KeyW") || keys.has("ArrowUp")) f += 1;
    if (keys.has("KeyS") || keys.has("ArrowDown")) f -= 1;
    if (keys.has("KeyD")) r += 1;
    if (keys.has("KeyA")) r -= 1;
    const kn = Math.hypot(f, r); if (kn > 1) { f /= kn; r /= kn; }
    let spd = kn > 0 ? (jog ? JOG : WALK) : 0;
    if (stick.id != null) {
      const m = Math.min(1, Math.hypot(stick.dx, stick.dy) / STICK_R);
      if (m > 0.12) {
        const a = Math.atan2(stick.dx, -stick.dy); f = Math.cos(a); r = Math.sin(a);
        spd = WALK * Math.min(1, (m - 0.12) / 0.55) + (JOG - WALK) * smoothstep(0.8, 0.97, m); jog = m > 0.86;
      }
    }
    return { f, r, spd, jog };
  }
  /// One step of the walker, dt seconds.
  function step(dt) {
    const w = wish(), h = S.heading * D2R, fx = Math.sin(h), fy = Math.cos(h);
    let tvx = (fx * w.f + fy * w.r) * w.spd, tvy = (fy * w.f - fx * w.r) * w.spd;
    if (w.spd > 0) S.walk = null;
    if (S.walk) {   // tapped: walk there, easing to a stop
      const dx = S.walk[0] - S.x, dy = S.walk[1] - S.y, d = Math.hypot(dx, dy), v = Math.min(WALK * 1.15, d * 1.6);
      if (d < 0.15) S.walk = null; else { tvx = dx / d * v; tvy = dy / d * v; }
    }
    S.jog = w.jog;
    const turn = (keys.has("ArrowLeft") ? -1 : 0) + (keys.has("ArrowRight") ? 1 : 0);
    if (turn) { S.heading += turn * 95 * dt; if (S.motion) dev.offset -= turn * 95 * dt * D2R; }
    // eased: quick to start, a little quicker to stop
    const k = 1 - Math.exp(-dt * (Math.hypot(tvx, tvy) > Math.hypot(S.vx, S.vy) ? 6 : 9));
    S.vx += (tvx - S.vx) * k; S.vy += (tvy - S.vy) * k;
    if (Math.hypot(S.vx, S.vy) < 0.01 && !tvx && !tvy) { S.vx = S.vy = 0; }
    if (S.vx || S.vy) {
      const x0 = S.x, y0 = S.y;
      let nx = S.x + S.vx * dt, ny = S.y + S.vy * dt;
      const rr = Math.hypot(nx, ny); if (rr > bound) { nx *= bound / rr; ny *= bound / rr; }
      const res = resolveBody(nx, ny, boxes(), trunkList);
      S.x = res.x; S.y = res.y; S.hit = res.hit;
      if (res.hit) {   // slide: the push into the wall taken out of the walk
        const vn = S.vx * res.nx + S.vy * res.ny; if (vn < 0) { S.vx -= vn * res.nx; S.vy -= vn * res.ny; }
      }
      const moved = Math.hypot(S.x - x0, S.y - y0);
      S.phase += moved * 2.6;
      // a tapped walk that is getting nowhere (into a corner) gives up
      if (S.walk) { S.stuck = moved < 0.15 * dt * WALK ? S.stuck + dt : 0; if (S.stuck > 0.6) { S.walk = null; S.stuck = 0; } }
    }
    // the eye follows the ground, a little softened
    const gz = hAt(S.x, S.y) + EYE;
    S.eyeZ += (gz - S.eyeZ) * (1 - Math.exp(-dt * 14));
    if (Math.abs(gz - S.eyeZ) > 0.6) S.eyeZ = gz + Math.sign(S.eyeZ - gz) * 0.6;
  }

  /// Each frame, after the aerial camera is placed: put the camera on the street or on the way.
  /// Returns true when it placed the camera.
  function apply() {
    const t = performance.now(), dt = Math.min(0.25, (t - lastT) / 1000); lastT = t;
    if (!S.on) return false;
    // the walk in small steps, so a slow frame cannot carry the walker through a wall
    if (!S.fly) for (let n = Math.ceil(dt / (1 / 30)), i = 0; i < n; i++) step(dt / n);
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
    stickShow();
    return true;
  }

  // ---- the thumbstick: where the thumb lands in the lower left ----
  const STICK_R = 52;
  const stick = { id: null, x0: 0, y0: 0, dx: 0, dy: 0 };
  const stickEl = document.createElement("div"); stickEl.className = "st-stick"; stickEl.setAttribute("aria-hidden", "true"); stickEl.hidden = true;
  const knob = document.createElement("div"); knob.className = "st-knob"; stickEl.append(knob);
  const coarse = typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches;
  const inZone = (e) => { const r = canvas.getBoundingClientRect(); return e.clientX - r.left < r.width * 0.5 && e.clientY - r.top > r.height * 0.52; };
  const restAt = () => { const r = canvas.getBoundingClientRect(); return [r.left + 96, r.bottom - 150]; };
  function stickShow() {
    const street = S.on && !S.fly;
    stickEl.hidden = !street || (!coarse && stick.id == null);
    if (stickEl.hidden) return;
    const [x, y] = stick.id != null ? [stick.x0, stick.y0] : restAt();
    stickEl.style.transform = `translate(${x}px, ${y}px)`;
    const m = Math.hypot(stick.dx, stick.dy), k = m > STICK_R ? STICK_R / m : 1;
    knob.style.transform = `translate(${stick.dx * k}px, ${stick.dy * k}px)`;
    stickEl.classList.toggle("on", stick.id != null); stickEl.classList.toggle("rest", stick.id == null);
    stickEl.classList.toggle("jog", stick.id != null && S.jog);
  }
  function stickEnd() { stick.id = null; stick.dx = stick.dy = 0; stickShow(); }

  // ---- looking (and tapping) on the street ----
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
    const h = S.heading * D2R, res = resolveBody(S.x + Math.sin(h) * m, S.y + Math.cos(h) * m, boxes(), trunkList);
    if (Math.hypot(res.x, res.y) < bound) { S.x = res.x; S.y = res.y; }
  }
  function pdown(e) {
    if (!S.on || S.fly) return;
    try { canvas.setPointerCapture(e.pointerId); } catch { /* not a live pointer */ }
    if (e.pointerType !== "mouse" && stick.id == null && inZone(e)) {
      stick.id = e.pointerId; stick.x0 = e.clientX; stick.y0 = e.clientY; stick.dx = stick.dy = 0; S.walk = null; stickShow();
      return;
    }
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY });
    if (pts.size === 1) { downT = e.timeStamp; moved = false; }
  }
  function pmove(e) {
    if (e.pointerId === stick.id) { stick.dx = e.clientX - stick.x0; stick.dy = e.clientY - stick.y0; return; }
    const p = pts.get(e.pointerId); if (!p || !S.on || S.fly) return;
    const px = p.x, py = p.y; p.x = e.clientX; p.y = e.clientY;
    if (Math.hypot(p.x - p.x0, p.y - p.y0) > 10) { moved = true; S.walk = null; }
    const k = camera.fov / (canvas.clientHeight || innerHeight);   // degrees per pixel: the picture follows the finger
    if (pts.size === 1) {
      S.heading -= (p.x - px) * k * 1.1;
      if (!S.motion) S.look = THREE.MathUtils.clamp(S.look + (p.y - py) * k, -PITCH, PITCH);
      if (S.motion) dev.offset += (p.x - px) * k * 1.1 * D2R;
      return;
    }
    if (pts.size !== 2) return;
    const o = [...pts.values()].find((q) => q !== p);
    const d0 = Math.hypot(px - o.x, py - o.y), d1 = Math.hypot(p.x - o.x, p.y - o.y);
    walkBy((d1 - d0) * 0.06 - (p.y - py) * 0.5 * 0.05);   // spread or push both up: forward
  }
  function pup(e) {
    if (e.pointerId === stick.id) { stickEnd(); return; }
    const p = pts.get(e.pointerId); if (!p) return;
    const was = pts.size; pts.delete(e.pointerId);
    if (was === 1 && !moved && e.timeStamp - downT < 300 && S.on && !S.fly) {
      const g = groundHere(e.clientX, e.clientY);
      if (g) {
        let dx = g[0] - S.x, dy = g[1] - S.y; const d = Math.hypot(dx, dy);
        if (d > 40) { dx *= 40 / d; dy *= 40 / d; }
        S.walk = [S.x + dx, S.y + dy]; S.stuck = 0;
      }
    }
  }
  canvas.addEventListener("pointerdown", pdown); canvas.addEventListener("pointermove", pmove);
  canvas.addEventListener("pointerup", pup); canvas.addEventListener("pointercancel", pup);
  const WALK_KEYS = new Set(["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "ShiftLeft", "ShiftRight"]);
  const typing = (e) => { const t = e.target; return t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable); };
  function kdown(e) {
    if (!S.on || typing(e) || !WALK_KEYS.has(e.code)) return;
    keys.add(e.code); if (e.code.startsWith("Arrow")) e.preventDefault();
  }
  function kup(e) { keys.delete(e.code); }
  const kblur = () => keys.clear();
  addEventListener("keydown", kdown); addEventListener("keyup", kup); addEventListener("blur", kblur);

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
      const r = await askMotion();   // shared with the you-are-here marker (motion.js): asked once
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
  if (buttons) document.body.append(go, tilt, msg, stickEl); else document.body.append(msg, stickEl);

  return {
    apply, toggle, active: () => S.on,
    /// For the shadows and the haze while on the street: where the eye is and how far it cares.
    focus: () => (S.on && !S.fly ? { x: S.x, y: S.y, dist: 24 } : null),
    motion: (on) => (on === undefined ? S.motion : setMotion(on)),
    /// The small head bob: bob() reads it, bob(true|false) sets it (off unless asked).
    bob: (on) => { if (on !== undefined) S.bob = !!on; return S.bob; },
    /// For checks: run the walker for `secs` seconds (60 steps a second) with a wanted walk
    /// { f, r, jog, turn } (stick-like), without drawing; returns the path walked.
    sim(secs, want = {}) {
      const out = []; const saved = { ...stick };
      stick.id = want.f || want.r ? -99 : null; const m = want.jog ? STICK_R : STICK_R * 0.7;
      stick.dx = (want.r || 0) * m; stick.dy = -(want.f || 0) * m;
      for (let i = 0; i < secs * 60; i++) { if (want.turn) S.heading += want.turn / 60; step(1 / 60); if (i % 6 === 0) out.push([+S.x.toFixed(2), +S.y.toFixed(2), S.hit ? 1 : 0, inBox(S.x, S.y, boxes()) ? 1 : 0]); }
      Object.assign(stick, saved);
      return out;
    },
    /// Put the walker at x, y facing heading (for checks).
    place(x, y, hd) { S.x = x; S.y = y; if (hd !== undefined) S.heading = hd; S.vx = S.vy = 0; S.eyeZ = hAt(x, y) + EYE; return true; },
    state: () => ({ camUp: +(Math.asin(THREE.MathUtils.clamp(new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion).y, -1, 1)) / D2R).toFixed(1), on: S.on, flying: !!S.fly, x: +S.x.toFixed(2), y: +S.y.toFixed(2), heading: +S.heading.toFixed(1), look: +S.look.toFixed(1), motion: S.motion, speed: +Math.hypot(S.vx, S.vy).toFixed(2), touching: S.hit, jog: S.jog, walkTo: S.walk, stick: stick.id != null ? [Math.round(stick.dx), Math.round(stick.dy)] : null, stickShown: !stickEl.hidden, inHouse: inBox(S.x, S.y, boxes()), eye: camera.position.toArray().map((v) => +v.toFixed(2)), ground: +hAt(camera.position.x, -camera.position.z).toFixed(2) }),
    detach() {
      canvas.removeEventListener("pointerdown", pdown); canvas.removeEventListener("pointermove", pmove);
      canvas.removeEventListener("pointerup", pup); canvas.removeEventListener("pointercancel", pup);
      removeEventListener("keydown", kdown); removeEventListener("keyup", kup); removeEventListener("blur", kblur);
      removeEventListener("deviceorientation", dev.onEv); clearTimeout(dev.timer);
      go.remove(); tilt.remove(); msg.remove(); stickEl.remove();
    },
  };
}
