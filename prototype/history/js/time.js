// Time scale, era palettes and formatting.
// The slider position s runs from 0 (today) to 1 (the oldest thing we have data for).

export const NOW = new Date().getFullYear();

// [slider position, years ago]. Steps grow as you go back.
const STOPS = [
  [0, 0], [0.07, 25], [0.14, 50], [0.23, 100], [0.31, 150], [0.38, 200], [0.45, 300],
  [0.51, 400], [0.56, 500], [0.62, 1000], [0.68, 3000], [0.74, 12000], [0.79, 20000],
  [0.84, 1e6], [0.89, 2e7], [0.94, 1e8], [1, 5.4e8],
];

/** Stretch the last stop to the oldest dated thing found here (bedrock, fossils). */
export function setDeepest(ya) {
  const last = STOPS[STOPS.length - 1], prev = STOPS[STOPS.length - 2];
  last[1] = Math.max(prev[1] * 1.5, Math.min(ya, 4.5e9));
}
export const deepest = () => STOPS[STOPS.length - 1][1];

export function yaAt(s) {
  s = Math.min(1, Math.max(0, s));
  for (let i = 1; i < STOPS.length; i++) {
    const [s0, y0] = STOPS[i - 1], [s1, y1] = STOPS[i];
    if (s <= s1) {
      const k = (s - s0) / (s1 - s0);
      return y0 < 500 ? y0 + (y1 - y0) * k : y0 * Math.pow(y1 / y0, k);
    }
  }
  return deepest();
}

export function sAt(ya) {
  if (!(ya > 0)) return 0;
  if (ya >= deepest()) return 1;
  for (let i = 1; i < STOPS.length; i++) {
    const [s0, y0] = STOPS[i - 1], [s1, y1] = STOPS[i];
    if (ya <= y1) {
      const k = y0 < 500 ? (ya - y0) / (y1 - y0) : Math.log(ya / y0) / Math.log(y1 / y0);
      return s0 + (s1 - s0) * k;
    }
  }
  return 1;
}

const nf = new Intl.NumberFormat("en-US");
function sig(n, digits) {
  const p = Math.pow(10, Math.floor(Math.log10(n)) - digits + 1);
  return Math.round(n / p) * p;
}

/** "1874", "620 CE", "3,000 years ago", "66 million years ago" */
export function fmtTime(ya, short) {
  if (ya < 0.5) return "Today";
  if (ya < NOW - 0.5) {
    const step = ya < 320 ? 1 : ya < 700 ? 5 : 10;
    const y = Math.round((NOW - ya) / step) * step;
    return y < 1000 ? `${Math.max(1, y)} CE` : String(y);
  }
  if (ya < 1e4) return `${nf.format(sig(ya, 2))}${short ? " ya" : " years ago"}`;
  if (ya < 1e6) return `${nf.format(Math.round(sig(ya, 2) / 1000))}${short ? "k ya" : ",000 years ago"}`;
  if (ya < 1e9) { const m = sig(ya, 2) / 1e6; return `${nf.format(+m.toFixed(1))}${short ? "M ya" : " million years ago"}`; }
  return `${(ya / 1e9).toFixed(1)}${short ? "B ya" : " billion years ago"}`;
}

/** A find's date for a chip: "1777", "c. 12,000 years ago" */
export function fmtWhen(ya) {
  if (ya == null) return "";
  if (ya < NOW - 0.5) { const y = Math.round(NOW - ya); return y < 1000 ? `${Math.max(1, y)} CE` : String(y); }
  return fmtTime(ya);
}

// Neutral names for the span of time under the needle.
const AGES = [
  [30, "Recent"], [80, "Living memory"],
  [2.58e6, null], // centuries and Holocene/Pleistocene handled below
  [5.33e6, "Pliocene"], [2.3e7, "Miocene"], [3.39e7, "Oligocene"], [5.6e7, "Eocene"], [6.6e7, "Paleocene"],
  [1.45e8, "Cretaceous"], [2.01e8, "Jurassic"], [2.52e8, "Triassic"], [2.99e8, "Permian"], [3.59e8, "Carboniferous"],
  [4.19e8, "Devonian"], [4.44e8, "Silurian"], [4.85e8, "Ordovician"], [5.39e8, "Cambrian"], [2.5e9, "Proterozoic"], [Infinity, "Archean"],
];
const ORD = ["", "1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th", "11th", "12th", "13th", "14th", "15th", "16th", "17th", "18th", "19th", "20th", "21st"];
export function ageName(ya) {
  if (ya < 30) return "Recent";
  if (ya < 80) return "Living memory";
  if (ya < NOW - 1) return `${ORD[Math.floor((NOW - ya - 1) / 100) + 1]} century`;
  if (ya < 11700) return "Holocene · after the ice";
  if (ya < 115000) return "Last glacial period";
  if (ya < 2.58e6) return "Pleistocene · the ice ages";
  for (const [lim, name] of AGES) if (name && ya < lim && lim > 2.58e6) return name;
  return "Deep time";
}

// ---------- colour ----------
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mix = (a, b, k) => a + (b - a) * k;
export const rgb = (c, a) => a == null ? `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})` : `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${+a.toFixed(3)})`;

// Era palettes. `at` is years ago. Colours are [r,g,b]; plain numbers are 0..1 strengths.
// ghost = how strongly today's streets, buildings and names show through.
// ink = how far those streets have turned from modern road ribbons into thin drawn lines.
// ui/text = the colour of the controls and their lettering. round = how round the controls are.
// serif/wdth/wght = the lettering: 1 for the serif face, and the width and weight of the type.
// rule = how much engraved line work (panel rules, map frame, shoreline lines) is drawn. forest = tree cover over open land.
const K = (at, o) => {
  const out = { at };
  for (const k in o) out[k] = typeof o[k] === "string" ? hex(o[k]) : o[k];
  return out;
};
const KEYS = [
  // today: a crisp street map
  K(0,     { land: "#f4f3ef", water: "#9ccbf0", green: "#c9e8c2", road: "#ffffff", casing: "#d9d5cb", bldg: "#e5e0d7", label: "#3c4043", halo: "#ffffff", skyTop: "#4f9be6", skyLow: "#dcecf9", far: "#a7bfd6", mid: "#86a98f", near: "#557f62", ground: "#dde8d4", accent: "#ff4a1c", ui: "#ffffff", text: "#111113", glass: 0.74, round: 1,    rule: 0,    forest: 0,    ink: 0,   ghost: 1,    relief: 0.25, paper: 0,    trees: 0.25, built: 1,    serif: 0, wdth: 112, wght: 800, dark: 0 }),
  // mid-century road map: cream paper, pastel washes, aqua water
  K(76,    { land: "#f4ecd9", water: "#9ccfd8", green: "#cbdfb0", road: "#fffaf0", casing: "#dba88f", bldg: "#ebcdb9", label: "#4a4038", halo: "#fbf4e4", skyTop: "#6fb0d8", skyLow: "#f3ecd8", far: "#a9c0c4", mid: "#8fae8a", near: "#5c8262", ground: "#dfe2c2", accent: "#dc5a2a", ui: "#fbf4e4", text: "#2b2622", glass: 0.8,  round: 0.85, rule: 0.15, forest: 0,    ink: 0.3, ghost: 0.8,  relief: 0.3,  paper: 0.25, trees: 0.3,  built: 0.75, serif: 0, wdth: 96, wght: 750, dark: 0 }),
  // 1900: a survey sheet, black line work, blue water, vermilion overprint
  K(126,   { land: "#f3ead3", water: "#8fb9dc", green: "#d0e2ae", road: "#3a332c", casing: "#3a332c", bldg: "#4a4038", label: "#2f2a25", halo: "#f6ecd4", skyTop: "#9fc0d4", skyLow: "#f5ebd0", far: "#b4bfae", mid: "#8fa57c", near: "#5f7a52", ground: "#dfd9ac", accent: "#c8372d", ui: "#f6ecd4", text: "#2a241e", glass: 0.88, round: 0.45, rule: 0.7,  forest: 0.06, ink: 1,   ghost: 0.55, relief: 0.4,  paper: 0.55, trees: 0.4,  built: 0.45, serif: 0, wdth: 70, wght: 700, dark: 0 }),
  // 1850: a hand-coloured county atlas, sepia line and wine-red
  K(176,   { land: "#f1e0b9", water: "#a3c4c6", green: "#c5d090", road: "#5a4632", casing: "#5a4632", bldg: "#8f7a62", label: "#4a3826", halo: "#f3e3bf", skyTop: "#b3c2b4", skyLow: "#f4e4bc", far: "#b5b594", mid: "#8d9a66", near: "#5c6e44", ground: "#d9cd94", accent: "#9b2d3f", ui: "#f3e3bf", text: "#3a2a1b", glass: 0.9,  round: 0.35, rule: 0.9,  forest: 0.16, ink: 1,   ghost: 0.42, relief: 0.5,  paper: 0.8,  trees: 0.55, built: 0.25, serif: 1, wdth: 70, wght: 600, dark: 0 }),
  // 1776: an engraved chart on parchment, oxblood ink
  K(250,   { land: "#ebd9b0", water: "#b3c9b8", green: "#b8bf88", road: "#4a3520", casing: "#4a3520", bldg: "#6b5038", label: "#463320", halo: "#efdcb0", skyTop: "#bcbb9c", skyLow: "#f3e0b2", far: "#aca986", mid: "#84905a", near: "#52623a", ground: "#d0c184", accent: "#7d2a1e", ui: "#efdcb0", text: "#3b2a18", glass: 0.92, round: 0.3,  rule: 1,    forest: 0.3,  ink: 1,   ghost: 0.28, relief: 0.6,  paper: 0.9,  trees: 0.75, built: 0.1,  serif: 1, wdth: 70, wght: 520, dark: 0 }),
  // 1600: woodland and water, a watercolour of the country before the towns
  K(426,   { land: "#cfd29a", water: "#6aa5ac", green: "#86a862", road: "#4e4a2e", casing: "#4e4a2e", bldg: "#6a6044", label: "#30381f", halo: "#e6e2b4", skyTop: "#86b6c2", skyLow: "#ecebc6", far: "#8fa98a", mid: "#628c52", near: "#3b6236", ground: "#b3bf80", accent: "#b5541c", ui: "#e6e2b4", text: "#33331c", glass: 0.85, round: 0.5,  rule: 0.5,  forest: 0.6,  ink: 1,   ghost: 0.18, relief: 0.7,  paper: 0.5,  trees: 1,    built: 0,    serif: 1, wdth: 80, wght: 460, dark: 0 }),
  // 3,000 years ago: deep forest
  K(3000,  { land: "#a8c080", water: "#4c929c", green: "#5d9054", road: "#3e4a2a", casing: "#3e4a2a", bldg: "#566040", label: "#22331c", halo: "#dfe8c8", skyTop: "#6fb0c4", skyLow: "#e4ecca", far: "#7da182", mid: "#4d824a", near: "#2c5a30", ground: "#93ad6c", accent: "#c9661a", ui: "#dfe8c8", text: "#1f2e1a", glass: 0.78, round: 0.8,  rule: 0.15, forest: 0.75, ink: 1,   ghost: 0.13, relief: 0.75, paper: 0.3,  trees: 1,    built: 0,    serif: 1, wdth: 100, wght: 400, dark: 0 }),
  // the last glacial period: cold light
  K(18000, { land: "#dde6ea", water: "#9cc4dc", green: "#c0d0cc", road: "#6b808a", casing: "#6b808a", bldg: "#8b989c", label: "#33505f", halo: "#f0f5f7", skyTop: "#86b2d0", skyLow: "#f3f7f8", far: "#c5d3da", mid: "#a5b9be", near: "#7b959a", ground: "#d3dddf", accent: "#1e6a94", ui: "#f0f5f7", text: "#23404d", glass: 0.72, round: 1,    rule: 0,    forest: 0.06, ink: 1,   ghost: 0.1,  relief: 0.85, paper: 0.15, trees: 0.12, built: 0,    serif: 0, wdth: 118, wght: 300, dark: 0 }),
  K(1e6,   { land: "#c3bd83", water: "#5a9696", green: "#7d9858", road: "#4c4f31", casing: "#4c4f31", bldg: "#5a5e3e", label: "#2c331d", halo: "#e4dfb2", skyTop: "#7fb0b4", skyLow: "#efe6be", far: "#93a07a", mid: "#68824c", near: "#405a32", ground: "#a8aa70", accent: "#a8501a", ui: "#e4dfb2", text: "#2f321b", glass: 0.78, round: 0.85, rule: 0.1,  forest: 0.4,  ink: 1,   ghost: 0.09, relief: 0.85, paper: 0.25, trees: 0.7,  built: 0,    serif: 0, wdth: 120, wght: 300, dark: 0 }),
  K(2e7,   { land: "#cda86a", water: "#3f888c", green: "#868b4c", road: "#4f3f25", casing: "#4f3f25", bldg: "#5e4c2e", label: "#33260f", halo: "#ecd3a0", skyTop: "#d59a5e", skyLow: "#f6dda6", far: "#ad8e60", mid: "#7f6e3e", near: "#504626", ground: "#b59458", accent: "#8a2f10", ui: "#ecd3a0", text: "#38260f", glass: 0.8,  round: 0.85, rule: 0.1,  forest: 0.25, ink: 1,   ghost: 0.08, relief: 0.9,  paper: 0.3,  trees: 0.35, built: 0,    serif: 0, wdth: 122, wght: 260, dark: 0 }),
  // deep time: the controls go dark and the record thins out
  K(1e8,   { land: "#3a2f29", water: "#1a4d5c", green: "#44502f", road: "#8c7a60", casing: "#8c7a60", bldg: "#6e5f4b", label: "#ecd9b4", halo: "#201a17", skyTop: "#1b2742", skyLow: "#cf7b4b", far: "#5a4638", mid: "#3d3128", near: "#261f1a", ground: "#342a24", accent: "#ff9d3c", ui: "#2a211c", text: "#f3e3c2", glass: 0.72, round: 1,    rule: 0,    forest: 0,    ink: 1,   ghost: 0.07, relief: 1,    paper: 0.12, trees: 0.1,  built: 0,    serif: 0, wdth: 125, wght: 250, dark: 1 }),
  K(5.4e8, { land: "#161a22", water: "#0e3a4f", green: "#20303a", road: "#77808c", casing: "#77808c", bldg: "#4c535c", label: "#d6e2ee", halo: "#0e1116", skyTop: "#060a17", skyLow: "#3a4068", far: "#2a2d3c", mid: "#1c1e28", near: "#111219", ground: "#171a21", accent: "#5fd4e6", ui: "#10141b", text: "#dfe9f3", glass: 0.7,  round: 1,    rule: 0,    forest: 0,    ink: 1,   ghost: 0.06, relief: 1,    paper: 0.08, trees: 0,    built: 0,    serif: 0, wdth: 125, wght: 200, dark: 1 }),
];

export const blend = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];
const ramp = (k, a, b) => { const x = Math.min(1, Math.max(0, (k - a) / (b - a))); return x * x * (3 - 2 * x); };

/** Interpolated palette for a slider position. */
export function eraAt(s) {
  const ya = yaAt(s);
  let i = 1;
  while (i < KEYS.length - 1 && sAt(KEYS[i].at) < s) i++;
  const a = KEYS[i - 1], b = KEYS[i];
  const sa = sAt(a.at), sb = i === KEYS.length - 1 ? 1 : sAt(b.at);
  let k = sb > sa ? Math.min(1, Math.max(0, (s - sa) / (sb - sa))) : 1;
  k = k * k * (3 - 2 * k);
  const flip = a.dark !== b.dark; // light controls turning dark: cross quickly so lettering never sits on a mid tone
  const out = { ya, s };
  for (const key in a) {
    if (key === "at") continue;
    const kk = !flip ? k : key === "text" ? (k < 0.5 ? 0 : 1) : key === "ui" ? ramp(k, 0.38, 0.62) : k;
    out[key] = Array.isArray(a[key]) ? blend(a[key], b[key], kk) : mix(a[key], b[key], kk);
  }
  // Pins: an ink badge with a light symbol today and in deep time, a paper badge with an inked symbol on the printed maps.
  // Colour is kept for the one that is selected.
  const solid = ramp(Math.min(1, Math.max(0, 1 - out.ink + out.dark)), 0.4, 0.6), on = blend([255, 255, 255], out.halo, out.dark);
  out.pin = { fill: blend(out.ui, out.text, solid), line: solid > 0.5 ? out.ui : out.text, glyph: solid > 0.5 ? out.ui : out.text, on };
  return out;
}

// ---------- when a find is on stage ----------
const FADE = 0.03;
/** Slider window a find lives in: [sNewest, sOldest]. */
export function windowOf(f) {
  if (f.kind === "rock") return [sAt(2e6), sAt(f.born)]; // bedrock comes on stage once you are past the ice ages
  if (f.born == null) return [0, f.kind === "natural" ? sAt(12000) : 0.1];
  const sOld = sAt(f.born);
  let sNew = f.gone != null ? sAt(f.gone) : 0;
  if (sOld - sNew < 0.05) { const c = (sOld + sNew) / 2; return [Math.max(0, c - 0.035), Math.min(1, c + 0.035)]; }
  return [sNew, sOld];
}
/** 0..1 presence of a find at slider position s (smooth at the edges). */
export function presence(f, s) {
  const [a, b] = f.win || (f.win = windowOf(f));
  const k = Math.min((s - a) / FADE + 1, (b - s) / FADE + 1);
  const x = Math.min(1, Math.max(0, k));
  return x * x * (3 - 2 * x);
}
