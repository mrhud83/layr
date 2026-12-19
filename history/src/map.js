// The era map. Drawn on the page (map tiles can't load inside an artifact):
// the real geography Claude sketched for this place, styled for the chosen
// era, with exact spots as pins and areas as shaded circles.

import { ICONS, iconFor } from "./art.js";

const NS = "http://www.w3.org/2000/svg";
const ERA_NOTE = {
  recent: "Today",
  "1800s": "The 1800s",
  early: "1500–1800",
  "first-peoples": "Before the colonists",
  "ice-age": "The Ice Age",
  dinosaurs: "The age of dinosaurs",
  "deep-time": "Deep time",
};

function svgEl(tag, attrs = {}) {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) n.setAttribute(k, v);
  return n;
}

// Local flat projection in metres around a centre point.
function projector(c) {
  const kx = Math.cos((c.lat * Math.PI) / 180) * 111320;
  const ky = 110540;
  return (lat, lon) => [(lon - c.lon) * kx, -(lat - c.lat) * ky];
}

/**
 * drawMap(container, {here, stories, features, era, focus, onPick, compact})
 * Returns {setEra, select, destroy}.
 */
export function drawMap(container, opts) {
  const { here, stories = [], features = [], onPick, compact = false } = opts;
  let era = opts.era || "recent";
  const centre = here || stories.find((s) => s.lat != null) || { lat: 0, lon: 0 };
  const P = projector(centre);

  // Frame: you plus the stories (or just the focused story and you).
  const focus = opts.focus;
  const framePts = [P(centre.lat, centre.lon)];
  const pool = focus ? [focus] : stories;
  for (const s of pool) {
    if (s.lat == null) continue;
    const [x, y] = P(s.lat, s.lon);
    // Frame on where things are, not on the full size of huge regions.
    const r = Math.min(Math.max(s.radius_m || 0, 120), 1200);
    framePts.push([x - r, y - r], [x + r, y + r]);
  }
  let minX = Math.min(...framePts.map((p) => p[0])),
    maxX = Math.max(...framePts.map((p) => p[0])),
    minY = Math.min(...framePts.map((p) => p[1])),
    maxY = Math.max(...framePts.map((p) => p[1]));
  const pad = Math.max(maxX - minX, maxY - minY, 600) * 0.18;
  minX -= pad;
  maxX += pad;
  minY -= pad;
  maxY += pad;
  // Keep a pleasant aspect.
  const box = container.getBoundingClientRect();
  const aspect = (box.width || 360) / (box.height || 360);
  let w = maxX - minX,
    h = maxY - minY;
  if (w / h < aspect) {
    const nw = h * aspect;
    minX -= (nw - w) / 2;
    w = nw;
  } else {
    const nh = w / aspect;
    minY -= (nh - h) / 2;
    h = nh;
  }
  let vb = { x: minX, y: minY, w, h };

  const svg = svgEl("svg", { class: `map era-${era}${compact ? " compact" : ""}`, role: "img", "aria-label": "Map of stories around you" });
  const defs = svgEl("defs");
  defs.innerHTML = `
    <pattern id="hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(0)"><path d="M0 7 H14" class="hatch"/></pattern>
    <radialGradient id="vignette" cx="50%" cy="50%" r="75%"><stop offset="60%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity="0.18"/></radialGradient>`;
  svg.append(defs);
  const world = svgEl("g", { class: "world" });
  const land = svgEl("rect", { class: "land", x: -1e6, y: -1e6, width: 2e6, height: 2e6 });
  world.append(land);

  // Graticule for the old-map eras.
  const grid = svgEl("g", { class: "grid" });
  for (let i = -40; i <= 40; i++) {
    grid.append(svgEl("line", { x1: i * 500, y1: -20000, x2: i * 500, y2: 20000 }));
    grid.append(svgEl("line", { x1: -20000, y1: i * 500, x2: 20000, y2: i * 500 }));
  }
  world.append(grid);

  // Geography.
  const geo = svgEl("g", { class: "geo" });
  const labelG = svgEl("g", { class: "labels" });
  const labels = [];
  const order = { coast: 0, lake: 1, river: 2, park: 3, ridge: 4, rail: 5, road: 6 };
  [...features]
    .filter((f) => Array.isArray(f.points) && f.points.length > 1)
    .sort((a, b) => (order[a.kind] ?? 9) - (order[b.kind] ?? 9))
    .forEach((f) => {
      const pts = f.points.filter((p) => Array.isArray(p) && Number.isFinite(p[0]) && Number.isFinite(p[1])).map(([la, lo]) => P(la, lo));
      if (pts.length < 2) return;
      const d = "M" + pts.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" L") + (f.closed ? " Z" : "");
      const closedWater = f.closed && /coast|lake|river/.test(f.kind);
      geo.append(svgEl("path", { d, class: `f-${f.kind}${f.closed ? " closed" : ""}${closedWater ? " water" : ""}`, "vector-effect": "non-scaling-stroke" }));
      // Street and river names along the longest segment, as on a printed map.
      if (f.name && !compact && /road|river|rail/.test(f.kind)) {
        let best = 0, bi = 0;
        for (let i = 1; i < pts.length; i++) {
          const L = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
          if (L > best) (best = L), (bi = i);
        }
        const [a, b] = [pts[bi - 1], pts[bi]];
        let ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
        if (ang > 90) ang -= 180;
        if (ang < -90) ang += 180;
        const t = svgEl("text", { class: `lbl lbl-${f.kind}`, "text-anchor": "middle", "dominant-baseline": "central" });
        t.textContent = f.kind === "river" ? f.name : f.name.toUpperCase();
        labels.push({ t, x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, ang, len: best });
        labelG.append(t);
      }
    });
  world.append(geo);
  world.append(labelG);

  // Story marks.
  const marks = svgEl("g", { class: "marks" });
  const pins = [];
  stories.forEach((s, i) => {
    if (s.lat == null) return;
    const [x, y] = P(s.lat, s.lon);
    const g = svgEl("g", { class: `mark era-${s.era}${focus && focus.key === s.key ? " focus" : ""}`, tabindex: compact ? null : "0", role: compact ? null : "button", "aria-label": s.title });
    if (s.radius_m > 150) g.append(svgEl("circle", { class: "area", cx: x, cy: y, r: s.radius_m, "vector-effect": "non-scaling-stroke" }));
    const dot = svgEl("circle", { class: "pin", cx: x, cy: y, r: 10 });
    const num = svgEl("path", { class: "pin-i", d: ICONS[iconFor(s)] });
    g.append(dot, num);
    g.dataset.key = s.key;
    if (!compact && onPick) g.addEventListener("keydown", (e) => e.key === "Enter" && onPick(s));
    marks.append(g);
    pins.push({ s, g, dot, num, x, y });
  });
  world.append(marks);

  // You.
  const you = svgEl("g", { class: "you" });
  const [yx, yy] = P(centre.lat, centre.lon);
  const halo = svgEl("circle", { class: "you-halo", cx: yx, cy: yy, r: 16 });
  const yd = svgEl("circle", { class: "you-dot", cx: yx, cy: yy, r: 7 });
  you.append(halo, yd);
  if (here) world.append(you);
  svg.append(world);
  svg.append(svgEl("rect", { class: "vignette", x: 0, y: 0, width: "100%", height: "100%", fill: "url(#vignette)", "pointer-events": "none" }));

  // Compass and era label (screen space, outside the world group).
  const hud = document.createElement("div");
  hud.className = "map-hud";
  hud.innerHTML = `<svg class="compass" viewBox="-20 -20 40 40" aria-hidden="true"><path d="M0,-16 L5,0 L0,16 L-5,0 Z"/><path class="n" d="M0,-16 L5,0 L-5,0 Z"/></svg><span class="era-name"></span>`;
  const setLabel = () => (hud.querySelector(".era-name").textContent = ERA_NOTE[era] || "");
  setLabel();

  function apply() {
    svg.setAttribute("viewBox", `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
    // Keep pins the same size on screen whatever the zoom.
    const px = vb.w / (svg.clientWidth || box.width || 360);
    for (const p of pins) {
      const big = p.g.classList.contains("focus") || p.g.classList.contains("sel");
      const r = (opts.thumb ? 15 : big ? 24 : 19) * px;
      p.dot.setAttribute("r", r);
      p.dot.setAttribute("stroke-width", (big ? 3 : 2) * px);
      const k = (r * 1.15) / 24;
      p.num.setAttribute("transform", `translate(${p.x - 12 * k} ${p.y - 12 * k}) scale(${k})`);
    }
    for (const l of labels) {
      const fs = 10 * px;
      const fits = l.len > l.t.textContent.length * fs * 0.75;
      l.t.setAttribute("font-size", fs);
      l.t.setAttribute("transform", `translate(${l.x} ${l.y}) rotate(${l.ang})`);
      l.t.style.display = fits ? "" : "none";
    }
    halo.setAttribute("r", 18 * px);
    yd.setAttribute("r", 7 * px);
    yd.setAttribute("stroke-width", 3 * px);
    defs.querySelector("#hatch").setAttribute("width", 14 * px);
    defs.querySelector("#hatch").setAttribute("height", 14 * px);
  }

  // Pan and pinch.
  if (!compact) {
    const ptrs = new Map();
    let last = null;
    let moved = 0;
    const toWorld = (cx, cy) => {
      const r = svg.getBoundingClientRect();
      return [vb.x + ((cx - r.left) / r.width) * vb.w, vb.y + ((cy - r.top) / r.height) * vb.h];
    };
    const zoomAt = (cx, cy, f) => {
      const [wx, wy] = toWorld(cx, cy);
      const nw = Math.min(Math.max(vb.w * f, 150), 400000);
      const k = nw / vb.w;
      vb = { x: wx - (wx - vb.x) * k, y: wy - (wy - vb.y) * k, w: nw, h: vb.h * k };
      apply();
    };
    svg.addEventListener("pointerdown", (e) => {
      svg.setPointerCapture(e.pointerId);
      ptrs.set(e.pointerId, [e.clientX, e.clientY]);
      last = null;
      if (ptrs.size === 1) moved = 0;
    });
    svg.addEventListener("pointermove", (e) => {
      if (!ptrs.has(e.pointerId)) return;
      const prev = ptrs.get(e.pointerId);
      ptrs.set(e.pointerId, [e.clientX, e.clientY]);
      moved += Math.abs(e.clientX - prev[0]) + Math.abs(e.clientY - prev[1]);
      const r = svg.getBoundingClientRect();
      if (ptrs.size === 1) {
        vb.x -= ((e.clientX - prev[0]) / r.width) * vb.w;
        vb.y -= ((e.clientY - prev[1]) / r.height) * vb.h;
        apply();
      } else if (ptrs.size === 2) {
        const [a, b] = [...ptrs.values()];
        const dist = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (last) zoomAt((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, last / dist);
        last = dist;
      }
    });
    const up = (e) => {
      ptrs.delete(e.pointerId);
      last = null;
    };
    svg.addEventListener("pointerup", up);
    svg.addEventListener("pointercancel", up);
    svg.addEventListener("wheel", (e) => {
      e.preventDefault();
      zoomAt(e.clientX, e.clientY, Math.exp(e.deltaY * 0.0015));
    }, { passive: false });
    // A tap (not a drag) picks the pin under the finger. Pointer capture sends
    // the click to the svg itself, so look up what's underneath.
    svg.addEventListener("click", (e) => {
      if (moved > 8) return;
      const hit = document.elementFromPoint(e.clientX, e.clientY)?.closest?.(".mark");
      onPick?.(hit ? stories.find((s) => s.key === hit.dataset.key) || null : null);
    });
  }

  if (opts.thumb || compact) container.replaceChildren(svg);
  else container.replaceChildren(svg, hud);
  apply();
  const ro = new ResizeObserver(() => apply());
  ro.observe(svg);

  return {
    setEra(e) {
      era = e || "recent";
      svg.setAttribute("class", `map era-${era}${compact ? " compact" : ""}`);
      setLabel();
    },
    select(s) {
      for (const p of pins) p.g.classList.toggle("sel", !!s && p.s.key === s.key);
      apply();
    },
    destroy() {
      ro.disconnect();
    },
  };
}
