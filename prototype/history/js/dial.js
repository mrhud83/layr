// The time dial: a strip coloured by the eras it passes through, sliding under a fixed index. The past is to the left.
import { NOW, sAt, yaAt, deepest, fmtTime, eraAt, blend, rgb } from "./time.js";

const TAPE = 2300; // pixels for the whole of time
const FONT = 'Archivo, -apple-system, "Helvetica Neue", system-ui, sans-serif';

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
  let W = 0, H = 0, dpr = 1, s = 0, target = null, vel = 0, raf = 0, ticks = marks(), dots = [], ink = [29, 29, 31], accent = "#e2472b", onGrab = null;
  let stops = [], lastStop = -1, pulse = 0;
  // the ribbon's colour at each point in time, sampled once
  const N = 200, sample = () => Array.from({ length: N + 1 }, (_, i) => { const e = eraAt(i / N); return { c: blend(e.land, e.accent, 0.26), ink: e.dark > 0.5 ? [255, 255, 255] : [20, 20, 22], acc: e.accent }; });
  let band = sample();
  const at = v => band[Math.round(Math.min(1, Math.max(0, v)) * N)];
  const lift = dx => Math.exp(-(dx * dx) / 1500); // things swell as they pass under the lens

  function resize() {
    const r = canvas.getBoundingClientRect(); dpr = Math.min(window.devicePixelRatio || 1, 3);
    W = r.width; H = r.height; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); draw();
  }
  const xOf = v => W / 2 - (v - s) * TAPE;
  const vOf = x => s - (x - W / 2) / TAPE;
  function rebuild() { band = sample(); ticks = marks(); stops = [0, ...ticks.filter(t => t.label).map(t => sAt(t.ya))].sort((a, b) => a - b); }
  rebuild();

  function draw() {
    if (!W) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    const c = a => `rgba(${ink[0]},${ink[1]},${ink[2]},${a})`;
    const top = 25, x0 = Math.max(0, xOf(1)), x1 = Math.min(W, xOf(0));

    // past either end of the record the strip is hatched, the way a map sheet marks ground it has no data for
    ctx.strokeStyle = c(0.16); ctx.lineWidth = 1;
    for (const [a, b] of [[0, x0], [x1, W]]) {
      if (b - a < 1) continue;
      ctx.save(); ctx.beginPath(); ctx.rect(a, top, b - a, H - top); ctx.clip(); ctx.beginPath();
      for (let x = a - H; x < b + H; x += 7) { ctx.moveTo(x, H); ctx.lineTo(x + (H - top), top); }
      ctx.stroke(); ctx.restore();
    }

    // the strip: a section through time, each stretch in the colour of its era, running off both edges of the screen
    const g = ctx.createLinearGradient(0, 0, W, 0);
    for (let i = 0; i <= 12; i++) g.addColorStop(i / 12, rgb(at(vOf(i / 12 * W)).c));
    ctx.fillStyle = g; ctx.fillRect(x0, top, x1 - x0, H - top);
    ctx.fillStyle = c(0.5); ctx.fillRect(x0, top, x1 - x0, 1);

    // ticks hang from the top of the strip and lengthen as they reach the index
    for (const t of ticks) {
      const v = sAt(t.ya), x = xOf(v);
      if (x < -30 || x > W + 30) continue;
      const k = lift(x - W / 2), b = at(v), h = (t.major ? 10 : 5) + k * (t.major ? 9 : 6);
      ctx.fillStyle = `rgba(${b.ink[0]},${b.ink[1]},${b.ink[2]},${(t.major ? 0.6 : 0.3) + k * 0.3})`;
      ctx.fillRect(x - (t.major ? 0.75 : 0.5), top, t.major ? 1.5 : 1, h);
    }

    // where the dated records are: small plates riding the strip
    for (const d of dots) {
      const x = xOf(d); if (x < -6 || x > W + 6) continue;
      const k = lift(x - W / 2), r = 1.9 + k * 1.9, b = at(d), y = top + 19 + k * 2;
      ctx.fillStyle = `rgba(${b.ink[0]},${b.ink[1]},${b.ink[2]},${0.55 + k * 0.45})`;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }

    // labels above the strip; the one nearest the index stands out
    ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
    let lastLabel = -1e9;
    const label = (text, x, strong) => {
      if (Math.abs(x - lastLabel) < 48 || x < -40 || x > W + 40) return;
      const k = lift(x - W / 2);
      ctx.font = `${strong || k > 0.5 ? 700 : 600} ${10.5 + k * 1}px ${FONT}`; ctx.fillStyle = c(0.5 + k * 0.5);
      ctx.fillText(text, x, top - 6); lastLabel = x;
    };
    label("Today", xOf(0), true);
    for (const t of ticks) if (t.label) label(t.label, xOf(sAt(t.ya)));

    // the index: a fixed hairline the strip slides under, with a marker in the era's colour
    const here = at(s), cx = W / 2, pw = 5 + pulse * 3;
    ctx.fillStyle = `rgb(${here.ink[0]},${here.ink[1]},${here.ink[2]})`; ctx.fillRect(cx - 1, top, 2, H - top);
    ctx.fillStyle = accent; ctx.beginPath(); ctx.moveTo(cx - pw, 0); ctx.lineTo(cx + pw, 0); ctx.lineTo(cx, 6 + pulse * 3); ctx.closePath(); ctx.fill();
  }

  // a small kick of the index (and of the phone, where it can) whenever a labelled stop passes under it
  function feel() {
    let i = 0; while (i < stops.length && stops[i] <= s + 1e-6) i++;
    if (lastStop >= 0 && i !== lastStop) { pulse = 1; try { navigator.vibrate?.(3); } catch { /* not allowed */ } }
    lastStop = i;
  }
  function emit() { feel(); draw(); onChange(s); }
  const nearestStop = () => { let best = null; for (const v of stops) if (best == null || Math.abs(v - s) < Math.abs(best - s)) best = v; return best != null && Math.abs(best - s) * TAPE < 9 ? best : null; };
  function step() {
    raf = 0;
    let again = false;
    if (pulse > 0.01) { pulse *= 0.82; again = true; } else pulse = 0;
    if (target != null) {
      const d = target - s; s += d * 0.14;
      if (Math.abs(d) < 0.0005) { s = target; target = null; }
      emit(); again = true;
    } else if (Math.abs(vel) > 0.00004) {
      const next = s + vel;
      if (next < 0 || next > 1) { s = Math.min(1, Math.max(0, next)); vel = 0; pulse = 1; } else { s = next; vel *= 0.945; }
      if (Math.abs(vel) <= 0.00004) { const n = nearestStop(); if (n != null && !drag) target = n; } // settle onto a stop if one is close
      emit(); again = true;
    } else if (again) draw();
    if (again) raf = requestAnimationFrame(step);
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
    s = Math.min(1, Math.max(0, drag.s + dx / TAPE)); emit(); run();
  });
  const end = e => {
    const d = drag; drag = null;
    if (!d) return;
    if (!d.moved) { const r = canvas.getBoundingClientRect(); target = Math.min(1, Math.max(0, s - (e.clientX - r.left - W / 2) / TAPE)); run(); return; }
    if (performance.now() - d.lt < 80 && Math.abs(d.v) > 0.0004) { vel = d.v; run(); }
    else { const n = nearestStop(); if (n != null) { target = n; run(); } }
  };
  canvas.addEventListener("pointerup", end); canvas.addEventListener("pointercancel", () => { drag = null; });
  canvas.addEventListener("wheel", e => { e.preventDefault(); target = null; s = Math.min(1, Math.max(0, s - (e.deltaX || e.deltaY) / TAPE * 0.6)); emit(); run(); }, { passive: false });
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
    rebuild() { rebuild(); draw(); },
    onGrab(fn) { onGrab = fn; },
  };
}
