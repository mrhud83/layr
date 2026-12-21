// Moving round the territory the way a maps app does.
//
// Touch: one finger drags the ground (the spot under the finger stays under it); two fingers
// pinch to zoom toward the point between them, all the way from the sky down to the street with
// no stops; twisting them turns the view round that point; moving both up or down together tilts.
// Double tap zooms in on the tapped spot; a two-finger tap zooms out. Mouse: drag to move, wheel
// to zoom toward the pointer, right-drag or ctrl-drag to turn (sideways) and tilt (up and down).
// Letting go of a moving drag, pinch or twist carries on for a moment and settles.
//
// It writes only the wanted view (want: x, y north, heading and pitch in degrees, dist in metres);
// the page eases the camera toward it each frame and calls step(dt) to run the carry-on.

const TAU = Math.PI * 2;
const wrap = (a) => ((a + Math.PI) % TAU + TAU) % TAU - Math.PI;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function attachGestures({ canvas, want, limits, bound = Infinity, keepIn = null, groundAt, height = () => innerHeight, enabled = () => true }) {
  const pts = new Map();   // pointerId -> { x, y, x0, y0, t0, button, mouse }
  let two = null;          // the two-finger gesture: decided mode, turn gathered before turning starts
  let lastTap = null, multi = false, multiT = 0, moved = false;
  const fling = { x: 0, y: 0, z: 0, r: 0, on: false };
  const samples = [];      // recent motion: { t, x, y, z, r }

  let evT = 0;   // the time of the event being handled (event time, so a busy frame does not stretch taps)
  const note = (x, y, z, r) => { const t = evT; samples.push({ t, x, y, z, r }); while (samples.length && t - samples[0].t > 120) samples.shift(); };
  const keep = () => {
    want.dist = clamp(want.dist, ...limits.dist); want.pitch = clamp(want.pitch, ...limits.pitch);
    const r = Math.hypot(want.x, want.y); if (r > bound) { want.x *= bound / r; want.y *= bound / r; }
    if (keepIn) keepIn(want);   // the page's own edge (a wall), applied to the wanted view only
  };

  /// Move the ground under screen point a to screen point b (same camera for both, so it holds
  /// however far the camera lags behind the wanted view).
  function drag(ax, ay, bx, by) {
    const A = groundAt(ax, ay), B = groundAt(bx, by);
    let dx, dy;
    if (A && B) { dx = A[0] - B[0]; dy = A[1] - B[1]; }
    else {   // pointing above the horizon: fall back to a plain scale
      const h = want.heading * Math.PI / 180, k = want.dist / height() * 1.6, sx = bx - ax, sy = by - ay;
      dx = -(Math.cos(h) * sx - Math.sin(h) * sy) * k; dy = -(-Math.sin(h) * sx - Math.cos(h) * sy) * k;
    }
    const m = Math.hypot(dx, dy), cap = Math.max(want.dist * 0.35, 3);   // near the horizon a pixel is a long way
    if (m > cap) { dx *= cap / m; dy *= cap / m; }
    want.x += dx; want.y += dy;
    return [dx, dy];
  }
  /// Zoom by factor f (new dist / old dist) keeping the ground under screen point (sx, sy) put.
  function zoomAt(f, sx, sy) {
    const d0 = want.dist, d1 = clamp(d0 * f, ...limits.dist), k = d1 / d0;
    want.dist = d1;
    const P = sx == null ? null : groundAt(sx, sy);
    if (P) {
      let ox = P[0] - want.x, oy = P[1] - want.y; const m = Math.hypot(ox, oy), cap = d0 * 2.5;
      if (m > cap) { ox *= cap / m; oy *= cap / m; }
      want.x += ox * (1 - k); want.y += oy * (1 - k);
    }
    return Math.log(k);
  }
  /// Turn by a (radians, screen clockwise) round the ground under screen point (sx, sy).
  function turnAt(a, sx, sy) {
    want.heading -= a * 180 / Math.PI;
    const P = sx == null ? null : groundAt(sx, sy);
    if (P) {
      const c = Math.cos(a), s = Math.sin(a), ox = want.x - P[0], oy = want.y - P[1];
      want.x = P[0] + c * ox - s * oy; want.y = P[1] + s * ox + c * oy;
    }
  }
  function tilt(dyPx) { want.pitch = clamp(want.pitch + dyPx * 0.22, ...limits.pitch); }

  function down(e) {
    if (!enabled()) { pts.clear(); two = null; fling.on = false; return; }
    evT = e.timeStamp;
    try { canvas.setPointerCapture(e.pointerId); } catch { /* not a live pointer */ }
    fling.on = false; samples.length = 0;
    const p = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t0: evT, button: e.button, mouse: e.pointerType === "mouse" };
    pts.set(e.pointerId, p);
    if (pts.size === 1) { moved = false; multi = false; }
    if (pts.size === 2) { const [a, b] = [...pts.values()]; two = { mode: null, a0: [a.x, a.y], b0: [b.x, b.y], turn: 0, turning: false }; multi = true; multiT = evT; }
  }
  function move(e) {
    const p = pts.get(e.pointerId); if (!p) return;
    evT = e.timeStamp;
    const px = p.x, py = p.y; p.x = e.clientX; p.y = e.clientY;
    if (Math.hypot(p.x - p.x0, p.y - p.y0) > 10) moved = true;
    if (pts.size === 1) {
      const dx = p.x - px, dy = p.y - py;
      if (p.mouse && (p.button === 2 || e.ctrlKey || e.shiftKey || e.metaKey)) {   // turn and tilt
        want.heading -= dx * 0.3; tilt(dy); note(0, 0, 0, -dx * 0.3 * Math.PI / 180);
      } else { const [mx, my] = drag(px, py, p.x, p.y); note(mx, my, 0, 0); }
      keep(); return;
    }
    if (pts.size !== 2 || !two) return;
    // the other finger has not moved in this event; the gesture is read from both
    const [a, b] = [...pts.values()], o = a === p ? b : a;
    const pa = [px, py], cur = [p.x, p.y], oth = [o.x, o.y];
    const m0 = [(pa[0] + oth[0]) / 2, (pa[1] + oth[1]) / 2], m1 = [(cur[0] + oth[0]) / 2, (cur[1] + oth[1]) / 2];
    const d0 = Math.hypot(pa[0] - oth[0], pa[1] - oth[1]), d1 = Math.hypot(cur[0] - oth[0], cur[1] - oth[1]);
    const g0 = Math.atan2(pa[1] - oth[1], pa[0] - oth[0]), g1 = Math.atan2(cur[1] - oth[1], cur[0] - oth[0]);
    if (!two.mode) {
      // decide once the fingers have gone somewhere: both up or down together is a tilt
      const A = a === p ? two.a0 : two.b0, B = a === p ? two.b0 : two.a0;   // start of this finger, start of the other
      const da = [cur[0] - A[0], cur[1] - A[1]], db = [oth[0] - B[0], oth[1] - B[1]];
      if (Math.max(Math.hypot(...da), Math.hypot(...db)) < 9) return;
      const sd = Math.hypot(cur[0] - oth[0], cur[1] - oth[1]) - Math.hypot(A[0] - B[0], A[1] - B[1]);
      const vy = (da[1] + db[1]) / 2, vx = (da[0] + db[0]) / 2;
      two.mode = da[1] * db[1] > 0 && Math.abs(vy) > 1.4 * Math.abs(vx) && Math.abs(sd) < 0.6 * Math.abs(vy) ? "tilt" : "map";
      return;
    }
    if (two.mode === "tilt") { tilt((m1[1] - m0[1])); keep(); return; }
    const [mx, my] = drag(m0[0], m0[1], m1[0], m1[1]);
    const z = d1 > 4 && d0 > 4 ? zoomAt(d0 / d1, m1[0], m1[1]) : 0;
    // a twist only starts turning past a few degrees, so a pinch does not wobble the view
    const da = wrap(g1 - g0); let r = 0;
    two.turn += da;
    if (!two.turning && Math.abs(two.turn) > 0.16) two.turning = true;
    if (two.turning) { turnAt(da, m1[0], m1[1]); r = da; }
    note(mx, my, z, r);
    keep();
  }
  function up(e) {
    const p = pts.get(e.pointerId); if (!p) return;
    const was = pts.size; pts.delete(e.pointerId);
    const now = evT = e.timeStamp;
    if (was === 2) {
      two = null;
      if (!moved && now - multiT < 280) { zoomAt(2, null); lastTap = null; }   // two-finger tap: out
    }
    if (pts.size) { samples.length = 0; return; }
    // a tap; two taps close together zoom in on the spot
    if (!multi && !moved && now - p.t0 < 280 && p.button !== 2) {
      if (lastTap && now - lastTap.t < 320 && Math.hypot(p.x - lastTap.x, p.y - lastTap.y) < 40) { zoomAt(0.5, p.x, p.y); keep(); lastTap = null; }
      else lastTap = { t: now, x: p.x, y: p.y };
      return;
    }
    // carry on with the motion of the last moment, if the fingers were still moving
    while (samples.length && now - samples[0].t > 100) samples.shift();
    if (samples.length && now - samples[samples.length - 1].t < 50) {
      const span = Math.max(16, now - samples[0].t) / 1000;
      const s = samples.reduce((a, v) => ({ x: a.x + v.x, y: a.y + v.y, z: a.z + v.z, r: a.r + v.r }), { x: 0, y: 0, z: 0, r: 0 });
      const cap = want.dist * 3;
      let vx = s.x / span, vy = s.y / span; const m = Math.hypot(vx, vy); if (m > cap) { vx *= cap / m; vy *= cap / m; }
      Object.assign(fling, { x: vx, y: vy, z: clamp(s.z / span, -3, 3), r: clamp(s.r / span, -3, 3), on: true });
    }
    samples.length = 0;
  }
  function wheel(e) {
    e.preventDefault();
    if (!enabled()) return;
    fling.on = false;
    const k = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? 800 : 1;
    zoomAt(Math.exp(clamp(e.deltaY * k, -300, 300) * 0.0015), e.clientX, e.clientY);
    keep();
  }
  const menu = (e) => e.preventDefault();
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);
  canvas.addEventListener("wheel", wheel, { passive: false });
  canvas.addEventListener("contextmenu", menu);

  return {
    /// Run the carry-on after a fling: short and damped (gone in about half a second).
    step(dt) {
      if (!enabled()) { fling.on = false; return false; }
      if (!fling.on || pts.size) return false;
      dt = Math.min(dt, 0.05);
      want.x += fling.x * dt; want.y += fling.y * dt;
      if (fling.z) want.dist = clamp(want.dist * Math.exp(fling.z * dt), ...limits.dist);
      if (fling.r) want.heading -= fling.r * dt * 180 / Math.PI;
      keep();
      const k = Math.exp(-dt / 0.16);
      fling.x *= k; fling.y *= k; fling.z *= k; fling.r *= k;
      if (Math.hypot(fling.x, fling.y) < want.dist * 0.01 && Math.abs(fling.z) < 0.01 && Math.abs(fling.r) < 0.005) fling.on = false;
      return true;
    },
    busy: () => pts.size > 0 || fling.on,
    detach() {
      canvas.removeEventListener("pointerdown", down); canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up); canvas.removeEventListener("pointercancel", up);
      canvas.removeEventListener("wheel", wheel); canvas.removeEventListener("contextmenu", menu);
    },
  };
}
