// Ground view: an illustrated 360° panorama you aim with the phone, like a star chart for the ground.
// Bearings are true compass bearings; the skyline is cut from real elevation data; the sun sits where it is now.
import { rgb, presence } from "./time.js";
import { paint } from "./icons.js";
import { fmtDist, compass, bearing as bearingTo, distance, RADIUS_M } from "./sources.js";

const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
const wrap = d => ((d + 540) % 360) - 180;
const hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const noise = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return hash(i) * (1 - u) + hash(i + 1) * u; };
const L0 = Math.log(15), L1 = Math.log(RADIUS_M);
const depthOf = d => Math.min(1, Math.max(0, (Math.log(Math.max(d, 15)) - L0) / (L1 - L0)));
const depression = d => -52 + 50.2 * Math.pow(depthOf(d), 0.85); // degrees below level
const RINGS = [[0.1, "0.1 mi"], [0.25, "¼ mi"], [0.5, "½ mi"], [1, "1 mi"], [2, "2 mi"], [5, "5 mi"]];
const FONT = 'Archivo, -apple-system, "Helvetica Neue", system-ui, sans-serif';

export function createGround(canvas, { onSelect, onHeading }) {
  const ctx = canvas.getContext("2d");
  let W = 0, H = 0, dpr = 1, ppd = 6;
  let az = 0, pitch = -6, tAz = null;
  let finds = [], era = null, s = 0, sky = null, sun = null, selected = null, routePts = null, loc = null;
  let active = false, dirty = true, raf = 0, hits = [];
  let motion = false, sensorAz = null, sensorPitch = null, insetBottom = 220, insetTop = 90;
  const stars = Array.from({ length: 150 }, (_, i) => ({ az: hash(i) * 360, alt: 3 + hash(i + 500) * 70, m: 0.4 + hash(i + 900) * 0.9 }));

  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 3);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ppd = W / (W > H ? 95 : 62);
    dirty = true;
  }
  const X = b => W / 2 + wrap(b - az) * ppd;
  let hyF = null, depK = 1;
  let lowK = 1, trees = 0; // how much of today's skyline and how much tree cover the scene keeps
  const TREES = { forest: 1, swamp: 0.85, river: 0.3, tundra: 0.04, coast: 0.05 };
  const MOTIF = { sea: "wave", lake: "wave", coast: "wave", ice: "crack", desert: "dune", tundra: "tuft", swamp: "reed", river: "tuft", volcanic: "crack" };
  const hyTarget = () => insetTop + Math.max(120, H - insetTop - insetBottom) * 0.36;
  const horizonY = () => (hyF ?? hyTarget()) + pitch * ppd;
  const Y = alt => horizonY() - alt * ppd;
  const YG = d => Y(depression(d) * depK); // a point on the ground d metres away

  const sample = (arr, b) => { const x = ((b % 360) + 360) % 360, i = Math.floor(x), f = x - i; return arr[i] * (1 - f) + arr[(i + 1) % 360] * f; };
  function bandAlt(band, b) {
    const real = (sky ? Math.min(24, Math.max(0, sample(sky[band], b)) * 2.2) : 0) * lowK;
    if (band === "far") return (3.4 + noise(b / 14) * 2.2 + noise(b / 4 + 11) * 0.6) * (0.12 + 0.88 * lowK) + real;
    if (band === "mid") return (1.9 + noise(b / 7 + 40) * 1.1) * (0.1 + 0.9 * lowK) + real * 0.9 + trees * (noise(b * 1.1) * 0.9 + noise(b * 3.3) * 0.4);
    return (0.35 + noise(b / 5 + 90) * 0.5) * (0.15 + 0.85 * lowK) + real * 0.8 + trees * (1.1 + noise(b * 0.7 + 7) * 2.4 + noise(b * 2.3) * 1.1 + noise(b * 6.5) * 0.45);
  }
  // What covered the ground in prehistory: waves, dunes, ice cracks, reeds. Drawn in rows that recede to the horizon and pan with the compass.
  function motifs(sc, hy) {
    const kind = MOTIF[sc.key]; if (!kind) return;
    const light = kind === "wave" || kind === "dune" ? "255,255,255" : kind === "crack" ? (sc.key === "ice" ? "60,130,180" : "255,140,60") : "30,45,25";
    ctx.lineCap = ctx.lineJoin = "round";
    for (let i = 0; i < 15; i++) {
      const d = 22 * Math.pow(RADIUS_M / 22, i / 14), y = YG(d); if (y < hy + 1 || y > H + 20) continue;
      const t = depthOf(d), size = 3 + 22 * (1 - t) * (1 - t), step = 6 + 9 * (1 - t), b0 = Math.floor((az - W / 2 / ppd) / step) - 1, b1 = Math.ceil((az + W / 2 / ppd) / step) + 1;
      ctx.strokeStyle = `rgba(${light},${(sc.k * (0.16 + 0.34 * (1 - t))).toFixed(3)})`; ctx.lineWidth = 0.8 + 1.6 * (1 - t);
      for (let j = b0; j <= b1; j++) {
        const n = ((j * 31 + i * 17) % 997 + 997) % 997, x = X((j + hash(n) * 0.8) * step), yy = y + (hash(n + 5) - 0.5) * size * 0.5;
        ctx.beginPath();
        if (kind === "wave") { ctx.moveTo(x - size, yy); ctx.quadraticCurveTo(x - size / 2, yy - size * 0.28, x, yy); ctx.quadraticCurveTo(x + size / 2, yy + size * 0.28, x + size, yy); }
        else if (kind === "dune") { ctx.moveTo(x - size * 1.3, yy); ctx.quadraticCurveTo(x, yy - size * 0.7, x + size * 1.3, yy); }
        else if (kind === "crack") { ctx.moveTo(x - size, yy); ctx.lineTo(x - size * 0.3, yy - size * 0.18); ctx.lineTo(x + size * 0.2, yy + size * 0.1); ctx.lineTo(x + size, yy - size * 0.1); }
        else { const h = size * (kind === "reed" ? 0.85 : 0.3); ctx.lineWidth = 0.7 + 0.8 * (1 - t); for (const a of [-0.7, -0.3, 0.05, 0.4, 0.75]) { ctx.moveTo(x + a * h * 0.3, yy); ctx.quadraticCurveTo(x + a * h * 0.4, yy - h * 0.6, x + a * h, yy - h * (1 - Math.abs(a) * 0.35)); } }
        ctx.stroke();
      }
    }
  }
  function band(name, color, hazeTo) {
    const y0 = Y(0) + 2;
    ctx.beginPath(); ctx.moveTo(-4, y0);
    let top = y0;
    for (let x = -4; x <= W + 4; x += 2) { const y = Y(bandAlt(name, az + (x - W / 2) / ppd)); if (y < top) top = y; ctx.lineTo(x, y); }
    ctx.lineTo(W + 4, y0); ctx.closePath();
    const g = ctx.createLinearGradient(0, top, 0, y0);
    g.addColorStop(0, rgb(color)); g.addColorStop(1, rgb(hazeTo));
    ctx.fillStyle = g; ctx.fill();
  }
  const blend = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

  function buildings() {
    if (era.built < 0.02) return;
    const slot = 2.7, b0 = Math.floor((az - W / 2 / ppd) / slot) - 1, b1 = Math.ceil((az + W / 2 / ppd) / slot) + 1;
    const modern = Math.min(1, Math.max(0, (era.built - 0.3) / 0.5)); // flat roofs and height arrive late
    ctx.fillStyle = rgb(blend(era.near, era.label, 0.25));
    for (let i = b0; i <= b1; i++) {
      const n = ((i % 267) + 267) % 267;
      if (hash(n * 3.1) > era.built * 0.62) continue;
      const b = i * slot + hash(n + 50) * 1.1, wd = (1 + hash(n + 90) * 1.3) * ppd;
      const ht = (1.2 + hash(n + 130) * (1.3 + modern * 4.2)) * ppd;
      const base = Y(Math.max(0, sky ? Math.min(24, Math.max(0, sample(sky.near, b)) * 2.2) * 0.8 : 0)) + 2, x = X(b);
      ctx.beginPath();
      if (modern > 0.5 && hash(n + 170) > 0.35) ctx.rect(x - wd / 2, base - ht, wd, ht);
      else { ctx.moveTo(x - wd / 2, base); ctx.lineTo(x - wd / 2, base - ht * 0.6); ctx.lineTo(x, base - ht); ctx.lineTo(x + wd / 2, base - ht * 0.6); ctx.lineTo(x + wd / 2, base); }
      ctx.fill();
      if (modern < 0.6 && hash(n + 210) > 0.86) { ctx.beginPath(); ctx.moveTo(x - 2.5, base - ht * 0.9); ctx.lineTo(x, base - ht * 2.2); ctx.lineTo(x + 2.5, base - ht * 0.9); ctx.fill(); } // a steeple now and then
    }
  }

  function draw() {
    dirty = false;
    if (!era || !W) return;
    depK = Math.min(1.15, Math.max(0.4, (H - insetBottom - 26 - (hyF ?? hyTarget())) / ppd / 52));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const sc = era.scene && era.scene.k > 0 ? era.scene : null; // the prehistoric setting, when the dial is that far back
    lowK = sc ? 1 - sc.k * sc.flat : 1;
    trees = sc ? era.trees + ((TREES[sc.key] || 0) - era.trees) * sc.k : era.trees;
    const C = sc ? { far: blend(era.far, blend(sc.ground, era.skyLow, 0.55), sc.k), mid: blend(era.mid, blend(sc.ground, era.label, 0.25), sc.k * 0.8), near: blend(era.near, blend(sc.ground, era.label, 0.45), sc.k * 0.8), ground: blend(era.ground, sc.ground, sc.k) } : era;
    const hy = Y(0), ink = era.label, dark = era.dark;

    // sky
    let g = ctx.createLinearGradient(0, Math.min(0, hy - 70 * ppd), 0, hy);
    g.addColorStop(0, rgb(era.skyTop)); g.addColorStop(1, rgb(era.skyLow));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, hy) + 2);
    if (dark > 0.05) {
      ctx.fillStyle = "#fff";
      for (const st of stars) { const x = X(st.az); if (x < -4 || x > W + 4) continue; ctx.globalAlpha = dark * st.m * 0.7; ctx.beginPath(); ctx.arc(x, Y(st.alt), st.m * 0.9, 0, 7); ctx.fill(); }
      ctx.globalAlpha = 1;
    }
    if (sun && sun.alt > -4) {
      const x = X(sun.az), y = Y(Math.max(sun.alt, 1.5)), r = 2.4 * ppd;
      if (x > -r * 6 && x < W + r * 6) {
        g = ctx.createRadialGradient(x, y, 0, x, y, r * 5);
        const c = blend([255, 244, 214], era.skyLow, 0.2);
        g.addColorStop(0, rgb(c, 0.9)); g.addColorStop(0.18, rgb(c, 0.55)); g.addColorStop(1, rgb(c, 0));
        ctx.fillStyle = g; ctx.fillRect(x - r * 5, y - r * 5, r * 10, r * 10);
        ctx.fillStyle = rgb([255, 250, 235], 0.95); ctx.beginPath(); ctx.arc(x, y, r * 0.55, 0, 7); ctx.fill();
      }
    }

    band("far", C.far, blend(C.far, era.skyLow, 0.45));
    band("mid", C.mid, blend(C.mid, C.far, 0.5));

    // ground
    g = ctx.createLinearGradient(0, hy, 0, hy + 56 * ppd);
    g.addColorStop(0, rgb(blend(C.ground, era.skyLow, 0.35))); g.addColorStop(0.25, rgb(C.ground)); g.addColorStop(1, rgb(blend(C.ground, C.near, sc ? 0.3 : 0.55)));
    ctx.fillStyle = g; ctx.fillRect(0, hy, W, H - hy + 2);
    if (sc) {
      motifs(sc, hy);
      if (sc.key === "ice") { // the ice front along the horizon
        const gi = ctx.createLinearGradient(0, hy - 3.2 * ppd, 0, hy + 2); gi.addColorStop(0, `rgba(255,255,255,${0.95 * sc.k})`); gi.addColorStop(1, `rgba(190,220,236,${0.9 * sc.k})`);
        ctx.fillStyle = gi; ctx.beginPath(); ctx.moveTo(-4, hy + 2);
        for (let x = -4; x <= W + 4; x += 3) { const b = az + (x - W / 2) / ppd; ctx.lineTo(x, hy - (1.6 + noise(b / 9) * 1.3 + noise(b * 1.7) * 0.35) * ppd); }
        ctx.lineTo(W + 4, hy + 2); ctx.fill();
      }
      if (sc.key === "unknown") { ctx.font = `500 12px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "top"; ctx.fillStyle = rgb(ink, 0.6 * sc.k); ctx.fillText("No record of the land at this time", W / 2, hy + 26); }
    }

    band("near", C.near, blend(C.near, C.mid, 0.35));
    buildings();

    // distance rings and bearing lines on the ground
    ctx.lineWidth = 1; ctx.font = `500 10px ${FONT}`; ctx.textBaseline = "bottom";
    for (const [mi, label] of RINGS) {
      const y = YG(mi * 1609.344);
      if (y < hy || y > H) continue;
      ctx.strokeStyle = rgb(ink, 0.13); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      ctx.fillStyle = rgb(ink, 0.45); ctx.textAlign = "left"; ctx.fillText(label, 14, y - 3);
    }
    const first = Math.ceil((az - W / 2 / ppd) / 15) * 15;
    ctx.textAlign = "center";
    for (let b = first; b <= az + W / 2 / ppd; b += 15) {
      const x = X(b), bb = ((b % 360) + 360) % 360, card = bb % 45 === 0;
      const gl = ctx.createLinearGradient(0, hy, 0, hy + 50 * ppd);
      gl.addColorStop(0, rgb(ink, card ? 0.22 : 0.1)); gl.addColorStop(1, rgb(ink, 0));
      ctx.strokeStyle = gl; ctx.beginPath(); ctx.moveTo(x, hy + 2); ctx.lineTo(x, H); ctx.stroke();
      if (card) { ctx.font = `700 11px ${FONT}`; ctx.fillStyle = rgb(ink, 0.75); ctx.textBaseline = "top"; ctx.fillText(compass(bb), x, hy + 7); }
    }

    // route on the ground
    if (routePts && loc) {
      ctx.strokeStyle = rgb(era.accent, 0.85); ctx.lineWidth = 3; ctx.lineJoin = ctx.lineCap = "round"; ctx.beginPath();
      let pen = false, px = 0;
      for (const p of routePts) {
        if (p.d < 25) continue; // too close for a steady bearing
        const x = X(p.b), y = YG(p.d);
        if (!pen) ctx.moveTo(x, YG(15)); // the path leaves from your feet
        if (!pen || Math.abs(x - px) < W * 0.6) ctx.lineTo(x, y); else ctx.moveTo(x, y);
        pen = true; px = x;
      }
      ctx.stroke();
    }

    // finds: far to near, so near ones sit on top
    hits = [];
    const vis = [];
    for (const f of finds) {
      const p = presence(f, s); if (p < 0.02) continue;
      const sel = selected && selected.id === f.id;
      const d = f.underfoot ? 15 : f.dist, t = depthOf(d);
      const x = f.underfoot ? W / 2 : X(f.bearing), y = YG(d);
      vis.push({ f, p, sel, t, x, y, k: 1 - 0.62 * t });
    }
    vis.sort((a, b) => b.t - a.t);
    const boxes = [], labelled = new Set();
    const order = [...vis].filter(v => v.x > -40 && v.x < W + 40 && v.y < H - insetBottom + 30).sort((a, b) => (b.sel - a.sel) || ((b.f.curated ? 1 : 0) - (a.f.curated ? 1 : 0)) || (a.t - b.t));
    ctx.font = `600 12px ${FONT}`;
    for (const v of order) {
      if (labelled.size >= 7 && !v.sel) break;
      const stem = 26 + 58 * v.k, tw = Math.min(170, ctx.measureText(v.f.title).width) + 18;
      const box = { x: v.x - tw / 2, y: v.y - stem - 54, w: tw, h: 36 };
      if (box.y < insetTop || (!v.sel && boxes.some(o => box.x < o.x + o.w + 6 && box.x + box.w + 6 > o.x && box.y < o.y + o.h + 4 && box.y + box.h + 4 > o.y))) continue;
      boxes.push(box); labelled.add(v.f.id); v.box = box;
    }
    for (const v of vis) {
      if (v.x < -60 || v.x > W + 60) continue;
      const a = v.p * (1 - 0.3 * v.t), stem = v.box ? 26 + 58 * v.k : 12 + 24 * v.k, top = v.y - stem, r = (v.box ? 12.5 : 8.5) * (0.55 + 0.45 * v.k) + (v.sel ? 2.5 : 0);
      // footprint on the ground. Ink for everything; colour only for the one you chose.
      const tone = v.sel ? era.accent : ink;
      ctx.strokeStyle = rgb(tone, a * (v.sel ? 0.8 : 0.45)); ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(v.x, v.y, 11 * v.k + 3, (11 * v.k + 3) * 0.32, 0, 0, 7); ctx.stroke();
      ctx.fillStyle = rgb(tone, a * 0.14); ctx.fill();
      // stem, then the plate with the symbol of the place
      const gs = ctx.createLinearGradient(0, v.y, 0, top);
      gs.addColorStop(0, rgb(tone, a * 0.12)); gs.addColorStop(1, rgb(tone, a * (v.sel ? 0.95 : 0.7)));
      ctx.strokeStyle = gs; ctx.lineWidth = v.sel ? 2.2 : 1.3; ctx.beginPath(); ctx.moveTo(v.x, v.y); ctx.lineTo(v.x, top + r); ctx.stroke();
      ctx.globalAlpha = Math.min(1, a * 1.15);
      const plate = rr => { ctx.beginPath(); ctx.roundRect(v.x - rr, top - rr, rr * 2, rr * 2, rr * (0.2 + 0.4 * era.round)); };
      if (v.sel) { ctx.fillStyle = rgb(era.ui); plate(r + 3.4); ctx.fill(); ctx.fillStyle = rgb(era.accent); plate(r + 1.6); ctx.fill(); }
      else { ctx.fillStyle = rgb(era.pin.line); plate(r + 1.5); ctx.fill(); ctx.fillStyle = rgb(era.pin.fill); plate(r); ctx.fill(); }
      if (r > 5.5) paint(ctx, v.f.icon, v.x, top, r * 1.25, rgb(v.sel ? era.pin.on : era.pin.glyph));
      ctx.globalAlpha = 1;
      hits.push({ f: v.f, x: v.x, y: top, y2: v.y, box: v.box, p: v.p });
      if (v.box) {
        // the name is lettered on the scene with a halo, as on the map
        const b = v.box, cx = b.x + b.w / 2;
        ctx.globalAlpha = Math.min(1, v.p * 1.2);
        ctx.textAlign = "center"; ctx.textBaseline = "top"; ctx.lineJoin = "round";
        ctx.font = `${v.sel ? 750 : 650} 12.5px ${FONT}`;
        let title = v.f.title; while (ctx.measureText(title).width > b.w - 12 && title.length > 4) title = title.slice(0, -2); if (title !== v.f.title) title = title.trimEnd() + "…";
        ctx.strokeStyle = rgb(era.ui, 0.92); ctx.lineWidth = 3.6; ctx.strokeText(title, cx, b.y + 6);
        ctx.fillStyle = rgb(era.text); ctx.fillText(title, cx, b.y + 6);
        ctx.font = `600 10.5px ${FONT}`;
        const sub = v.f.underfoot ? "under your feet" : fmtDist(v.f.dist);
        ctx.lineWidth = 3; ctx.strokeText(sub, cx, b.y + 21);
        ctx.fillStyle = rgb(v.sel ? era.accent : era.text, v.sel ? 1 : 0.72); ctx.fillText(sub, cx, b.y + 21);
        ctx.globalAlpha = 1;
      }
    }

    // if the selected find is off to one side, point toward it
    const tgt = selected && !selected.underfoot && presence(selected, s) > 0.3 ? selected : null;
    if (tgt) {
      const off = wrap(tgt.bearing - az), half = W / 2 / ppd;
      if (Math.abs(off) > half - 2) {
        const left = off < 0, x = left ? 22 : W - 22, y = hy + 40;
        ctx.fillStyle = rgb(era.accent, 0.95); ctx.beginPath(); ctx.roundRect(x - 15, y - 15, 30, 30, 2 + 5 * era.round); ctx.fill();
        ctx.strokeStyle = rgb(era.pin.on); ctx.lineWidth = 2.4; ctx.lineCap = ctx.lineJoin = "round"; ctx.beginPath();
        const dx = left ? -1 : 1; ctx.moveTo(x - 3 * dx, y - 6); ctx.lineTo(x + 3 * dx, y); ctx.lineTo(x - 3 * dx, y + 6); ctx.stroke();
      }
    }
    onHeading?.(((az % 360) + 360) % 360);
  }

  function tick() {
    raf = 0;
    if (!active) return;
    const ht = hyTarget();
    if (hyF == null) hyF = ht; else if (Math.abs(ht - hyF) > 0.5) { hyF += (ht - hyF) * 0.16; dirty = true; }
    if (motion && sensorAz != null) {
      const d = wrap(sensorAz - az);
      if (Math.abs(d) > 0.02) { az += d * 0.22; dirty = true; }
      if (sensorPitch != null) { const dp = sensorPitch - pitch; if (Math.abs(dp) > 0.02) { pitch += dp * 0.22; dirty = true; } }
    } else if (tAz != null) {
      const d = wrap(tAz - az); az += d * 0.14; dirty = true; if (Math.abs(d) < 0.1) tAz = null;
    }
    if (dirty) draw();
    raf = requestAnimationFrame(tick);
  }
  const kick = () => { dirty = true; if (active && !raf) raf = requestAnimationFrame(tick); };

  // ----- aiming with the phone -----
  const screenAngle = () => (screen.orientation?.angle ?? window.orientation ?? 0);
  function onOri(e) {
    if (e.beta == null) return;
    const b = rad(e.beta), gm = rad(e.gamma || 0);
    const up = -Math.cos(gm) * Math.cos(b); // how far the back of the phone points above level
    sensorPitch = Math.max(-40, Math.min(32, deg(Math.asin(Math.max(-1, Math.min(1, up))))));
    if (e.webkitCompassHeading != null) sensorAz = e.webkitCompassHeading + screenAngle();
    else if (e.absolute && e.alpha != null) {
      const a = rad(e.alpha);
      const east = -Math.sin(gm) * Math.cos(a) - Math.cos(gm) * Math.sin(b) * Math.sin(a), north = -Math.sin(gm) * Math.sin(a) + Math.cos(gm) * Math.sin(b) * Math.cos(a);
      if (Math.hypot(east, north) > 0.2) sensorAz = deg(Math.atan2(east, north));
    }
  }
  async function startMotion() {
    try {
      if (typeof DeviceOrientationEvent === "undefined") return false;
      if (typeof DeviceOrientationEvent.requestPermission === "function") { if (await DeviceOrientationEvent.requestPermission() !== "granted") return false; }
      addEventListener("deviceorientationabsolute", onOri, true); addEventListener("deviceorientation", onOri, true);
      motion = true; kick();
      return true;
    } catch { return false; }
  }
  function stopMotion() { motion = false; removeEventListener("deviceorientationabsolute", onOri, true); removeEventListener("deviceorientation", onOri, true); }

  // ----- drag to look, tap to select -----
  let drag = null;
  canvas.addEventListener("pointerdown", e => { canvas.setPointerCapture(e.pointerId); drag = { x: e.clientX, y: e.clientY, az, pitch, moved: false }; });
  canvas.addEventListener("pointermove", e => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 7) return;
    drag.moved = true;
    if (motion) return; // the phone is steering
    tAz = null; az = drag.az - dx / ppd; pitch = Math.max(-40, Math.min(32, drag.pitch + dy / ppd)); kick();
  });
  canvas.addEventListener("pointerup", e => {
    const d = drag; drag = null;
    if (!d || d.moved) return;
    const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    let best = null, bd = 40;
    for (const h of hits) {
      if (h.p < 0.35) continue;
      let dist = Math.min(Math.hypot(h.x - x, h.y - y), Math.abs(h.x - x) < 14 && y > h.y && y < h.y2 ? Math.abs(h.x - x) : 1e9);
      if (h.box && x > h.box.x && x < h.box.x + h.box.w && y > h.box.y && y < h.box.y + h.box.h) dist = 0;
      if (dist < bd) { bd = dist; best = h.f; }
    }
    onSelect(best);
  });
  canvas.addEventListener("pointercancel", () => { drag = null; });

  return {
    setActive(on) { active = on; if (on) { resize(); kick(); } else if (raf) { cancelAnimationFrame(raf); raf = 0; } },
    resize() { if (active) { resize(); kick(); } },
    setInsets(top, bottom) { insetTop = top; insetBottom = bottom; kick(); },
    applyEra(e) { era = e; s = e.s; kick(); },
    setFinds(list) { finds = list; kick(); },
    setSkyline(sk) { sky = sk; kick(); },
    setSun(sn) { sun = sn; kick(); },
    setLocation(l) { loc = l; },
    setSelected(f) { selected = f; kick(); },
    setRoute(coords) {
      routePts = coords && loc ? coords.map(c => { const p = { lon: c[0], lat: c[1] }; return { b: bearingTo(loc, p), d: distance(loc, p) }; }) : null; kick();
    },
    lookAt(b) { if (!motion) { tAz = b; kick(); } },
    startMotion, stopMotion, get motion() { return motion; },
    setHeading(b) { az = b; kick(); },
  };
}
