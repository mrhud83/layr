// A territory as it is kept: the place and the ordered list of edits made to it, nothing baked.
// The generated scene is rebuilt from the map on load, then the edits are applied in order.
//
// Edits (positions in metres in the corner's frame, x east, y north; rot in radians counter-
// clockwise seen from above; s a uniform scale):
//   { op: "add", id: "e3", kind, x, y, rot, s, p? }   a new piece (p: the drawn line, for walls, lanes, streams)
//   { op: "add", id: "e4", kind: "clone", src, x, y, rot, s }   a copy of any piece, generated or added
//   { op: "set", id, x, y, rot, s }                     move / turn / resize anything
//   { op: "del", id }                                   tear it down
// Generated pieces have ids too: "u<unit>" (a house, the church, a piece of clutter), "t<i>" a
// tree, "p<kind>:<i>" a scanned prop.

const KEY = "corner-edits:";

/// The key for a scene: its rough place (whole degrees only) and a hash of its layout, so two
/// scenes at the same rough place keep their own edits.
export function storeKey(scene) {
  let h = 2166136261;
  const s = `${scene.half}:${scene.walls.length}:${scene.lines.length}:${JSON.stringify(scene.walls[0]?.p?.[0] || [])}`;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  const P = scene.place && isFinite(scene.place.lat) ? `${Math.round(scene.place.lat)},${Math.round(scene.place.lng)}:` : "";
  return KEY + P + (h >>> 0).toString(36);
}

export function load(key) {
  try { const v = JSON.parse(localStorage.getItem(key) || "null"); return v && Array.isArray(v.edits) ? v.edits.filter(valid) : []; } catch { return []; }
}
export function save(key, edits) {
  try { if (edits.length) localStorage.setItem(key, JSON.stringify({ v: 1, edits })); else localStorage.removeItem(key); return true; } catch { return false; }
}

const num = (v) => typeof v === "number" && isFinite(v);
export function valid(e) {
  if (!e || typeof e.id !== "string") return false;
  if (e.op === "del") return true;
  if (e.op === "set") return num(e.x) && num(e.y) && num(e.rot) && num(e.s);
  if (e.op === "add") return typeof e.kind === "string" && num(e.x) && num(e.y) && num(e.rot ?? 0) && num(e.s ?? 1) && (!e.p || (Array.isArray(e.p) && e.p.every((q) => Array.isArray(q) && num(q[0]) && num(q[1]))));
  return false;
}

/// The state the list leads to: id -> { kind, x, y, rot, s, p, src, added } (torn-down pieces as
/// { del: true }). Generated pieces appear only once an edit touches them.
export function derive(edits) {
  const st = new Map();
  for (const e of edits) {
    if (e.op === "add") st.set(e.id, { added: true, kind: e.kind, src: e.src, p: e.p, x: e.x, y: e.y, rot: e.rot ?? 0, s: e.s ?? 1, seed: e.seed ?? 1 });
    else if (e.op === "set") { const o = st.get(e.id); if (o && o.del) continue; st.set(e.id, { ...(o || {}), x: e.x, y: e.y, rot: e.rot, s: e.s }); }
    else if (e.op === "del") { const o = st.get(e.id); st.set(e.id, o && o.added ? { ...o, del: true } : { del: true }); }
  }
  return st;
}

/// Next free id for a new piece.
export function nextId(edits) {
  let n = 0;
  for (const e of edits) { const m = /^e(\d+)$/.exec(e.id); if (m) n = Math.max(n, +m[1]); }
  return "e" + (n + 1);
}
