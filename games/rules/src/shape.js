// Turns what the rules let one player know into the fixed shape the app reads: every field
// present, items and events given their names in the game's world. The phone uses it for solo
// games and the game server uses it for shared ones, so both send the app the same thing.
import { THEMES, itemName } from "./catalog.js";
import { RARITY, RARITY_WORD, RELIC_NAME } from "./wander.js";
import { line, QUEST_TEXT } from "./text.js";

const ME = {
  id: "me", name: "", team: 0, cls: "scout", st: "active", x: 0, y: 0, zone: -1, hp: 0, maxHp: 0,
  jailT: 0, respT: 0, stunT: 0, stunAt: null, safeT: 0, oob: 0, cool: 0, cloakT: 0, shieldT: 0, radarT: 0, bittenT: 0,
  carrying: -1, fenceA: null, inJail: false, inBase: false, underFire: false, turned: false,
};

// Every view the app receives has exactly this shape, whichever game is running.
// ctx: who is looking: { theme, mode, team, id, name }. Its team is kept up to date here.
export function shapeView(v, ctx) {
  const theme = ctx.theme;
  ctx.team = v.me.team;
  const pack = Object.entries(v.me.inv || {}).map(([kind, n]) => ({ kind, n, name: itemName(theme, kind), hint: THEMES[theme].items[kind]?.[1] || "" }));
  const ev = [];
  for (const e of v.ev || []) {
    const l = line(e, ctx);
    if (l) ev.push({ k: e.k, text: l.text || "", sfx: l.sfx || "", tone: l.tone || "", say: l.say || "", boom: l.boom ? { x: l.boom.x, y: l.boom.y, r: l.boom.r } : null });
  }
  const me = { ...ME, ...v.me };
  delete me.inv;
  return {
    t: v.t, phase: v.phase, mode: v.mode, cd: v.cd ?? 0, timeLeft: v.timeLeft ?? 0, hold: v.hold ?? 0,
    score: v.score ?? [], winner: v.winner ?? null, me, pack,
    threat: v.threat ?? 0, mates: v.mates ?? [], flags: v.flags ?? [],
    scan: (v.scan || []).map((s) => ({
      id: String(s.id), brg: s.brg, sig: s.sig, near: !!s.near, kind: s.kind ?? null, shape: s.shape ?? null, rar: s.rar ?? null, seed: s.seed ?? null,
      m: s.m ?? null, x: s.x ?? null, y: s.y ?? null,
      name: s.kind == null ? null : s.kind === "relic" ? `${RARITY_WORD[s.rar]} ${RELIC_NAME[s.shape]}` : s.kind === "spirit" ? `${RARITY[s.rar]} spirit` : s.kind === "cache" ? "Cache" : itemName(theme, s.kind),
    })),
    fences: v.fences ?? [], pings: v.pings ?? [], bombs: v.bombs ?? [], decoys: v.decoys ?? [],
    foe: v.foe ?? null, count: v.count ?? null, inReach: v.inReach ?? 0, result: v.result ?? null,
    marks: v.marks ?? [], quests: (v.quests || []).map((q) => ({ ...q, text: QUEST_TEXT[q.k](q) })), walked: v.walked ?? 0, gain: v.gain ?? null,
    ev,
  };
}
