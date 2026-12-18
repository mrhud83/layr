// The time dial: a ruled tape that slides under a fixed needle. The past is to the left.
import { NOW, sAt, yaAt, deepest, fmtTime } from "./time.js";

const TAPE = 2300; // pixels for the whole of time
const FONT = '-apple-system, "SF Pro Text", "Helvetica Neue", system-ui, sans-serif';

function marks() {
  const out = [];
  // decades, with a label every 50 years, back to 1500
  for (let y = Math.floor(NOW / 10) * 10; y >= 1500; y -= 10) out.push({ ya: NOW - y, label: y % 50 === 0 ? String(y) : null, major: y % 50 === 0 });
  for (let y = 1400; y >= 100; y -= 100) out.push({ ya: NOW - y, label: y % 500 === 0 ? `${y} CE` : null, major: y % 500 === 0 });
  const deep = [2500, 3000, 4000, 5000, 7000, 1e4, 1.2e4, 1.5e4, 2e4, 5e4, 1e5, 2.5e5, 5e5, 1e6, 2.5e6, 5e6, 1e7, 2e7, 3.5e7, 6.6e7, 1e8, 1.5e8, 2e8, 2.5e8, 3e8, 3.6e8, 4.2e8, 4.85e8, 5.4e8, 1e9, 1.5e9, 2e9, 2.5e9, 3e9, 4e9];
  const labelled = new Set([3000, 5000, 1.2e4, 2e4, 1e5, 1e6, 5e6, 2e7, 6.6e7, 1e8, 2e8, 3e8, 4.2e8, 5.4e8, 1e9, 2e9, 3e9, 4e9]);
  const max = deepest();
  for (const ya of deep) if (ya <= max * 1.001) out.push({ ya, label: labelled.has(ya) ? fmtTime(ya, true) : null, major: labelled.has(ya) });
  return out;
}

export function createDial(canvas, onChange) {
  const ctx = canvas.getContext("2d");
  let W = 0, H = 0, dpr = 1, s = 0, target = null, vel = 0, raf = 0, ticks = marks(), dots = [], ink = [29, 29, 31], accent = "#c2542d", onGrab = null;

  function resize() {
    const r = canvas.getBoundingClientRect(); dpr = Math.min(window.devicePixelRatio || 1, 3);
    W = r.width; H = r.height; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); draw();
  }
  const xOf = v => W / 2 - (v - s) * TAPE;

  function draw() {
    if (!W) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    const c = a => `rgba(${ink[0]},${ink[1]},${ink[2]},${a})`;
    // the tape's ends
    ctx.fillStyle = c(0.05);
    const x0 = xOf(1), x1 = xOf(0);
    ctx.beginPath(); ctx.roundRect(x0 - 8, 4, x1 - x0 + 16, 30, 6); ctx.fill();
    ctx.textAlign = "center"; ctx.textBaseline = "alphabetic"; ctx.font = `600 10.5px ${FONT}`;
    let lastLabel = -1e9;
    for (const t of ticks) {
      const x = xOf(sAt(t.ya));
      if (x < -30 || x > W + 30) continue;
      ctx.fillStyle = c(t.major ? 0.55 : 0.22);
      ctx.fillRect(x - 0.5, 8, 1, t.major ? 20 : 11);
      if (t.label && Math.abs(x - lastLabel) > 44) { ctx.fillStyle = c(0.6); ctx.fillText(t.label, x, 50); lastLabel = x; }
    }
    { const x = xOf(0); if (x < W + 40) { ctx.fillStyle = c(0.8); ctx.fillRect(x - 1, 6, 2, 24); ctx.font = `700 10.5px ${FONT}`; if (Math.abs(x - lastLabel) > 36) ctx.fillText("Today", x, 50); } }
    // where the finds are
    ctx.fillStyle = accent;
    for (const d of dots) { const x = xOf(d); if (x < -4 || x > W + 4) continue; ctx.globalAlpha = 0.75; ctx.beginPath(); ctx.arc(x, 32, 2.1, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
  }

  function emit() { draw(); onChange(s); }
  function step() {
    raf = 0;
    if (target != null) {
      const d = target - s; s += d * 0.12;
      if (Math.abs(d) < 0.0006) { s = target; target = null; }
      emit();
    } else if (Math.abs(vel) > 0.00004) {
      s = Math.min(1, Math.max(0, s + vel)); vel *= 0.94;
      if (s === 0 || s === 1) vel = 0;
      emit();
    } else return;
    raf = requestAnimationFrame(step);
  }
  const run = () => { if (!raf) raf = requestAnimationFrame(step); };

  let drag = null;
  canvas.addEventListener("pointerdown", e => {
    canvas.setPointerCapture(e.pointerId); target = null; vel = 0; onGrab?.();
    drag = { x: e.clientX, s, moved: false, lx: e.clientX, lt: performance.now(), v: 0 };
  });
  canvas.addEventListener("pointermove", e => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) < 4) return;
    drag.moved = true;
    const now = performance.now(), dt = Math.max(1, now - drag.lt);
    drag.v = drag.v * 0.6 + ((e.clientX - drag.lx) / TAPE) * (16.7 / dt) * 0.4; drag.lx = e.clientX; drag.lt = now;
    s = Math.min(1, Math.max(0, drag.s + dx / TAPE)); emit();
  });
  const end = e => {
    const d = drag; drag = null;
    if (!d) return;
    if (!d.moved) { const r = canvas.getBoundingClientRect(); target = Math.min(1, Math.max(0, s - (e.clientX - r.left - W / 2) / TAPE)); run(); return; }
    if (performance.now() - d.lt < 80) { vel = d.v; run(); }
  };
  canvas.addEventListener("pointerup", end); canvas.addEventListener("pointercancel", () => { drag = null; });
  canvas.addEventListener("wheel", e => { e.preventDefault(); target = null; s = Math.min(1, Math.max(0, s - (e.deltaX || e.deltaY) / TAPE * 0.6)); emit(); }, { passive: false });
  addEventListener("keydown", e => {
    if (e.target.matches?.("input,textarea")) return;
    if (e.key === "ArrowLeft") { target = Math.min(1, (target ?? s) + 0.02); run(); }
    if (e.key === "ArrowRight") { target = Math.max(0, (target ?? s) - 0.02); run(); }
  });

  return {
    resize,
    get value() { return s; },
    get years() { return yaAt(s); },
    /** Glide to a slider position. */
    go(v, instant) { v = Math.min(1, Math.max(0, v)); if (instant) { s = v; target = null; emit(); } else { target = v; vel = 0; run(); } },
    setDots(list) { dots = list; draw(); },
    setInk(rgbArr, acc) { ink = rgbArr.map(Math.round); accent = acc; draw(); },
    rebuild() { ticks = marks(); draw(); },
    onGrab(fn) { onGrab = fn; },
  };
}
