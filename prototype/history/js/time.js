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
const K = (at, o) => {
  const out = { at };
  for (const k in o) out[k] = typeof o[k] === "string" ? hex(o[k]) : o[k];
  return out;
};
const KEYS = [
  K(0,     { land: "#f3f0e8", water: "#a6cde6", green: "#cfe2c0", road: "#ffffff", casing: "#d6d0c3", bldg: "#e2dbcf", label: "#4b4a47", halo: "#ffffff", skyTop: "#6fa8dc", skyLow: "#e4eef6", far: "#a9bccb", mid: "#8ba38f", near: "#5f7d68", ground: "#dfe5d6", accent: "#c2542d", ink: 0, ghost: 1,    relief: 0.25, paper: 0,    trees: 0.25, built: 1,    dark: 0 }),
  K(76,    { land: "#efe8d8", water: "#a2c3d3", green: "#c8d6b1", road: "#fbf5e6", casing: "#cdbfa6", bldg: "#d6cbb8", label: "#56504a", halo: "#f6efdf", skyTop: "#7fa9cf", skyLow: "#ece9dc", far: "#a9b6bb", mid: "#8a9c85", near: "#5e7460", ground: "#dcdcc4", accent: "#b9502c", ink: 0.3, ghost: 0.8,  relief: 0.3,  paper: 0.25, trees: 0.3,  built: 0.75, dark: 0 }),
  K(126,   { land: "#eadbb9", water: "#9bb6b3", green: "#c0c592", road: "#8c6c4c", casing: "#8c6c4c", bldg: "#b3956f", label: "#5a4530", halo: "#f0e2c2", skyTop: "#a9b9b4", skyLow: "#f0e4c6", far: "#b3b09a", mid: "#8d8f68", near: "#5f6645", ground: "#d9c998", accent: "#a2401f", ink: 1, ghost: 0.55, relief: 0.4,  paper: 0.6,  trees: 0.4,  built: 0.45, dark: 0 }),
  K(176,   { land: "#e6d4aa", water: "#90aaa2", green: "#b3b87f", road: "#70553a", casing: "#70553a", bldg: "#8e7253", label: "#4d3a26", halo: "#ecdcb4", skyTop: "#b5b9a4", skyLow: "#f1e3bd", far: "#b0a987", mid: "#8a8a5c", near: "#59603d", ground: "#d4c188", accent: "#98391c", ink: 1, ghost: 0.4,  relief: 0.5,  paper: 0.8,  trees: 0.55, built: 0.25, dark: 0 }),
  K(250,   { land: "#e0cc9c", water: "#86a498", green: "#a2ad70", road: "#6b5034", casing: "#6b5034", bldg: "#7c6247", label: "#46331f", halo: "#e6d5a8", skyTop: "#b9b596", skyLow: "#f0deb0", far: "#a8a37a", mid: "#7f8752", near: "#4f5c36", ground: "#cbbb7c", accent: "#8f3319", ink: 1, ghost: 0.28, relief: 0.6,  paper: 0.9,  trees: 0.75, built: 0.1,  dark: 0 }),
  K(426,   { land: "#bcc088", water: "#6c9b98", green: "#7e995b", road: "#5c5236", casing: "#5c5236", bldg: "#6a6044", label: "#33381f", halo: "#cfd09c", skyTop: "#8fb3b5", skyLow: "#e9e6bf", far: "#8ea183", mid: "#62854f", near: "#3c5b34", ground: "#a9b377", accent: "#8a3a17", ink: 1, ghost: 0.18, relief: 0.7,  paper: 0.55, trees: 1,    built: 0,    dark: 0 }),
  K(3000,  { land: "#9fb277", water: "#5b9195", green: "#5f8550", road: "#48502f", casing: "#48502f", bldg: "#566040", label: "#26331c", halo: "#b9c690", skyTop: "#79a9b8", skyLow: "#e2e8c4", far: "#7f9a7b", mid: "#4f7a48", near: "#2f5330", ground: "#8fa468", accent: "#8a3f14", ink: 1, ghost: 0.13, relief: 0.75, paper: 0.35, trees: 1,    built: 0,    dark: 0 }),
  K(18000, { land: "#d6dee0", water: "#9cc0d4", green: "#b7c6c0", road: "#6f8088", casing: "#6f8088", bldg: "#8b989c", label: "#3d525c", halo: "#e6ecee", skyTop: "#8fb0c8", skyLow: "#f1f4f4", far: "#c3d0d6", mid: "#a3b5b8", near: "#7b9194", ground: "#cfd8d8", accent: "#2e6f8e", ink: 1, ghost: 0.1,  relief: 0.85, paper: 0.2,  trees: 0.15, built: 0,    dark: 0 }),
  K(1e6,   { land: "#a9ad78", water: "#588c8c", green: "#6f8a52", road: "#4c4f31", casing: "#4c4f31", bldg: "#5a5e3e", label: "#2c331d", halo: "#c0c38f", skyTop: "#86a9a7", skyLow: "#ece2b8", far: "#909b76", mid: "#667c49", near: "#3f5630", ground: "#99a068", accent: "#8c4a12", ink: 1, ghost: 0.09, relief: 0.85, paper: 0.3,  trees: 0.7,  built: 0,    dark: 0 }),
  K(2e7,   { land: "#b99a62", water: "#3f7d82", green: "#7c8046", road: "#4f3f25", casing: "#4f3f25", bldg: "#5e4c2e", label: "#33260f", halo: "#cdb27b", skyTop: "#c08f5a", skyLow: "#f3d9a0", far: "#a8895c", mid: "#7c6a3c", near: "#4d4424", ground: "#a98b55", accent: "#7a2e0c", ink: 1, ghost: 0.08, relief: 0.9,  paper: 0.35, trees: 0.35, built: 0,    dark: 0 }),
  K(1e8,   { land: "#3d322b", water: "#1d4d59", green: "#4a5638", road: "#8c7a60", casing: "#8c7a60", bldg: "#6e5f4b", label: "#e6d6b4", halo: "#2a221d", skyTop: "#1c2740", skyLow: "#c9774a", far: "#5a4638", mid: "#3d3128", near: "#261f1a", ground: "#342a24", accent: "#f0a04b", ink: 1, ghost: 0.07, relief: 1,    paper: 0.15, trees: 0.1,  built: 0,    dark: 1 }),
  K(5.4e8, { land: "#1d2026", water: "#12384a", green: "#2a3336", road: "#77808c", casing: "#77808c", bldg: "#4c535c", label: "#d8dee6", halo: "#15171b", skyTop: "#070b18", skyLow: "#3b3f63", far: "#2a2d3c", mid: "#1c1e28", near: "#111219", ground: "#191b21", accent: "#7fd0e0", ink: 1, ghost: 0.06, relief: 1,    paper: 0.1,  trees: 0,    built: 0,    dark: 1 }),
];

/** Interpolated palette for a slider position. */
export function eraAt(s) {
  const ya = yaAt(s);
  let i = 1;
  while (i < KEYS.length - 1 && sAt(KEYS[i].at) < s) i++;
  const a = KEYS[i - 1], b = KEYS[i];
  const sa = sAt(a.at), sb = i === KEYS.length - 1 ? 1 : sAt(b.at);
  let k = sb > sa ? Math.min(1, Math.max(0, (s - sa) / (sb - sa))) : 1;
  k = k * k * (3 - 2 * k);
  const out = { ya, s };
  for (const key in a) {
    if (key === "at") continue;
    out[key] = Array.isArray(a[key]) ? [mix(a[key][0], b[key][0], k), mix(a[key][1], b[key][1], k), mix(a[key][2], b[key][2], k)] : mix(a[key], b[key], k);
  }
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
