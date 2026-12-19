import { test } from "node:test";
import assert from "node:assert/strict";
import { createGame, addPlayer, addBot, startGame, step, setPos, act, viewFor, drain } from "../src/game.js";
import { makeField, territoryAt, inField, borderDist } from "../src/field.js";
import { toLocal, toLatLng, dist, segHit, angDiff } from "../src/geo.js";
import { cellThings, createWander, setWanderPos, stepWander, wanderView, wanderAct, dailyQuests } from "../src/wander.js";
import { levelFor, applyGame, newProfile } from "../src/progress.js";

const origin = { lat: 38.77, lng: -77.14 };
const fieldSpec = { origin, shape: "rect", w: 160, h: 100, rot: 90, teams: 2 }; // long axis east-west; team 0 holds the east
function newCtf(rules = {}, extra = {}) {
  const g = createGame({ mode: "ctf", field: fieldSpec, rules, seed: 7, ...extra });
  addPlayer(g, { id: "a", name: "Ann", team: 0, cls: "scout" });
  addPlayer(g, { id: "b", name: "Bo", team: 1, cls: "scout" });
  return g;
}
function run(g, secs, dt = 0.5) { for (let t = 0; t < secs; t += dt) step(g, dt); }
function go(g) { startGame(g, 1); run(g, 1.5); assert.equal(g.phase, "play"); }
const kinds = (g, id) => drain(g, id).map((e) => e.k);

test("geo: local metres round-trip and helpers", () => {
  const p = toLocal(origin, 38.771, -77.139);
  const back = toLatLng(origin, p.x, p.y);
  assert.ok(Math.abs(back.lat - 38.771) < 1e-9 && Math.abs(back.lng + 77.139) < 1e-9);
  assert.ok(Math.abs(p.y - 111.19) < 0.5);
  assert.equal(angDiff(350, 10), 20);
  assert.ok(segHit({ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 5, y: -5 }, { x: 5, y: 5 }));
  assert.ok(!segHit({ x: 0, y: 0 }, { x: 4, y: 0 }, { x: 5, y: -5 }, { x: 5, y: 5 }));
});

test("field: territories, bases and jail sit where they should", () => {
  const f = makeField(fieldSpec);
  assert.equal(territoryAt(f, { x: 40, y: 0 }), 0);
  assert.equal(territoryAt(f, { x: -40, y: 0 }), 1);
  assert.equal(territoryAt(f, { x: 100, y: 0 }), -1);
  assert.equal(territoryAt(f, f.bases[0]), 0);
  assert.equal(territoryAt(f, f.bases[1]), 1);
  assert.ok(inField(f, f.jail) && borderDist(f, f.jail) < 1);
  assert.ok(Math.abs(borderDist(f, { x: 12, y: 30 }) - 12) < 0.01);
  for (const teams of [3, 4]) {
    const g = makeField({ ...fieldSpec, teams });
    g.bases.forEach((b, k) => assert.equal(territoryAt(g, b), k));
  }
  const round = makeField({ ...fieldSpec, shape: "round", teams: 3 });
  round.bases.forEach((b, k) => assert.equal(territoryAt(round, b), k));
});

test("ctf: take the flag, carry it home, score", () => {
  const g = newCtf({ capsToWin: 1 });
  const f = g.field;
  setPos(g, "a", f.bases[0].x, f.bases[0].y); setPos(g, "b", f.bases[1].x, f.bases[1].y + 40);
  go(g);
  setPos(g, "a", f.bases[1].x + 3, f.bases[1].y); run(g, 1);
  assert.equal(g.players.a.carrying, 1);
  assert.equal(viewFor(g, "b").flags[1].x, null, "the other team must not see where its stolen flag is");
  setPos(g, "a", 10, 0); run(g, 1);
  setPos(g, "a", f.bases[0].x, f.bases[0].y); run(g, 1);
  assert.equal(g.score[0], 1);
  assert.equal(g.phase, "over");
  assert.equal(viewFor(g, "a").result.won, true);
  assert.equal(viewFor(g, "b").result.won, false);
});

test("ctf: an intruder is tagged, walks to jail, serves time, walks free", () => {
  const g = newCtf({ jailTime: 10 });
  const f = g.field;
  setPos(g, "a", 30, 0); setPos(g, "b", -30, 0);
  go(g);
  setPos(g, "a", -26, 0); run(g, 1);            // Ann steps onto Bo's land, 4 m from Bo
  assert.equal(g.players.a.st, "captured");
  assert.ok(kinds(g, "a").includes("captured"));
  run(g, 20);
  assert.equal(g.players.a.st, "captured", "the clock only runs inside the jail");
  setPos(g, "a", f.jail.x, f.jail.y); run(g, 5);
  assert.equal(g.players.a.st, "captured");
  run(g, 6);
  assert.equal(g.players.a.st, "active");
  assert.ok(g.players.a.safeT > 0);
});

test("ctf: nobody is tagged on their own land, and defenders must be home", () => {
  const g = newCtf();
  setPos(g, "a", 4, 0); setPos(g, "b", -3, 0);   // 7 m apart, each on their own side
  go(g); run(g, 3);
  assert.equal(g.players.a.st, "active");
  assert.equal(g.players.b.st, "active");
});

test("ctf: leaving the field sends you to jail after the grace period", () => {
  const g = newCtf({ oobGrace: 5 });
  setPos(g, "a", 30, 0); setPos(g, "b", -30, 0);
  go(g);
  setPos(g, "a", 30, 70); run(g, 3);
  assert.equal(g.players.a.st, "active");
  assert.ok(viewFor(g, "a").me.oob > 0);
  run(g, 3);
  assert.equal(g.players.a.st, "captured");
});

test("fog of war: a view never carries enemy positions, only a warning band", () => {
  const g = newCtf();
  setPos(g, "a", 60, 0); setPos(g, "b", -60, 0);
  go(g);
  let v = viewFor(g, "a");
  assert.equal(v.threat, 0);
  assert.equal(v.mates.length, 0);
  assert.ok(!JSON.stringify(v).includes('"Bo"'));
  setPos(g, "b", 25, 0); run(g, 1);
  v = viewFor(g, "a");
  assert.equal(v.threat, 2);
  assert.ok(!/"x":25/.test(JSON.stringify(v)));
  setPos(g, "b", 45, 0); run(g, 0.5);
  assert.equal(viewFor(g, "a").threat, 3);
});

test("deep ctf: bomb stuns, stun only wears off while you stay put", () => {
  const g = newCtf({ depth: "deep", bombStun: 10, bombFuse: 2 });
  setPos(g, "a", 10, 0, 270); setPos(g, "b", -10, 0);
  go(g);
  g.players.a.inv.bomb = 1;
  act(g, "a", { t: "use", kind: "bomb", brg: 270, range: 20 });
  assert.ok(kinds(g, "b").includes("incoming"));
  run(g, 2.5);
  assert.ok(g.players.b.stunT > 0);
  assert.ok(kinds(g, "a").some((k) => k === "bomb_result"));
  const left = g.players.b.stunT;
  setPos(g, "b", -40, 0); run(g, 5);
  assert.equal(g.players.b.stunT, left, "walking away freezes the stun clock");
  setPos(g, "b", -10, 0); run(g, 11);
  assert.equal(g.players.b.stunT, 0);
});

test("deep ctf: build a fence between two posts; it shocks an enemy who crosses, cutters remove it", () => {
  const g = newCtf({ depth: "deep" });
  setPos(g, "a", 20, -15); setPos(g, "b", 60, 0);
  go(g);
  g.players.a.inv.wire = 3;
  act(g, "a", { t: "use", kind: "wire" });
  assert.ok(g.players.a.fenceA);
  setPos(g, "a", 20, 15); run(g, 0.5);
  act(g, "a", { t: "use", kind: "wire" });
  assert.equal(g.fences.length, 1);
  assert.equal(viewFor(g, "b").fences.length, 0, "enemy fences are invisible");
  // Bo is on Ann's land but far from her (30 m), so not tagged; walks through the fence.
  g.players.a.x = 70; g.players.a.y = 40; 
  setPos(g, "b", 30, 0); run(g, 0.5);
  setPos(g, "b", 10, 0); run(g, 0.5);
  assert.ok(g.players.b.stunT > 0);
  assert.equal(viewFor(g, "b").fences.length, 1, "a fence you hit becomes visible");
  g.players.b.stunT = 0; g.players.b.inv.cutters = 1;
  act(g, "b", { t: "use", kind: "cutters" });
  assert.equal(g.fences.length, 0);
});

test("deep ctf: fighting on enemy land drains health; at zero you walk home and respawn", () => {
  const g = newCtf({ depth: "deep", respawnTime: 5, tagR: 2, turfDps: 30 });
  const f = g.field;
  setPos(g, "a", 30, 0); setPos(g, "b", -30, 0);
  go(g);
  setPos(g, "a", -15, 0); run(g, 5);
  assert.equal(g.players.a.st, "downed");
  setPos(g, "a", f.bases[0].x, f.bases[0].y); run(g, 6);
  assert.equal(g.players.a.st, "active");
  assert.equal(g.players.a.hp, g.players.a.maxHp);
});

test("scanner: far items point roughly, near ones exactly and can be picked up", () => {
  const g = newCtf({ depth: "deep" });
  setPos(g, "a", 30, 0); setPos(g, "b", -30, 0);
  go(g);
  g.items = [{ id: 900, kind: "medkit", x: 30, y: 50 }, { id: 901, kind: "shield", x: 30, y: 5 }];
  const v = viewFor(g, "a");
  const far = v.scan.find((s) => s.id === 900), near = v.scan.find((s) => s.id === 901);
  assert.equal(far.kind, null);
  assert.ok(Math.abs(angDiff(far.brg, 0)) <= 31);
  assert.equal(near.kind, "shield");
  assert.ok(near.near);
  act(g, "a", { t: "pickup", id: 900 });
  assert.equal(g.items.length, 2, "too far to pick up");
  act(g, "a", { t: "pickup", id: 901 });
  assert.equal(g.players.a.inv.shield, 1);
});

test("zombie: bite, cure with an antidote, or turn; survivors win at dawn", () => {
  const g = createGame({ mode: "zombie", field: fieldSpec, rules: { headStart: 0, infectTime: 6, surviveTime: 60, safeTime: 2 }, seed: 3 });
  addPlayer(g, { id: "s1", name: "Sam", team: 0 });
  addPlayer(g, { id: "s2", name: "Sky", team: 0 });
  addPlayer(g, { id: "z", name: "Zed", team: 1 });
  setPos(g, "s1", 0, 0); setPos(g, "s2", 40, 20); setPos(g, "z", -40, 0);
  go(g);
  setPos(g, "z", -4, 0); run(g, 0.5);
  assert.ok(g.players.s1.bittenT > 0);
  g.players.s1.inv.antidote = 1;
  act(g, "s1", { t: "use", kind: "antidote" });
  assert.equal(g.players.s1.bittenT, 0);
  setPos(g, "z", 44, 20); run(g, 0.5);
  assert.ok(g.players.s2.bittenT > 0);
  setPos(g, "z", -60, -30); run(g, 7);
  assert.equal(g.players.s2.team, 1, "an untreated bite turns you");
  // shove stuns hunters in reach
  setPos(g, "z", 5, 0); g.players.s1.safeT = 99;
  act(g, "s1", { t: "attack" });
  assert.ok(g.players.z.stunT > 0);
  run(g, 60);
  assert.equal(g.phase, "over");
  assert.equal(g.winner, 0);
  assert.equal(viewFor(g, "s1").result.won, true);
  assert.equal(viewFor(g, "s2").result.won, false);
});

test("zombie: radio parts bring rescue closer", () => {
  const g = createGame({ mode: "zombie", field: fieldSpec, rules: { headStart: 0, crates: 2 }, seed: 5 });
  addPlayer(g, { id: "s", team: 0 }); addPlayer(g, { id: "z", team: 1 });
  setPos(g, "s", 0, 0); setPos(g, "z", -70, 40);
  go(g);
  const c = g.items.find((i) => i.kind === "crate");
  const before = g.timeLeft;
  setPos(g, "s", c.x, c.y);
  act(g, "s", { t: "pickup", id: c.id });
  assert.ok(g.timeLeft <= before - 39);
});

test("bots: whole games play out to an end without anyone leaving the field", () => {
  for (const [mode, diff] of [["ctf", "normal"], ["ctf", "nightmare"], ["zombie", "hard"]]) {
    const g = createGame({ mode, field: { ...fieldSpec, teams: mode === "ctf" ? 3 : 0 }, diff, solo: true, seed: 11, rules: { depth: "deep", timeLimit: 600, surviveTime: 300 } });
    if (mode === "ctf") for (let t = 0; t < 3; t++) { addBot(g, t, "def"); addBot(g, t, "att"); addBot(g, t, "att"); }
    else { for (let i = 0; i < 3; i++) addBot(g, 0, "survivor"); for (let i = 0; i < 3; i++) addBot(g, 1, "zombie"); }
    startGame(g, 1);
    for (let i = 0; i < 4000 && g.phase !== "over"; i++) {
      step(g, 0.5);
      for (const id of g.order) { const p = g.players[id]; assert.ok(inField(g.field, p), `${mode} bot left the field`); assert.ok(Number.isFinite(p.x + p.y)); viewFor(g, id); }
    }
    assert.equal(g.phase, "over", mode + " should finish");
    if (mode === "ctf") assert.ok(Object.values(g.players).some((p) => p.stats.tags > 0), "bots should catch each other");
  }
});

test("a game survives being turned into JSON and back", () => {
  const g = newCtf({ depth: "deep" });
  addBot(g, 1, "att");
  setPos(g, "a", 30, 0); setPos(g, "b", -30, 0);
  go(g); run(g, 20);
  const h = JSON.parse(JSON.stringify(g));
  run(g, 20); run(h, 20);
  assert.deepEqual(JSON.parse(JSON.stringify(g)), JSON.parse(JSON.stringify(h)));
});

test("wander: the same ground holds the same things; pick-ups, waystones and quests", () => {
  assert.deepEqual(cellThings("38.75,-77.15", 3, -2, 100), cellThings("38.75,-77.15", 3, -2, 100));
  const relicsA = cellThings("38.75,-77.15", 3, -2, 100).filter((t) => t.type === "relic");
  const relicsB = cellThings("38.75,-77.15", 3, -2, 101).filter((t) => t.type === "relic");
  assert.deepEqual(relicsA, relicsB, "relics do not move from day to day");
  assert.equal(dailyQuests(5).length, 3);
  const w = createWander({ anchor: { lat: 38.75, lng: -77.15 }, day: 100 });
  setWanderPos(w, 10, 10); stepWander(w, 1);
  let v = wanderView(w);
  assert.ok(v.scan.length > 0);
  const target = cellThings(w.key, 0, 0, 100).find((t) => t.type === "relic");
  setWanderPos(w, target.x + 2, target.y); stepWander(w, 1);
  v = wanderView(w);
  const blip = v.scan.find((s) => s.id === target.id);
  assert.ok(blip.near && blip.kind === "relic");
  wanderAct(w, { t: "pickup", id: target.id });
  v = wanderView(w);
  assert.ok(v.ev.some((e) => e.k === "found" && e.type === "relic"));
  assert.ok(!v.scan.some((s) => s.id === target.id));
});

test("progress: levels climb and challenges pay out once", () => {
  assert.equal(levelFor(0).lv, 1);
  assert.equal(levelFor(100).lv, 2);
  const p = newProfile();
  const res = { won: true, stats: { caps: 5, tags: 0, items: 0, stuns: 0, fences: 0, crates: 0, bites: 0, dist: 500, grabs: 5, returns: 0, downs: 0, survived: 0 } };
  const out = applyGame(p, "ctf", res, { diff: "hard" });
  assert.ok(out.total > 300);
  assert.deepEqual(out.done.map((c) => c.id).sort(), ["first", "hard", "runner"]);
  assert.equal(applyGame(p, "ctf", res, { diff: "hard" }).done.length, 0);
});
