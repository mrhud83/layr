// Computer-controlled players. They walk the real field at a human pace and follow the same
// rules as people: they get tagged, jailed, stunned and shocked like anyone else.
import { dist, bearing, move } from "./geo.js";
import { clampToField, randomPoint, territoryAt } from "./field.js";
import { rnd } from "./rng.js";
import { DIFFICULTY, classStats } from "./catalog.js";

export function stepBots(g, dt, act) {
  const D = DIFFICULTY[g.diff] || DIFFICULTY.normal;
  for (const id of g.order.slice()) {
    const b = g.players[id];
    if (!b || !b.bot || b.stunT > 0) continue;
    if (g.mode === "ctf") ctfBot(g, b, D, dt, act);
    else if (b.team === 1) hunterBot(g, b, D, dt);
    else survivorBot(g, b, D, dt, act);
  }
}

// Walk towards a point. Returns true on arrival.
function walk(g, b, to, speed, dt) {
  const d = dist(b, to);
  if (d < 0.05) return true;
  const h = bearing(b, to);
  const n = clampToField(g.field, move(b, h, Math.min(d, speed * dt)), 1);
  b.heading = h;
  b.x = n.x; b.y = n.y;
  return d - speed * dt < 1.5;
}
// Can this bot notice that player from here?
function notices(b, e, range) {
  return dist(b, e) <= range * classStats(e.cls).loud * (e.cloakT > 0 ? 0.2 : 1);
}
function wander(g, b, speed, dt, around, radius) {
  const ai = b.ai;
  ai.wpT = (ai.wpT || 0) - dt;
  if (!ai.wp || ai.wpT <= 0) {
    ai.wp = around ? clampToField(g.field, move(around, rnd(g) * 360, 6 + rnd(g) * radius), 3) : randomPoint(g.field, () => rnd(g), 4);
    ai.wpT = 6 + rnd(g) * 9;
  }
  if (walk(g, b, ai.wp, speed, dt)) ai.wp = null;
}

function ctfBot(g, b, D, dt, act) {
  const f = g.field, r = g.rules, ai = b.ai;
  if (b.st === "captured") { ai.flank = null; return void walk(g, b, f.jail, D.speed * 1.1, dt); }
  if (b.st === "downed") { ai.flank = null; return void walk(g, b, f.bases[b.team], D.speed * 1.1, dt); }
  const foes = g.order.map((id) => g.players[id]).filter((e) => e.team !== b.team && e.st === "active" && e.hasPos);
  if (r.depth === "deep" && D.strike > 0 && b.cool <= 0 && foes.some((e) => dist(e, b) <= r.battleR) && rnd(g) < D.strike * dt) act(g, b.id, { t: "attack" });
  if (b.carrying >= 0) return void walk(g, b, f.bases[b.team], D.speed * 1.05, dt);

  const defend = () => {
    let tgt = null, bd = Infinity;
    for (const e of foes) {
      if (territoryAt(f, e) !== b.team) continue;
      if (!notices(b, e, D.detect) && !(e.carrying === b.team && notices(b, e, D.detect * 1.6))) continue;
      const d = dist(b, e);
      if (d < bd) { bd = d; tgt = e; }
    }
    if (!tgt) for (const d of g.decoys) if (d.team !== b.team && territoryAt(f, d) === b.team && dist(b, d) <= D.detect) tgt = d;
    if (tgt) {
      // A moment of "was that someone?" before giving chase; shorter on harder settings.
      ai.alert = (ai.alert || 0) + dt;
      if (ai.alert >= D.react) { ai.wp = null; return void walk(g, b, tgt, D.speed, dt); }
    } else ai.alert = Math.max(0, (ai.alert || 0) - dt * 0.5);
    wander(g, b, D.speed * 0.7, dt, f.bases[b.team], Math.min(f.w, f.h) * 0.3);
  };
  if (ai.role !== "att") return defend();

  if (ai.target == null || ai.target === b.team) {
    const others = [];
    for (let k = 0; k < f.teams; k++) if (k !== b.team) others.push(k);
    ai.target = others[Math.floor(rnd(g) * others.length)];
  }
  const fl = g.flags[ai.target];
  if (!fl || fl.state === "carried") return defend();
  if (!ai.flank) {
    // Come at the flag from one side instead of in a straight line.
    const d = dist(b, fl), h = bearing(b, fl);
    const side = rnd(g) < 0.5 ? -1 : 1;
    ai.flank = clampToField(f, move(move(b, h, d * 0.55), h + 90 * side, d * (0.15 + rnd(g) * 0.3)), 4);
    ai.flanked = false;
  }
  if (!ai.flanked) { if (walk(g, b, ai.flank, D.speed, dt)) ai.flanked = true; }
  else walk(g, b, fl, D.speed, dt);
}

function hunterBot(g, b, D, dt) {
  if (g.holdT > 0) return;
  const ai = b.ai;
  const prey = g.order.map((id) => g.players[id]).filter((e) => e.team === 0 && e.st === "active" && e.hasPos);
  let tgt = null, bd = Infinity;
  for (const e of prey) {
    if (!notices(b, e, D.detect)) continue;
    const d = dist(b, e);
    if (d < bd) { bd = d; tgt = e; }
  }
  for (const d of g.decoys) if (d.team === 0 && dist(b, d) <= D.detect * 1.3 && dist(b, d) < bd) { bd = dist(b, d); tgt = d; }
  if (tgt) { ai.wp = null; return void walk(g, b, tgt, D.speed * 1.1, dt); }
  // No scent: shamble about, and now and then drift towards where somebody is.
  ai.wpT = (ai.wpT || 0) - dt;
  if (!ai.wp || ai.wpT <= 0) {
    const sniff = prey.length && rnd(g) < D.strike * 0.6;
    const near = sniff ? prey[Math.floor(rnd(g) * prey.length)] : null;
    ai.wp = near ? clampToField(g.field, move(near, rnd(g) * 360, 15 + rnd(g) * 40), 3) : randomPoint(g.field, () => rnd(g), 4);
    ai.wpT = 8 + rnd(g) * 10;
  }
  if (walk(g, b, ai.wp, D.speed * 0.6, dt)) ai.wp = null;
}

function survivorBot(g, b, D, dt, act) {
  const hunters = g.order.map((id) => g.players[id]).filter((e) => e.team === 1 && e.hasPos && e.stunT <= 0);
  let z = null, bd = 40;
  for (const e of hunters) { const d = dist(b, e); if (d < bd) { bd = d; z = e; } }
  if (z) {
    if (bd <= g.rules.shoveR - 1 && b.cool <= 0) act(g, b.id, { t: "attack" });
    if (b.bittenT > 0 && b.inv.antidote) act(g, b.id, { t: "use", kind: "antidote" });
    let away = bearing(z, b);
    let to = clampToField(g.field, move(b, away, 14), 3);
    if (dist(to, b) < 6) to = clampToField(g.field, move(b, away + (b.ai.turn ||= rnd(g) < 0.5 ? 80 : -80), 14), 3);
    b.ai.wp = null;
    return void walk(g, b, to, 1.15, dt);
  }
  b.ai.turn = 0;
  let it = null, id = Infinity;
  for (const i of g.items) { const d = dist(b, i); if (d < id) { id = d; it = i; } }
  if (it && id <= g.rules.pickR) { act(g, b.id, { t: "pickup", id: it.id }); return; }
  if (it && id < 60) return void walk(g, b, it, 0.9, dt);
  wander(g, b, 0.8, dt);
}
