// Thumbnails. Every story gets an instant generated cover in its era's colours
// (layered land and sky); Claude's own illustration replaces it when ready.
// Images can't be loaded from other sites inside an artifact, so all art is SVG
// shown through <img src="data:...">, where scripts never run.

export const PALETTES = {
  recent: ["#0d1b2a", "#274c77", "#6096ba", "#a3cef1", "#e7ecef", "#ffd166"],
  "1800s": ["#3b2a1a", "#7a5230", "#b08150", "#d9b98a", "#efe2c6", "#c0392b"],
  early: ["#2c1e12", "#5e4026", "#8f6b43", "#c7a777", "#eadcb8", "#9b2335"],
  "first-peoples": ["#1f2a1c", "#3e5a35", "#7a8b4e", "#c19a5b", "#e8d6b0", "#b5532f"],
  "ice-age": ["#0b2545", "#13315c", "#8da9c4", "#cfe1f2", "#f4f9fd", "#eef4ed"],
  dinosaurs: ["#0f3d3e", "#1b5e4a", "#3f8f5a", "#a7c957", "#f2e8cf", "#e76f51"],
  "deep-time": ["#0b0c10", "#1f2833", "#3b3f6b", "#6b4c9a", "#c5c6c7", "#66fcf1"],
};

function hash(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

function rng(seed) {
  let a = seed || 1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function ridge(r, y, amp, n) {
  const pts = [];
  for (let i = 0; i <= n; i++) pts.push([(i / n) * 400, y + (r() - 0.5) * amp]);
  let d = `M0,300 L0,${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    d += ` Q${x0.toFixed(1)},${y0.toFixed(1)} ${((x0 + x1) / 2).toFixed(1)},${((y0 + y1) / 2).toFixed(1)}`;
  }
  return `${d} L400,${pts[pts.length - 1][1].toFixed(1)} L400,300 Z`;
}

export function coverSVG(key, era) {
  const p = PALETTES[era] || PALETTES.recent;
  const r = rng(hash(key + era));
  const sunX = 60 + r() * 280;
  const sunY = 50 + r() * 60;
  const layers = [
    [p[2], 150 + r() * 20, 70],
    [p[1], 190 + r() * 20, 60],
    [p[0], 235 + r() * 20, 40],
  ];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p[3]}"/><stop offset="1" stop-color="${p[4]}"/></linearGradient></defs>
<rect width="400" height="300" fill="url(#s)"/>
<circle cx="${sunX.toFixed(0)}" cy="${sunY.toFixed(0)}" r="${(18 + r() * 16).toFixed(0)}" fill="${p[5]}" opacity="0.9"/>
${layers.map(([c, y, a]) => `<path d="${ridge(r, y, a, 5 + Math.floor(r() * 4))}" fill="${c}"/>`).join("")}
</svg>`;
}

// Accept an SVG from Claude only if it looks like a plain drawing.
export function cleanSVG(svg) {
  if (typeof svg !== "string") return null;
  const s = svg.trim();
  if (!s.startsWith("<svg") || !s.endsWith("</svg>") || s.length > 14000) return null;
  if (/<script|<foreignObject|\son\w+=|javascript:|<image|<use|href=/i.test(s)) return null;
  return s.replace(/<svg\b(?![^>]*preserveAspectRatio)/, '<svg preserveAspectRatio="xMidYMid slice"');
}

export function svgSrc(svg) {
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
