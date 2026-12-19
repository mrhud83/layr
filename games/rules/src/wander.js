// Wander: an open world laid over wherever you are. No teams and no boundary.
// The world is built from the ground itself: the same spot holds the same relic for everyone,
// spirits move every day, and waystones mark places worth walking to.
import { dist, bearing } from "./geo.js";
import { mulberry, hash, hashStr } from "./rng.js";

export const CELL = 90;      // metres; each cell of the world rolls its own contents
export const SCAN_R = 120;
export const PICK_R = 9;
export const RARITY = ["Common", "Uncommon", "Rare", "Epic", "Legendary"];
export const RARITY_WORD = ["Worn", "Fine", "Gleaming", "Ancient", "Mythic"];
export const RELICS = ["coin", "key", "ring", "gem", "scroll", "skull", "idol", "feather", "shell", "mask", "orb", "rune"];
export const RELIC_NAME = { coin: "Coin", key: "Key", ring: "Ring", gem: "Gem", scroll: "Scroll", skull: "Skull", idol: "Idol", feather: "Feather", shell: "Shell", mask: "Mask", orb: "Orb", rune: "Runestone" };
export const XP = { relic: [10, 20, 40, 80, 200], spirit: [15, 30, 60, 120, 300], shrine: 50, cache: 25, quest: 100 };

// The world is anchored to a coarse grid (about 5 km) so everyone nearby shares one world.
export function anchorFor(lat, lng) {
  return { lat: Math.round(lat * 20) / 20, lng: Math.round(lng * 20) / 20 };
}
export const dayNumber = (ms = Date.now()) => Math.floor(ms / 86400000);

function rarity(r) {
  return r < 0.6 ? 0 : r < 0.85 ? 1 : r < 0.96 ? 2 : r < 0.995 ? 3 : 4;
}
const SYL = ["mo", "ra", "vak", "eli", "thu", "nor", "isk", "aba", "zel", "oru", "fen", "kai", "lum", "dre", "sha", "wyn", "tor", "ebb", "ix", "ama"];
export function spiritName(seed) {
  const r = mulberry(seed);
  let s = "";
  for (let i = 0, n = 2 + Math.floor(r() * 2); i < n; i++) s += SYL[Math.floor(r() * SYL.length)];
  return s[0].toUpperCase() + s.slice(1);
}

// Everything that exists in one cell of the world.
export function cellThings(anchorKey, cx, cy, day) {
  const base = hash(hashStr(anchorKey), cx, cy);
  const r = mulberry(base);
  const out = [];
  const at = () => ({ x: (cx + 0.08 + r() * 0.84) * CELL, y: (cy + 0.08 + r() * 0.84) * CELL });
  const relics = 1 + (r() < 0.4 ? 1 : 0);
  for (let i = 0; i < relics; i++) {
    const p = at(), shape = RELICS[Math.floor(r() * RELICS.length)], rar = rarity(r());
    out.push({ id: `r:${anchorKey}:${cx}:${cy}:${i}`, type: "relic", shape, rar, ...p });
  }
  if (base % 7 === 0) out.push({ id: `h:${anchorKey}:${cx}:${cy}`, type: "shrine", x: (cx + 0.5) * CELL, y: (cy + 0.5) * CELL });
  const d = mulberry(hash(base, day));
  if (d() < 0.55) {
    const seed = hash(base, day, 7);
    out.push({ id: `s:${anchorKey}:${cx}:${cy}:${day}`, type: "spirit", seed, rar: rarity(d()), x: (cx + 0.1 + d() * 0.8) * CELL, y: (cy + 0.1 + d() * 0.8) * CELL });
  }
  if (d() < 0.3) out.push({ id: `c:${anchorKey}:${cx}:${cy}:${day}`, type: "cache", x: (cx + 0.1 + d() * 0.8) * CELL, y: (cy + 0.1 + d() * 0.8) * CELL });
  return out;
}

const QUESTS = [
  (r) => ({ k: "walk", goal: [400, 800, 1500][Math.floor(r() * 3)] }),
  (r) => ({ k: "relic", goal: 2 + Math.floor(r() * 3) }),
  (r) => ({ k: "spirit", goal: 1 + Math.floor(r() * 2) }),
  () => ({ k: "shrine", goal: 1 }),
  () => ({ k: "cache", goal: 1 }),
];
export function dailyQuests(day) {
  const r = mulberry(hash(day, 99));
  const pool = QUESTS.slice(), out = [];
  for (let i = 0; i < 3; i++) out.push({ ...pool.splice(Math.floor(r() * pool.length), 1)[0](r), n: 0, done: false });
  return out;
}

// save: { found:{id:1}, quests:{day,list} } kept in the player's profile between walks.
export function createWander({ anchor, day, save }) {
  const key = anchor.lat.toFixed(2) + "," + anchor.lng.toFixed(2);
  const quests = save?.quests?.day === day ? save.quests : { day, list: dailyQuests(day) };
  return { mode: "wander", anchor, key, day, found: { ...(save?.found || {}) }, quests, x: 0, y: 0, px: 0, py: 0, hasPos: false, t: 0, out: [], cache: {}, walked: 0, got: [] };
}
export function setWanderPos(w, x, y) {
  if (!w.hasPos) { w.px = x; w.py = y; }
  w.x = x; w.y = y; w.hasPos = true;
}
function near(w, radius) {
  const out = [], n = Math.ceil(radius / CELL);
  const cx0 = Math.floor(w.x / CELL), cy0 = Math.floor(w.y / CELL);
  for (let cx = cx0 - n; cx <= cx0 + n; cx++) for (let cy = cy0 - n; cy <= cy0 + n; cy++) {
    const k = cx + ":" + cy;
    const list = (w.cache[k] ||= cellThings(w.key, cx, cy, w.day));
    for (const th of list) if (dist(w, th) <= radius) out.push(th);
  }
  return out;
}
function quest(w, k, n) {
  for (const q of w.quests.list) {
    if (q.k !== k || q.done) continue;
    q.n = Math.min(q.goal, q.n + n);
    if (q.n >= q.goal) { q.done = true; w.out.push({ k: "quest_done", quest: q.k, goal: q.goal, xp: XP.quest }); w.got.push({ type: "quest", xp: XP.quest }); }
  }
}
export function stepWander(w, dt) {
  w.t += dt;
  if (!w.hasPos) return;
  const moved = Math.hypot(w.x - w.px, w.y - w.py);
  if (moved < 50) { w.walked += moved; quest(w, "walk", moved); }
  w.px = w.x; w.py = w.y;
  // Waystones are found by walking up to them, no scanning needed.
  for (const th of near(w, 14)) if (th.type === "shrine" && !w.found[th.id]) collect(w, th);
}
function collect(w, th) {
  w.found[th.id] = 1;
  const xp = th.type === "relic" ? XP.relic[th.rar] : th.type === "spirit" ? XP.spirit[th.rar] : XP[th.type];
  const got = { type: th.type, xp, shape: th.shape, rar: th.rar, seed: th.seed, name: th.type === "spirit" ? spiritName(th.seed) : undefined };
  w.got.push(got);
  w.out.push({ k: "found", ...got });
  quest(w, th.type, 1);
}
export function wanderAct(w, a) {
  if (a?.t !== "pickup") return;
  const th = near(w, PICK_R + 3).find((x) => x.id === a.id);
  if (th && !w.found[th.id] && th.type !== "shrine") collect(w, th);
}
export function wanderView(w) {
  const v = { mode: "wander", phase: "play", t: w.t, me: { x: w.x, y: w.y, st: "active", team: 0, inv: {} }, scan: [], marks: [], quests: w.quests.list, walked: Math.round(w.walked) };
  if (w.hasPos) {
    for (const th of near(w, 420)) {
      const d = dist(w, th);
      if (th.type === "shrine") { v.marks.push({ id: th.id, x: th.x, y: th.y, done: !!w.found[th.id], m: Math.round(d) }); continue; }
      if (d > SCAN_R || w.found[th.id]) continue;
      const amp = d <= 12 ? 0 : Math.min(28, (d - 12) * 0.35);
      const wob = (hash(hashStr(th.id), Math.floor(w.t / 4)) / 4294967296 - 0.5) * 2 * amp;
      const known = d <= 25;
      v.scan.push({ id: th.id, brg: Math.round((bearing(w, th) + wob + 360) % 360), sig: Math.round((1 - d / SCAN_R) * 10) / 10, near: d <= PICK_R, kind: known ? th.type : null, shape: known ? th.shape : null, rar: known ? th.rar : null, seed: known ? th.seed : null, m: known ? Math.round(d) : null, x: known ? th.x : null, y: known ? th.y : null });
    }
  }
  v.ev = w.out;
  w.out = [];
  return v;
}
// What to write back into the profile after (or during) a walk.
export function wanderSave(w) {
  return { found: w.found, quests: w.quests };
}
