// What the land was, before the map. Each stretch of prehistory gets a setting (sea, lake, river plain…)
// read from the rock recorded under this spot. Where no rock of an age survives, the setting is "unknown".
import { sAt } from "./time.js";

const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
// colour = the land seen from above, ground = underfoot in the ground view, flat = how far today's hills are ignored (1 = level)
export const SETTINGS = {
  sea:      { name: "Open sea",            color: hex("#2f7397"), ground: hex("#2c6c8e"), flat: 1,    water: true },
  coast:    { name: "Coast and shallows",  color: hex("#74b3b0"), ground: hex("#8cc0b6"), flat: 0.95, water: true },
  lake:     { name: "Lake",                color: hex("#4a8ea0"), ground: hex("#4a8ea0"), flat: 1,    water: true },
  swamp:    { name: "Swamp",               color: hex("#577a4c"), ground: hex("#4f6f47"), flat: 0.9 },
  river:    { name: "River plain",         color: hex("#c2b178"), ground: hex("#b7a66c"), flat: 0.8 },
  desert:   { name: "Desert",              color: hex("#dcab62"), ground: hex("#d4a058"), flat: 0.6 },
  forest:   { name: "Forest",              color: hex("#5f8b53"), ground: hex("#5a8250"), flat: 0.3 },
  tundra:   { name: "Cold open ground",    color: hex("#c6ccb4"), ground: hex("#bfc5ac"), flat: 0.2 },
  ice:      { name: "Ice sheet",           color: hex("#e8f1f6"), ground: hex("#e3edf3"), flat: 0.9 },
  volcanic: { name: "Volcanic ground",     color: hex("#3b2d29"), ground: hex("#332723"), flat: 0.3 },
  unknown:  { name: "No record",           color: hex("#77736c"), ground: hex("#6d6963"), flat: 0.7 },
};
export const SETTING_KEYS = Object.keys(SETTINGS);

const START = 11700;          // the settings take over once the dial passes the end of the last ice age
const FULL = 30000;

// Macrostrat's words for where a rock was laid down, mapped to a setting.
function settingOf(env) {
  const t = `${env.name || ""} ${env.type || ""}`.toLowerCase();
  if (/till|moraine|glacial indet|ice[- ]contact|subglacial/.test(t)) return "ice";
  if (/eolian|dune|loess|playa|desert/.test(t)) return "desert";
  if (/mire|swamp|marsh|peat|paludal|coal/.test(t)) return "swamp";
  if (/lacustrine|lake/.test(t)) return "lake";
  if (/estuar|bay|lagoon|coastal|foreshore|shoreface|beach|tidal|delta|barrier|paralic|peritidal|transition zone/.test(t)) return "coast";
  if (/fluvial|flood|channel|alluvial|outwash|river|non-marine/.test(t)) return "river";
  if (/volcan|lava|pyroclast/.test(t)) return "volcanic";
  if (/marine|offshore|shelf|reef|slope|basin|subtidal|carbonate|pelagic|abyss|turbid/.test(t)) return "sea";
  return null;
}
const list = a => a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`;

/** Turn Macrostrat's column of rock units into stretches of time with a setting. Ages come in millions of years. */
export function fromColumn(units, lat) {
  const out = [];
  for (const u of units || []) {
    const from = +u.b_age * 1e6, to = Math.max(+u.t_age * 1e6, 0);
    if (!(from > START) || !(from > to)) continue;
    const votes = {};
    const environ = Array.isArray(u.environ) ? u.environ : [];
    environ.forEach((e, i) => { const k = settingOf(e); if (k) votes[k] = (votes[k] || 0) + 1 + (i === 0 ? 0.5 : 0); });
    const key = Object.keys(votes).sort((a, b) => votes[b] - votes[a])[0];
    const name = u.unit_name && u.unit_name !== "Unnamed" ? u.unit_name : (u.strat_name_long || "An unnamed unit");
    const liths = [...new Set((Array.isArray(u.lith) ? u.lith : []).sort((a, b) => (b.prop || 0) - (a.prop || 0)).map(l => l.name))].slice(0, 3);
    const envs = [...new Set(environ.map(e => (e.name || "").replace(/ indet\.?/, "").replace(/\//g, " or ")).filter(Boolean))].slice(0, 3);
    let line;
    if (key) line = `${name}: ${list(liths) || "rock"} laid down in ${/^[aeiou]/i.test(envs[0] || "") ? "an" : "a"} ${list(envs)} setting.`;
    else if (/schist|gneiss|granit|slate|marble|quartzite|metamorph|pluton/i.test(liths.join(" ") + name)) line = `${name}: ${list(liths)}, rock formed or altered deep underground. The surface of this time is not preserved here.`;
    else line = `${name}: ${list(liths) || "rock"}. The record does not say what the surface was.`;
    out.push({ from, to: Math.max(to, START), key: key || "unknown", line, source: "Macrostrat regional column", unit: name });
  }
  out.sort((a, b) => a.to - b.to);
  // The last glacial period seldom leaves a named unit. Away from the tropics the climate record supports cold open ground; say that it is background.
  const covered = (a, b) => out.some(o => o.to <= a && o.from >= b);
  if (lat != null && Math.abs(lat) >= 37 && !covered(15000, 25000)) {
    const end = Math.min(115000, ...out.filter(o => o.to > 25000).map(o => o.to), 115000);
    out.push({ from: end, to: START, key: "tundra", line: "No deposit of this age is recorded at this spot. At this latitude the climate record points to cold, open ground.", source: "General climate record", background: true });
    out.sort((a, b) => a.to - b.to);
  }
  return out;
}

/** Add the mapped bedrock at the exact point, which the regional column can miss. */
export function addBedrock(scenes, rock) {
  if (!rock || !(rock.b > START)) return scenes;
  const text = `${rock.lith || ""} ${rock.descrip || ""} ${rock.comments || ""}`.toLowerCase();
  let key = "unknown";
  if (/lacustrine|\blake\b/.test(text)) key = "lake";
  else if (/eolian|dune/.test(text)) key = "desert";
  else if (/fluvial|alluvial|flood ?plain|stream/.test(text)) key = "river";
  else if (/marine|reef|limestone|dolomite|chalk/.test(text)) key = "sea";
  else if (/basalt|lava|tuff|volcan|diabase/.test(text)) key = "volcanic";
  else if (/swamp|coal|peat/.test(text)) key = "swamp";
  const line = key === "unknown"
    ? `${rock.name}: ${rock.lith || "bedrock"} mapped under this spot. The record does not say what the surface was.`
    : `${rock.name}: ${rock.lith || "bedrock"} mapped under this spot, described as ${SETTINGS[key].name.toLowerCase()} deposits.`;
  const mine = { from: rock.b, to: Math.max(rock.t || 0, START), key, line, source: "Macrostrat geologic map", unit: rock.name };
  // the mapped unit wins over the regional column where they overlap
  const rest = [];
  for (const o of scenes) {
    if (o.from <= mine.to || o.to >= mine.from) { rest.push(o); continue; }
    if (o.to < mine.to) rest.push({ ...o, from: mine.to });
    if (o.from > mine.from) rest.push({ ...o, to: mine.from });
  }
  rest.push(mine);
  return rest.sort((a, b) => a.to - b.to);
}

const GAP = { key: "unknown", line: "No rock of this age is recorded here, so the surface of this time is not known.", source: "" };
const mixc = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

/**
 * The setting under the needle. k is 0 until the dial reaches prehistory, then rises to 1.
 * Colours ease across the boundary between two settings.
 */
export function sceneAt(scenes, ya, s) {
  const k = ya <= START ? 0 : Math.min(1, (Math.log(ya) - Math.log(START)) / (Math.log(FULL) - Math.log(START)));
  if (!k) return { k: 0 };
  const list = scenes || [], find = y => list.find(o => y >= o.to && y < o.from) || GAP;
  const cur = find(ya), S = SETTINGS[cur.key];
  // the stretch of time this setting (or this gap) covers
  const to = cur !== GAP ? cur.to : Math.max(START, ...list.filter(o => o.from <= ya).map(o => o.from));
  const from = cur !== GAP ? cur.from : Math.min(Infinity, ...list.filter(o => o.to > ya).map(o => o.to));
  let color = S.color, ground = S.ground, flat = S.flat;
  // ease toward the neighbouring setting near either edge, so the land changes without a jump
  const W = 0.012, sa = sAt(to), sb = isFinite(from) ? sAt(from) : 2;
  let nb = null, t = 0;
  if (s - sa < W && to > START * 1.001) { nb = find(to * 0.999); t = 0.5 - (s - sa) / W / 2; }
  else if (sb - s < W) { nb = find(from * 1.001); t = 0.5 - (sb - s) / W / 2; }
  if (nb && nb !== cur && t > 0) { const N = SETTINGS[nb.key]; color = mixc(color, N.color, t); ground = mixc(ground, N.ground, t); flat += (N.flat - flat) * t; }
  return { k: k * k * (3 - 2 * k), key: cur.key, name: S.name, line: cur.line, source: cur.source, background: !!cur.background, water: !!S.water, color, ground, flat };
}

// ---------- map textures ----------
// Small repeating tiles drawn once; the map lays them over the setting's colour.
const hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const DRAW = {
  waves(c, n) { c.strokeStyle = "rgba(255,255,255,.34)"; c.lineWidth = 1.6; for (let i = 0; i < 9; i++) { const x = hash(i) * n, y = (i + 0.5) * n / 9; for (const dx of [-n, 0, n]) { c.beginPath(); c.moveTo(x + dx - 9, y); c.quadraticCurveTo(x + dx - 4.5, y - 4, x + dx, y); c.quadraticCurveTo(x + dx + 4.5, y + 4, x + dx + 9, y); c.stroke(); } } },
  shoals(c, n) { DRAW.waves(c, n); c.fillStyle = "rgba(255,244,214,.4)"; for (let i = 0; i < 26; i++) { c.beginPath(); c.arc(hash(i + 40) * n, hash(i + 80) * n, 1.1, 0, 7); c.fill(); } },
  reeds(c, n) { c.strokeStyle = "rgba(20,40,22,.5)"; c.lineWidth = 1.4; for (let i = 0; i < 16; i++) { const x = 6 + hash(i + 3) * (n - 12), y = 8 + hash(i + 30) * (n - 12); for (const a of [-0.5, 0, 0.5]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + a * 6, y - 8); c.stroke(); } } c.strokeStyle = "rgba(190,225,220,.3)"; for (let i = 0; i < 6; i++) { const x = hash(i + 60) * (n - 16), y = hash(i + 70) * n; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); } },
  trees(c, n) { for (let i = 0; i < 20; i++) { const x = 7 + hash(i + 5) * (n - 14), y = 9 + hash(i + 25) * (n - 16), r = 3.4 + hash(i + 45) * 2.2; c.fillStyle = "rgba(22,48,24,.42)"; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.fillStyle = "rgba(235,250,215,.2)"; c.beginPath(); c.arc(x - r * 0.3, y - r * 0.3, r * 0.5, 0, 7); c.fill(); } },
  braids(c, n) { c.strokeStyle = "rgba(120,170,180,.55)"; c.lineWidth = 2; for (let j = 0; j < 3; j++) { const y0 = (j + 0.5) * n / 3; c.beginPath(); for (let x = 0; x <= n; x += 4) { const y = y0 + Math.sin(x / n * Math.PI * 2 + j * 2) * 7 + Math.sin(x / n * Math.PI * 4 + j) * 3; x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } c.fillStyle = "rgba(90,70,30,.2)"; for (let i = 0; i < 30; i++) { c.beginPath(); c.arc(hash(i + 11) * n, hash(i + 21) * n, 0.9, 0, 7); c.fill(); } },
  dunes(c, n) { c.lineWidth = 1.8; for (let i = 0; i < 8; i++) { const x = 10 + hash(i + 8) * (n - 30), y = 8 + (i + 0.3) * (n - 10) / 8; c.strokeStyle = "rgba(110,70,20,.34)"; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 11, y - 9, x + 22, y); c.stroke(); c.strokeStyle = "rgba(255,240,200,.36)"; c.beginPath(); c.moveTo(x + 1, y - 2.5); c.quadraticCurveTo(x + 11, y - 11.5, x + 21, y - 2.5); c.stroke(); } },
  tufts(c, n) { c.strokeStyle = "rgba(60,75,50,.42)"; c.lineWidth = 1.2; for (let i = 0; i < 22; i++) { const x = 4 + hash(i + 2) * (n - 8), y = 6 + hash(i + 52) * (n - 8); for (const a of [-3, 0, 3]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + a, y - 4.5); c.stroke(); } } },
  ice(c, n) { c.strokeStyle = "rgba(70,140,185,.4)"; c.lineWidth = 1.3; for (let i = 0; i < 7; i++) { let x = hash(i + 9) * n, y = hash(i + 19) * n; c.beginPath(); c.moveTo(x, y); for (let j = 0; j < 4; j++) { x += 6 + hash(i * 7 + j) * 9; y += (hash(i * 5 + j + 3) - 0.5) * 12; c.lineTo(x, y); } c.stroke(); } c.fillStyle = "rgba(255,255,255,.5)"; for (let i = 0; i < 12; i++) { c.beginPath(); c.arc(hash(i + 33) * n, hash(i + 43) * n, 1.6, 0, 7); c.fill(); } },
  lava(c, n) { c.strokeStyle = "rgba(255,130,50,.5)"; c.lineWidth = 1.4; for (let i = 0; i < 6; i++) { let x = hash(i + 4) * n, y = hash(i + 14) * n; c.beginPath(); c.moveTo(x, y); for (let j = 0; j < 4; j++) { x += (hash(i * 3 + j) - 0.3) * 16; y += 5 + hash(i * 9 + j) * 8; c.lineTo(x, y); } c.stroke(); } },
  hatch(c, n) { c.strokeStyle = "rgba(255,255,255,.13)"; c.lineWidth = 1.2; for (let i = -n; i < n * 2; i += 9) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i - n, n); c.stroke(); } },
};
export const PATTERN = { sea: "waves", coast: "shoals", lake: "waves", swamp: "reeds", river: "braids", desert: "dunes", forest: "trees", tundra: "tufts", ice: "ice", volcanic: "lava", unknown: "hatch" };

/** A texture as pixels, ready for the map. */
export function texture(name, n = 96, scale = 2) {
  const cv = document.createElement("canvas"); cv.width = cv.height = n * scale;
  const c = cv.getContext("2d"); c.scale(scale, scale); c.lineCap = c.lineJoin = "round";
  DRAW[name](c, n);
  return c.getImageData(0, 0, n * scale, n * scale);
}
export const TEXTURES = Object.keys(DRAW);
