// The door between the rules and an app. The iPhone app loads this file into JavaScriptCore
// and calls call(name, json): everything that goes in or comes out is JSON text, so the app
// never has to know how the rules work inside. The game server uses the same rules directly.
import { createGame, addPlayer, addBot, startGame, step, setPos, act, viewFor, publicSetup } from "./game.js";
import { makeField, SIZES } from "./field.js";
import { CLASSES, THEMES, DIFFICULTY, RULES, TEAM_COLORS, itemName } from "./catalog.js";
import { createWander, setWanderPos, stepWander, wanderAct, wanderView, wanderSave, anchorFor, dayNumber, RARITY, RARITY_WORD, RELICS, RELIC_NAME } from "./wander.js";
import { levelFor, applyGame, applyWander, newProfile, CHALLENGES } from "./progress.js";
import { line, QUEST_TEXT } from "./text.js";

let g = null;       // the running solo game, if any
let w = null;       // the running Wander walk, if any
let ctx = null;     // who is looking: era, team, name (for wording)
let setup = null;
let banked = 0;

const ME = {
  id: "me", name: "", team: 0, cls: "scout", st: "active", x: 0, y: 0, zone: -1, hp: 0, maxHp: 0,
  jailT: 0, respT: 0, stunT: 0, stunAt: null, safeT: 0, oob: 0, cool: 0, cloakT: 0, shieldT: 0, radarT: 0, bittenT: 0,
  carrying: -1, fenceA: null, inJail: false, inBase: false, underFire: false, turned: false,
};

// Every view the app receives has exactly this shape, whichever game is running.
function shape(v) {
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

const API = {
  // Everything the menus need to draw themselves.
  catalog() {
    return {
      classes: Object.entries(CLASSES).map(([id, c]) => ({ id, ...c })),
      themes: Object.entries(THEMES).map(([id, t]) => ({ id, name: t.name, tag: t.tag, teams: t.teams, classes: t.classes, words: t.words, items: Object.entries(t.items).map(([kind, [name, hint]]) => ({ kind, name, hint })) })),
      difficulty: Object.entries(DIFFICULTY).map(([id, d]) => ({ id, ...d })),
      sizes: Object.entries(SIZES).map(([id, s]) => ({ id, ...s })),
      rules: RULES, teamColors: TEAM_COLORS, challenges: CHALLENGES,
      rarity: RARITY, rarityWord: RARITY_WORD, relics: RELICS.map((id) => ({ id, name: RELIC_NAME[id] })),
    };
  },
  // The field a captain's choices produce: boundary, bases, jail.
  field({ spec }) { return makeField(spec); },

  // o: { mode, theme, rules, field, diff, rivals, allies, role, me: { name, cls, look } }
  soloStart(o) {
    const D = DIFFICULTY[o.diff] || DIFFICULTY.normal;
    w = null;
    g = createGame({ mode: o.mode, theme: o.theme, rules: o.rules, field: o.field, diff: o.diff, solo: true, seed: o.seed ?? ((Date.now() & 0xffffff) + 1) });
    const hunter = o.mode === "zombie" && o.role === "hunter";
    addPlayer(g, { id: "me", ...o.me, team: hunter ? 1 : 0 });
    if (o.mode === "ctf") {
      for (let i = 0; i < (o.allies || 0); i++) addBot(g, 0, i === 0 ? "def" : "att");
      for (let t = 1; t < g.field.teams; t++) for (let i = 0; i < (o.rivals ?? D.rivals); i++) addBot(g, t, i % 2 === 0 ? "def" : "att");
    } else if (hunter) {
      for (let i = 0; i < (o.allies || 0); i++) addBot(g, 1, "zombie");
      for (let i = 0; i < (o.rivals ?? 4); i++) addBot(g, 0, "survivor");
    } else {
      for (let i = 0; i < (o.allies || 0); i++) addBot(g, 0, "survivor");
      for (let i = 0; i < (o.rivals ?? D.horde); i++) addBot(g, 1, "zombie");
    }
    // Boot camp hands you one of everything so you can try it.
    if (o.kit) g.players.me.inv = { ...o.kit };
    startGame(g, o.countdown ?? 5);
    ctx = { theme: g.theme, mode: g.mode, team: hunter ? 1 : 0, id: "me", name: o.me?.name || "" };
    setup = { ...publicSetup(g), origin: g.field.origin };
    return setup;
  },
  wanderStart({ lat, lng, save, day }) {
    g = null;
    const anchor = anchorFor(lat, lng);
    w = createWander({ anchor, day: day ?? dayNumber(), save });
    banked = 0;
    ctx = { theme: "realm", mode: "wander", team: 0, id: "me", name: "" };
    setup = { mode: "wander", theme: "realm", rules: {}, field: null, diff: "normal", solo: true, origin: anchor };
    return setup;
  },
  pos({ x, y, h, acc }) {
    if (g) setPos(g, "me", x, y, h, acc);
    else if (w) setWanderPos(w, x, y);
  },
  act(a) {
    if (g) act(g, "me", a.t === "pickup" ? { ...a, id: Number(a.id) } : a);
    else if (w) wanderAct(w, a);
  },
  // Advance the clock and say what the player may now see.
  step({ dt }) {
    if (g) { step(g, dt); return shape(viewFor(g, "me")); }
    if (w) { stepWander(w, dt); return shape(wanderView(w)); }
    return null;
  },
  // Wander: fold what was found since the last call into the profile.
  wanderBank({ profile }) {
    if (!w) return { profile, out: null };
    const out = applyWander(profile, w.got, w.walked - banked);
    banked = w.walked; w.got = [];
    profile.wander = wanderSave(w);
    return { profile, out };
  },
  // A finished game: fold the result into the profile.
  finish({ profile, result }) {
    const out = applyGame(profile, setup.mode, result, setup);
    return { profile, out };
  },
  stop() { g = null; w = null; },
  newProfile() { return newProfile(); },
  level({ xp }) { return levelFor(xp); },
};

export function call(name, json) {
  const fn = API[name];
  if (!fn) throw new Error("unknown call: " + name);
  const out = fn(json ? JSON.parse(json) : {});
  return JSON.stringify(out === undefined ? null : out);
}
