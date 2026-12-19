// The rules of Capture the Flag and Zombie Apocalypse.
//
// One game is one plain object (it can be turned into JSON and back). The same code runs on a
// phone for solo play and on the game server for multiplayer. Nothing here touches the screen,
// the network or the clock: the host feeds in positions and actions and calls step().
//
// A player never receives another team's positions. viewFor() builds exactly what one player
// is allowed to know: their own state, their team, and how close the nearest enemy is.
import { dist, bearing, move, distToSeg, segHit, clamp } from "./geo.js";
import { makeField, inField, edgeDist, territoryAt, randomPoint, edgePoint } from "./field.js";
import { rnd, hash, hashStr, weighted } from "./rng.js";
import { RULES, LOOT, ITEMS, WARN_BANDS, DIFFICULTY, classStats } from "./catalog.js";
import { stepBots } from "./bots.js";

const HOLD_R = 9;          // "stay put" means staying within this many metres
const EDGE_SLACK = 3;      // GPS wobble allowed past the boundary
const BOT_NAMES = ["Bramble", "Wick", "Thistle", "Mote", "Quill", "Fennel", "Rook", "Sable", "Pike", "Juno", "Cinder", "Vesper", "Marrow", "Tansy", "Flint", "Oriel"];

export function createGame(cfg) {
  const mode = cfg.mode === "zombie" ? "zombie" : "ctf";
  const rules = { ...RULES[mode], ...(cfg.rules || {}) };
  const spec = { ...cfg.field, teams: mode === "zombie" ? 0 : clamp(cfg.field.teams || 2, 2, 4) };
  return {
    mode, theme: cfg.theme || (mode === "zombie" ? "waste" : "realm"),
    rules, field: makeField(spec),
    diff: DIFFICULTY[cfg.diff] ? cfg.diff : "normal", solo: !!cfg.solo,
    rs: (cfg.seed ?? 1) >>> 0,
    t: 0, phase: "lobby", cd: 0, holdT: 0,
    timeLeft: mode === "ctf" ? rules.timeLimit : rules.surviveTime,
    players: {}, order: [], flags: [], items: [], fences: [], bombs: [], decoys: [],
    score: [], winner: null, nid: 1, out: {}, dripT: 0, growT: 0, crates: 0, cratesFound: 0, bots: 0,
  };
}

export function addPlayer(g, s) {
  const c = classStats(s.cls);
  const p = {
    id: s.id, name: s.name || "Player", team: s.team ?? 0, cls: s.cls || "guard", look: s.look || null, bot: !!s.bot,
    x: s.x ?? 0, y: s.y ?? 0, px: s.x ?? 0, py: s.y ?? 0, heading: 0, acc: 0, hasPos: !!s.bot,
    st: "active", hp: c.hp, maxHp: c.hp, zone: -1,
    jailT: 0, respT: 0, stunT: 0, stunAt: null, safeT: 0, oobT: 0, fenceSafe: 0,
    cool: 0, cloakT: 0, shieldT: 0, radarT: 0, bittenT: 0,
    inv: {}, carrying: -1, fenceA: null, inJail: false, inBase: false, known: {}, nag: {},
    stats: { tags: 0, caught: 0, caps: 0, grabs: 0, returns: 0, items: 0, dist: 0, hits: 0, downs: 0, bites: 0, crates: 0, stuns: 0, fences: 0, survived: 0 },
    ai: s.bot ? { role: s.role || "def" } : null,
  };
  g.players[p.id] = p;
  g.order.push(p.id);
  g.out[p.id] = [];
  return p;
}
export function addBot(g, team, role, at) {
  const id = "bot" + ++g.bots;
  const cls = ["guard", "scout", "shadow", "tinker", "striker"][Math.floor(rnd(g) * 5)];
  const look = { skin: Math.floor(rnd(g) * 5), hair: Math.floor(rnd(g) * 5), hairC: Math.floor(rnd(g) * 6), fit: Math.floor(rnd(g) * 6) };
  return addPlayer(g, { id, name: BOT_NAMES[(g.bots - 1) % BOT_NAMES.length], team, cls, look, bot: true, role, x: at?.x, y: at?.y });
}
export function removePlayer(g, id) {
  const p = g.players[id];
  if (!p) return;
  dropFlag(g, p);
  delete g.players[id];
  delete g.out[id];
  g.order = g.order.filter((x) => x !== id);
}

export function startGame(g, countdown = 5) {
  const f = g.field, r = g.rules, rand = () => rnd(g);
  g.phase = "countdown";
  g.cd = countdown;
  g.score = Array(Math.max(2, f.teams)).fill(0);
  if (g.mode === "ctf") {
    g.flags = f.bases.map((b, k) => ({ team: k, x: b.x, y: b.y, state: "home", carrier: null, dropT: 0 }));
    for (const p of list(g)) if (p.bot) Object.assign(p, jitter(g, f.bases[p.team], 6));
    if (r.depth === "deep") for (let i = itemTarget(g); i > 0; i--) spawnItem(g);
  } else {
    g.holdT = r.headStart + countdown;
    for (const p of list(g)) if (p.bot) Object.assign(p, p.team === 1 ? edgePoint(f, rand, 4) : jitter(g, { x: 0, y: 0 }, 10));
    g.crates = r.crates;
    for (let i = 0; i < r.crates; i++) spawnItem(g, "crate");
    for (let i = itemTarget(g); i > 0; i--) spawnItem(g);
  }
  for (const p of list(g)) { p.px = p.x; p.py = p.y; }
}

const list = (g) => g.order.map((id) => g.players[id]);
const jitter = (g, c, r) => move(c, rnd(g) * 360, rnd(g) * r);
const itemTarget = (g) => clamp(Math.round(g.field.area / 900), 8, 36);
const deep = (g) => g.rules.depth === "deep";

function spawnItem(g, kind) {
  const f = g.field;
  let p;
  for (let i = 0; i < 30; i++) {
    p = randomPoint(f, () => rnd(g), 5);
    if (!f.bases.some((b) => dist(b, p) < 12) || f.teams === 0) break;
  }
  const it = { id: g.nid++, kind: kind || weighted(rnd(g), LOOT[g.mode]), x: p.x, y: p.y };
  g.items.push(it);
  return it;
}

// ---- messages to players ----------------------------------------------------------------
export function say(g, id, k, d) {
  if (g.out[id]) g.out[id].push(d ? { k, ...d } : { k });
}
function sayTeam(g, team, k, d, except) {
  for (const p of list(g)) if (p.team === team && p.id !== except) say(g, p.id, k, d);
}
function sayAll(g, k, d) {
  for (const id of g.order) say(g, id, k, d);
}
// The same reminder at most once every `every` seconds.
function nag(g, p, k, every, d) {
  if ((p.nag[k] ?? -1e9) + every > g.t) return;
  p.nag[k] = g.t;
  say(g, p.id, k, d);
}
export function drain(g, id) {
  const o = g.out[id] || [];
  g.out[id] = [];
  return o;
}

// ---- positions and actions --------------------------------------------------------------
export function setPos(g, id, x, y, heading, acc) {
  const p = g.players[id];
  if (!p || !Number.isFinite(x) || !Number.isFinite(y)) return;
  if (!p.hasPos) { p.px = x; p.py = y; }
  p.x = x; p.y = y; p.hasPos = true;
  if (Number.isFinite(heading)) p.heading = heading;
  p.acc = Number.isFinite(acc) ? acc : 0;
}

export function canAct(g, p) {
  return p.st === "active" && p.stunT <= 0 && p.hasPos && !(g.mode === "zombie" && p.team === 1 && g.holdT > 0);
}

export function act(g, id, a) {
  const p = g.players[id];
  if (!p || g.phase !== "play" || !a) return;
  if (a.t === "fence_cancel") { p.fenceA = null; return; }
  if (!canAct(g, p)) return nag(g, p, "cant_act", 3);
  if (a.t === "pickup") return pickup(g, p, a.id);
  if (a.t === "use") return useItem(g, p, a);
  if (a.t === "attack") return attack(g, p);
}

function pickup(g, p, itemId) {
  if (g.mode === "zombie" && p.team === 1) return;
  const i = g.items.findIndex((it) => it.id === itemId);
  if (i < 0) return;
  const it = g.items[i];
  if (dist(p, it) > g.rules.pickR + 2) return say(g, p.id, "too_far");
  if (it.kind === "crate") {
    g.items.splice(i, 1);
    g.cratesFound++;
    g.timeLeft = Math.max(1, g.timeLeft - g.rules.crateBonus);
    p.stats.crates++;
    return sayAll(g, "crate", { name: p.name, n: g.cratesFound, of: g.crates, s: g.rules.crateBonus });
  }
  const held = Object.values(p.inv).reduce((a, b) => a + b, 0);
  if (held >= classStats(p.cls).carry) return say(g, p.id, "full");
  g.items.splice(i, 1);
  p.inv[it.kind] = (p.inv[it.kind] || 0) + 1;
  p.stats.items++;
  say(g, p.id, "got", { kind: it.kind });
}

function spend(p, kind, n = 1) {
  p.inv[kind] -= n;
  if (p.inv[kind] <= 0) delete p.inv[kind];
}

function useItem(g, p, a) {
  const r = g.rules, kind = a.kind, c = classStats(p.cls);
  if (!ITEMS[kind] || !(p.inv[kind] > 0)) return;
  if (kind === "bomb") {
    const at = move(p, Number.isFinite(a.brg) ? a.brg : p.heading, clamp(a.range || 15, 5, 35));
    const b = { id: g.nid++, x: at.x, y: at.y, t: r.bombFuse, by: p.id, team: p.team, r: r.bombR * c.craft };
    g.bombs.push(b);
    spend(p, kind);
    say(g, p.id, "thrown", { s: r.bombFuse });
    for (const e of list(g)) if (e.team !== p.team && e.hasPos && dist(e, b) <= b.r + 4) say(g, e.id, "incoming", { s: r.bombFuse });
  } else if (kind === "wire") {
    const need = Math.max(1, Math.round(r.fenceWire / c.craft));
    if (p.inv.wire < need) return say(g, p.id, "need_wire", { have: p.inv.wire, need });
    if (!p.fenceA) { p.fenceA = { x: p.x, y: p.y }; return say(g, p.id, "post_a", { max: r.fenceMax }); }
    const d = dist(p.fenceA, p);
    if (d < 4) return say(g, p.id, "fence_short");
    if (d > r.fenceMax) return say(g, p.id, "fence_long", { max: r.fenceMax, d: Math.round(d) });
    g.fences.push({ id: g.nid++, a: p.fenceA, b: { x: p.x, y: p.y }, team: p.team, by: p.id, hp: 3 });
    p.fenceA = null;
    spend(p, kind, need);
    p.stats.fences++;
    say(g, p.id, "fence_built", { d: Math.round(d) });
    sayTeam(g, p.team, "mate_fence", { name: p.name }, p.id);
  } else if (kind === "cutters") {
    let best = null, bd = 10;
    for (const fc of g.fences) {
      if (fc.team === p.team) continue;
      const d = distToSeg(p, fc.a, fc.b);
      if (d <= bd) { bd = d; best = fc; }
    }
    if (!best) return say(g, p.id, "no_fence");
    g.fences = g.fences.filter((x) => x !== best);
    spend(p, kind);
    say(g, p.id, "fence_cut");
    sayTeam(g, best.team, "fence_lost");
  } else if (kind === "medkit") {
    if (p.hp >= p.maxHp) return say(g, p.id, "full_hp");
    p.hp = Math.min(p.maxHp, p.hp + p.maxHp * 0.5);
    spend(p, kind);
    say(g, p.id, "healed");
  } else if (kind === "shield") {
    p.shieldT = 60; spend(p, kind); say(g, p.id, "shield_on", { s: 60 });
  } else if (kind === "cloak") {
    p.cloakT = 45; spend(p, kind); say(g, p.id, "cloak_on", { s: 45 });
  } else if (kind === "radar") {
    p.radarT = 10; spend(p, kind); say(g, p.id, "radar_on", { s: 10 });
  } else if (kind === "decoy") {
    g.decoys.push({ id: g.nid++, x: p.x, y: p.y, team: p.team, t: 60 });
    spend(p, kind); say(g, p.id, "decoy_on", { s: 60 });
  } else if (kind === "antidote") {
    if (p.bittenT <= 0) return say(g, p.id, "not_bitten");
    p.bittenT = 0; p.safeT = 20; spend(p, kind);
    say(g, p.id, "cured");
    sayTeam(g, p.team, "mate_cured", { name: p.name }, p.id);
  }
}

function attack(g, p) {
  const r = g.rules, c = classStats(p.cls);
  if (p.cool > 0) return;
  if (g.mode === "zombie") {
    if (p.team !== 0) return;
    let n = 0;
    for (const z of list(g)) if (z.team === 1 && z.hasPos && dist(z, p) <= r.shoveR) { stun(g, z, r.shoveStun * c.power, "shove"); n++; }
    p.cool = n ? r.shoveCool / (p.cls === "striker" ? 1.3 : 1) : 5;
    p.stats.stuns += n;
    return say(g, p.id, n ? "shoved" : "shove_miss", { n });
  }
  if (!deep(g)) return;
  const e = nearestEnemy(g, p, r.battleR);
  if (!e) return nag(g, p, "no_target", 3);
  const d = dist(p, e);
  const dmg = Math.round(r.strike * c.power * (1 - 0.4 * (d / r.battleR)));
  p.cool = r.strikeCool * (p.cls === "striker" ? 0.75 : 1);
  if (absorb(g, e)) return say(g, p.id, "blocked", { name: e.name });
  p.stats.hits++;
  say(g, p.id, "hit", { dmg, name: e.name });
  say(g, e.id, "struck", { dmg, name: p.name });
  hurt(g, e, dmg, p);
}

function nearestEnemy(g, p, range) {
  let best = null, bd = range;
  for (const e of list(g)) {
    if (e.team === p.team || e.st !== "active" || !e.hasPos) continue;
    const d = dist(p, e);
    if (d <= bd) { bd = d; best = e; }
  }
  return best;
}

// ---- things that happen to players ------------------------------------------------------
function absorb(g, p) {
  if (p.shieldT <= 0) return false;
  p.shieldT = 0;
  p.safeT = Math.max(p.safeT, 6);
  say(g, p.id, "shield_broke");
  return true;
}
function stun(g, p, secs, why) {
  p.stunT = Math.max(p.stunT, secs);
  p.stunAt = { x: p.x, y: p.y };
  say(g, p.id, "stunned", { s: Math.round(secs), why });
}
function hurt(g, p, dmg, by) {
  if (!deep(g) || g.mode !== "ctf" || p.st !== "active") return;
  p.hp -= dmg;
  if (p.hp <= 0) down(g, p, by);
}
function dropFlag(g, p) {
  if (p.carrying < 0) return;
  const fl = g.flags[p.carrying];
  p.carrying = -1;
  if (!fl) return;
  fl.carrier = null;
  if (g.rules.flagDrop === "stay") {
    fl.state = "dropped"; fl.x = p.x; fl.y = p.y; fl.dropT = g.rules.flagReturnT;
    sayAll(g, "flag_dropped", { team: fl.team });
  } else sendFlagHome(g, fl, null);
}
function sendFlagHome(g, fl, by) {
  const b = g.field.bases[fl.team];
  fl.state = "home"; fl.x = b.x; fl.y = b.y; fl.carrier = null;
  if (by) by.stats.returns++;
  sayAll(g, "flag_home", { team: fl.team, name: by?.name });
}
function capture(g, p, why, by) {
  const r = g.rules;
  dropFlag(g, p);
  p.stats.caught++;
  p.fenceA = null;
  if (by) { by.stats.tags++; say(g, by.id, "you_tagged", { name: p.name }); }
  if (r.capture === "jail" || why === "oob") { p.st = "captured"; p.jailT = r.jailTime; p.inJail = false; }
  else { p.st = "downed"; p.respT = r.respawnTime; p.inBase = false; p.hp = 0; }
  say(g, p.id, "captured", { why, by: by?.name, to: p.st === "captured" ? "jail" : "home", s: p.st === "captured" ? r.jailTime : r.respawnTime });
  sayTeam(g, p.team, "mate_captured", { name: p.name }, p.id);
}
function down(g, p, by) {
  dropFlag(g, p);
  p.st = "downed"; p.hp = 0; p.respT = g.rules.respawnTime; p.inBase = false; p.fenceA = null;
  if (by) { by.stats.downs++; say(g, by.id, "you_downed", { name: p.name }); }
  say(g, p.id, "downed", { by: by?.name, s: g.rules.respawnTime });
  sayTeam(g, p.team, "mate_down", { name: p.name }, p.id);
}
function release(g, p, why) {
  p.st = "active"; p.jailT = 0; p.inJail = false; p.safeT = g.rules.safeTime;
  say(g, p.id, "freed", { why, s: g.rules.safeTime });
}

// ---- the clock --------------------------------------------------------------------------
export function step(g, dt) {
  g.t += dt;
  if (g.phase === "countdown") {
    g.cd -= dt;
    if (g.holdT > 0) g.holdT -= dt;
    if (g.cd <= 0) { g.phase = "play"; sayAll(g, "go"); }
    return;
  }
  if (g.phase !== "play") return;
  g.timeLeft -= dt;
  if (g.holdT > 0) { g.holdT -= dt; if (g.holdT <= 0) sayAll(g, "released"); }
  stepBots(g, dt, act);
  const ps = list(g);
  for (const p of ps) tick(g, p, dt);
  stepFences(g, ps);
  stepBombs(g, ps, dt);
  for (const d of g.decoys) d.t -= dt;
  g.decoys = g.decoys.filter((d) => d.t > 0);
  if (g.mode === "ctf") stepCtf(g, ps, dt); else stepZombie(g, ps, dt);
  if (deep(g)) {
    g.dripT += dt;
    if (g.dripT >= 40) { g.dripT = 0; if (g.items.filter((i) => i.kind !== "crate").length < itemTarget(g)) spawnItem(g); }
  }
  for (const p of list(g)) { p.px = p.x; p.py = p.y; }
  checkEnd(g);
}

function tick(g, p, dt) {
  if (!p.hasPos) return;
  const f = g.field, r = g.rules;
  const moved = Math.hypot(p.x - p.px, p.y - p.py);
  if (moved < 50) p.stats.dist += moved;
  for (const k of ["safeT", "cool", "cloakT", "shieldT", "radarT", "fenceSafe"]) if (p[k] > 0) p[k] = Math.max(0, p[k] - dt);
  p.zone = territoryAt(f, p);

  if (p.stunT > 0) {
    if (!p.stunAt || dist(p, p.stunAt) <= HOLD_R) {
      p.stunT -= dt;
      if (p.stunT <= 0) { p.stunT = 0; p.stunAt = null; say(g, p.id, "recovered"); }
    } else nag(g, p, "hold_still", 5);
  }
  if (p.st === "active") {
    const inside = p.zone >= 0 || edgeDist(f, p) < EDGE_SLACK;
    if (inside) p.oobT = 0;
    else {
      if (p.oobT === 0) say(g, p.id, "oob_warn", { s: r.oobGrace });
      p.oobT += dt;
      if (p.oobT >= r.oobGrace) {
        p.oobT = 0;
        if (g.mode === "ctf") capture(g, p, "oob");
        else if (p.team === 0) bite(g, p, null, true);
        else stun(g, p, 10, "oob");
      }
    }
  }
  if (p.st === "captured") {
    const inJ = dist(p, f.jail) <= f.jail.r + EDGE_SLACK;
    if (inJ && !p.inJail) say(g, p.id, "jail_in", { s: Math.ceil(p.jailT) });
    p.inJail = inJ;
    if (inJ) { p.jailT -= dt; if (p.jailT <= 0) release(g, p, "served"); }
  }
  if (p.st === "downed") {
    const home = dist(p, f.bases[p.team]) <= r.baseR;
    if (home && !p.inBase) say(g, p.id, "respawning", { s: Math.ceil(p.respT) });
    p.inBase = home;
    if (home) {
      p.respT -= dt;
      if (p.respT <= 0) { p.st = "active"; p.hp = p.maxHp; p.safeT = 5; say(g, p.id, "respawned"); }
    }
  }
}

function stepFences(g, ps) {
  if (!g.fences.length) return;
  for (const p of ps) {
    if (!p.hasPos || p.fenceSafe > 0 || p.st !== "active") continue;
    const a = { x: p.px, y: p.py };
    const len = dist(a, p);
    if (len === 0 || len > 40) continue;
    for (const fc of g.fences) {
      if (fc.team === p.team || fc.hp <= 0 || !segHit(a, p, fc.a, fc.b)) continue;
      p.fenceSafe = 6;
      p.known[fc.id] = 1;
      fc.hp--;
      sayTeam(g, fc.team, "fence_trip");
      if (!absorb(g, p)) { stun(g, p, g.rules.fenceStun, "fence"); hurt(g, p, g.rules.fenceDmg, null); }
      break;
    }
  }
  if (g.fences.some((fc) => fc.hp <= 0)) {
    for (const fc of g.fences) if (fc.hp <= 0) sayTeam(g, fc.team, "fence_lost");
    g.fences = g.fences.filter((fc) => fc.hp > 0);
  }
}

function stepBombs(g, ps, dt) {
  if (!g.bombs.length) return;
  for (const b of g.bombs) {
    b.t -= dt;
    if (b.t > 0) continue;
    const by = g.players[b.by];
    let hits = 0;
    for (const v of ps) {
      if (v.team === b.team || !v.hasPos || v.st !== "active" || dist(v, b) > b.r) continue;
      if (absorb(g, v)) continue;
      hits++;
      stun(g, v, g.rules.bombStun, "blast");
      hurt(g, v, g.rules.bombDmg, by);
    }
    if (by) { by.stats.stuns += hits; say(g, by.id, "bomb_result", { hits }); }
    for (const v of ps) if (v.hasPos && dist(v, b) < 90) say(g, v.id, "boom", { x: b.x, y: b.y, r: b.r });
  }
  g.bombs = g.bombs.filter((b) => b.t > 0);
}

// ---- Capture the Flag -------------------------------------------------------------------
function stepCtf(g, ps, dt) {
  const f = g.field, r = g.rules;
  for (const fl of g.flags) {
    if (fl.state === "carried") {
      const c = g.players[fl.carrier];
      if (!c || c.st !== "active") { if (c) dropFlag(g, c); else sendFlagHome(g, fl, null); continue; }
      fl.x = c.x; fl.y = c.y;
      if (dist(c, f.bases[c.team]) <= r.baseR) {
        g.score[c.team]++;
        c.stats.caps++;
        c.carrying = -1;
        const b = f.bases[fl.team];
        fl.state = "home"; fl.x = b.x; fl.y = b.y; fl.carrier = null;
        sayAll(g, "score", { team: c.team, name: c.name, flag: fl.team, n: g.score[c.team] });
        if (g.score[c.team] >= r.capsToWin) return end(g, c.team);
      }
      continue;
    }
    if (fl.state === "dropped") {
      fl.dropT -= dt;
      if (fl.dropT <= 0) { sendFlagHome(g, fl, null); continue; }
    }
    for (const q of ps) {
      if (!canAct(g, q) || q.safeT > 0 || dist(q, fl) > r.grabR) continue;
      if (q.team === fl.team) {
        if (fl.state === "dropped") { sendFlagHome(g, fl, q); break; }
      } else if (q.carrying < 0) {
        fl.state = "carried"; fl.carrier = q.id; q.carrying = fl.team; q.stats.grabs++;
        sayAll(g, "flag_taken", { team: fl.team, by: q.team, name: q.name });
        break;
      }
    }
  }
  // Tagging: a defender standing on their own land captures any intruder who comes within reach.
  for (const d of ps) {
    if (!canAct(g, d) || d.zone !== d.team || d.safeT > 0) continue;
    const reach = r.tagR + classStats(d.cls).reach;
    for (const i of ps) {
      if (i.team === d.team || i.st !== "active" || !i.hasPos || i.zone !== d.team || i.safeT > 0) continue;
      if (dist(d, i) > reach) continue;
      if (!absorb(g, i)) capture(g, i, "tag", d);
    }
  }
  if (r.jailbreak) {
    for (const q of ps) {
      if (!canAct(g, q) || dist(q, f.jail) > f.jail.r) continue;
      for (const m of ps) if (m.team === q.team && m.st === "captured" && m.inJail) { release(g, m, "jailbreak"); say(g, q.id, "you_freed", { name: m.name }); }
    }
  }
  if (deep(g)) {
    for (const p of ps) {
      if (p.st !== "active" || !p.hasPos) continue;
      let hot = 0;
      if (p.zone >= 0 && p.zone !== p.team && p.safeT <= 0) {
        if (dist(p, f.bases[p.zone]) <= r.turretR) hot = r.turretDps;
        for (const e of ps) if (e.team === p.zone && canAct(g, e) && dist(e, p) <= r.battleR) { hot = r.turfDps; break; }
      }
      if (hot) {
        if (!p.underFire) say(g, p.id, "under_fire");
        p.underFire = true;
        hurt(g, p, hot * dt, null);
      } else {
        p.underFire = false;
        if (p.zone === p.team && p.hp < p.maxHp) p.hp = Math.min(p.maxHp, p.hp + 2 * dt);
      }
    }
  }
}

// ---- Zombie Apocalypse ------------------------------------------------------------------
// Team 0 are survivors, team 1 are the hunters. A turned survivor switches to team 1.
function stepZombie(g, ps, dt) {
  const r = g.rules;
  for (const z of ps) {
    if (z.team !== 1 || !canAct(g, z)) continue;
    for (const s of ps) {
      if (s.team !== 0 || s.st !== "active" || !s.hasPos || s.safeT > 0) continue;
      if (dist(z, s) <= r.biteR) bite(g, s, z);
    }
  }
  for (const s of ps) {
    if (s.team !== 0 || s.bittenT <= 0) continue;
    s.bittenT -= dt;
    if (s.bittenT <= 0) turn(g, s);
  }
  const grow = DIFFICULTY[g.diff].grow;
  if (g.solo && grow > 0 && g.holdT <= 0) {
    g.growT += dt;
    if (g.growT >= grow && ps.filter((p) => p.team === 1).length < 14) {
      g.growT = 0;
      const b = addBot(g, 1, "zombie", edgePoint(g.field, () => rnd(g), 4));
      b.px = b.x; b.py = b.y;
      sayAll(g, "horde_grows");
    }
  }
}
function bite(g, s, z, forced) {
  if (!forced && absorb(g, s)) return;
  if (z) z.stats.bites++;
  if (g.rules.infect === "instant" || s.bittenT > 0) return turn(g, s, z);
  s.bittenT = g.rules.infectTime;
  s.safeT = g.rules.safeTime;
  say(g, s.id, "bitten", { s: g.rules.infectTime, by: z?.name, oob: !!forced });
  if (z) say(g, z.id, "you_bit", { name: s.name });
  sayTeam(g, 0, "mate_bitten", { name: s.name }, s.id);
}
function turn(g, s, z) {
  s.team = 1; s.bittenT = 0; s.stunT = 4; s.stunAt = null; s.inv = {}; s.fenceA = null;
  s.stats.survived = Math.round(g.t);
  s.turned = true;
  if (s.ai) s.ai = { role: "zombie" };
  if (z) say(g, z.id, "you_turned", { name: s.name });
  sayAll(g, "turned", { name: s.name, id: s.id });
}

function checkEnd(g) {
  if (g.phase !== "play") return;
  if (g.mode === "zombie") {
    if (!list(g).some((p) => p.team === 0)) return end(g, 1);
    if (g.timeLeft <= 0) return end(g, 0);
  } else if (g.timeLeft <= 0) {
    const top = Math.max(...g.score);
    const leaders = g.score.map((s, k) => (s === top ? k : -1)).filter((k) => k >= 0 && k < g.field.teams);
    end(g, leaders.length === 1 ? leaders[0] : -1);
  }
}
export function end(g, winner) {
  if (g.phase === "over") return;
  g.phase = "over";
  g.winner = winner;
  for (const p of list(g)) if (g.mode === "zombie" && !p.turned && p.team === 0) p.stats.survived = Math.round(g.t);
  sayAll(g, "over", { winner });
}

// ---- what one player is allowed to know -------------------------------------------------
export function threatBand(g, p) {
  if (!p.hasPos) return 0;
  const mySenses = classStats(p.cls).senses;
  let band = 0;
  const feel = (d, k) => {
    for (let b = 3; b >= 1; b--) if (d <= WARN_BANDS[b - 1] * k) { band = Math.max(band, b); break; }
  };
  for (const e of list(g)) {
    if (e.team === p.team || !e.hasPos || e.st !== "active") continue;
    feel(dist(p, e), mySenses * classStats(e.cls).loud * (e.cloakT > 0 ? 0.15 : 1));
  }
  for (const d of g.decoys) if (d.team !== p.team) feel(dist(p, d), mySenses);
  return band;
}

const r1 = (n) => Math.round(n * 10) / 10;

export function viewFor(g, id) {
  const p = g.players[id];
  if (!p) return null;
  const f = g.field, r = g.rules;
  const v = {
    t: r1(g.t), phase: g.phase, mode: g.mode, cd: Math.ceil(g.cd), timeLeft: Math.max(0, Math.ceil(g.timeLeft)),
    hold: Math.max(0, Math.ceil(g.holdT)), score: g.score, winner: g.winner,
    me: {
      id: p.id, name: p.name, team: p.team, cls: p.cls, st: p.st, x: r1(p.x), y: r1(p.y), zone: p.zone,
      hp: Math.max(0, Math.round(p.hp)), maxHp: p.maxHp,
      jailT: Math.ceil(p.jailT), respT: Math.ceil(p.respT), stunT: Math.ceil(p.stunT), stunAt: p.stunAt,
      safeT: Math.ceil(p.safeT), oob: p.oobT > 0 ? Math.ceil(r.oobGrace - p.oobT) : 0,
      cool: r1(p.cool), cloakT: Math.ceil(p.cloakT), shieldT: Math.ceil(p.shieldT), radarT: Math.ceil(p.radarT),
      bittenT: Math.ceil(p.bittenT), inv: p.inv, carrying: p.carrying, fenceA: p.fenceA,
      inJail: p.inJail, inBase: p.inBase, underFire: !!p.underFire, turned: !!p.turned,
    },
    threat: g.phase === "play" ? threatBand(g, p) : 0,
    mates: [], flags: [], scan: [], fences: [], pings: [], bombs: [], decoys: [],
  };
  if (r.matesOnMap) {
    for (const m of list(g)) {
      if (m.id === p.id || m.team !== p.team || !m.hasPos) continue;
      v.mates.push({ id: m.id, name: m.name, x: r1(m.x), y: r1(m.y), st: m.st, cls: m.cls, look: m.look, carrying: m.carrying, bot: m.bot, stun: m.stunT > 0 });
    }
  }
  for (const fl of g.flags) {
    const c = fl.carrier ? g.players[fl.carrier] : null;
    const seen = fl.state !== "carried" || (c && c.team === p.team) || fl.carrier === p.id;
    v.flags.push({ team: fl.team, state: fl.state, mine: fl.carrier === p.id, x: seen ? r1(fl.x) : null, y: seen ? r1(fl.y) : null, by: c ? c.team : -1 });
  }
  if (g.phase === "play" && p.hasPos && !(g.mode === "zombie" && p.team === 1)) {
    const R = r.scanR * classStats(p.cls).senses;
    const who = hashStr(String(p.id));
    for (const it of g.items) {
      const d = dist(p, it);
      if (d > R) continue;
      const amp = d <= 10 ? 0 : Math.min(30, (d - 10) * 0.5);
      const wob = (hash(it.id, who, Math.floor(g.t / 4)) / 4294967296 - 0.5) * 2 * amp;
      const known = d <= 22;
      v.scan.push({ id: it.id, brg: Math.round((bearing(p, it) + wob + 360) % 360), sig: r1(1 - d / R), near: d <= r.pickR + 2, kind: known ? it.kind : null, m: known ? Math.round(d) : null, x: known ? r1(it.x) : null, y: known ? r1(it.y) : null });
    }
  }
  const sharp = p.inv.cutters > 0;
  for (const fc of g.fences) {
    const mine = fc.team === p.team;
    if (mine || p.known[fc.id] || (sharp && distToSeg(p, fc.a, fc.b) <= 14)) v.fences.push({ id: fc.id, a: fc.a, b: fc.b, mine, hp: fc.hp });
  }
  if (p.radarT > 0) for (const e of list(g)) if (e.team !== p.team && e.hasPos && e.st === "active" && dist(e, p) <= 150) v.pings.push({ x: r1(e.x), y: r1(e.y) });
  for (const b of g.bombs) if (b.team === p.team || dist(p, b) <= b.r + 6) v.bombs.push({ x: r1(b.x), y: r1(b.y), r: r1(b.r), t: r1(b.t), mine: b.team === p.team });
  for (const d of g.decoys) if (d.team === p.team) v.decoys.push({ x: r1(d.x), y: r1(d.y), t: Math.ceil(d.t) });
  if (g.mode === "ctf" && deep(g) && p.st === "active") {
    const e = nearestEnemy(g, p, r.battleR);
    if (e) v.foe = { name: e.name, hp: Math.round((e.hp / e.maxHp) * 100) };
  }
  if (g.mode === "zombie") {
    let s = 0, z = 0;
    for (const q of list(g)) q.team === 0 ? s++ : z++;
    v.count = { survivors: s, hunters: z, crates: g.cratesFound, of: g.crates };
    if (p.team === 0) {
      let n = 0;
      for (const q of list(g)) if (q.team === 1 && q.hasPos && dist(q, p) <= r.shoveR) n++;
      v.inReach = n;
    }
  }
  if (g.phase === "over") {
    // A survivor who was turned has lost, whoever wins in the end.
    const won = g.mode === "zombie" ? !p.turned && g.winner === p.team : g.winner === p.team;
    v.result = { won, draw: g.winner === -1, turned: !!p.turned, stats: p.stats, t: Math.round(g.t) };
  }
  v.ev = drain(g, id);
  return v;
}

// What every player may know before the game starts: the field and the rules.
export function publicSetup(g) {
  return { mode: g.mode, theme: g.theme, rules: g.rules, field: g.field, diff: g.diff, solo: g.solo };
}
