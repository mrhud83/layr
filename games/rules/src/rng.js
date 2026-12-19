// Small seeded random helpers so a game (and the Wander world) can be replayed exactly.
export function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function hash(...n) {
  let h = 2166136261;
  for (const v of n) {
    h ^= v | 0;
    h = Math.imul(h, 16777619);
    h ^= h >>> 13;
    h = Math.imul(h, 0x5bd1e995);
    h ^= h >>> 15;
  }
  return h >>> 0;
}
export function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
// A game keeps its random state as one integer (g.rs) so the whole game stays plain JSON.
export function rnd(g) {
  g.rs = (g.rs + 0x6d2b79f5) >>> 0;
  let t = g.rs;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
export const rndIn = (g, lo, hi) => lo + rnd(g) * (hi - lo);
export const pick = (g, arr) => arr[Math.floor(rnd(g) * arr.length)];
export function weighted(r, table) {
  let total = 0;
  for (const k in table) total += table[k];
  let x = r * total;
  for (const k in table) {
    x -= table[k];
    if (x <= 0) return k;
  }
  return Object.keys(table)[0];
}
