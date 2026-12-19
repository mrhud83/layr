import { test } from "node:test";
import assert from "node:assert/strict";
import { Room, cleanConfig, PROTOCOL, MAX_PLAYERS } from "../src/room.js";

// A pretend phone: remembers everything the room sent it.
function phone(room, key, name, now = 0) {
  const c = { got: [], open: true, send(o) { this.got.push(JSON.parse(JSON.stringify(o))); }, close() { this.open = false; } };
  c.last = (t) => [...c.got].reverse().find((m) => m.t === t);
  c.say = (o, at = now) => room.message(c, JSON.stringify(o), at);
  c.say({ t: "hello", v: PROTOCOL, key, name, cls: "scout", look: { skin: 1, hair: 2, hairC: 3, fit: 4 } });
  return c;
}
const park = { lat: 40.7812, lng: -73.9665 };
const ctf = (more = {}) => ({ mode: "ctf", theme: "realm", diff: "normal", rules: { depth: "deep", capsToWin: 1, jailTime: 30 }, field: { origin: park, shape: "rect", w: 160, h: 100, rot: 0, teams: 2 }, bots: [0, 0], ...more });
function run(room, from, secs, each) {
  let now = from;
  for (let i = 0; i < secs * 4; i++) { now += 250; each?.(now); room.tick(now); }
  return now;
}

test("the first phone in is captain, and only the captain sets the game up", () => {
  const room = new Room("BCDFG");
  const a = phone(room, "key-aaaaaaaa", "Ada"), b = phone(room, "key-bbbbbbbb", "Bo");
  assert.equal(a.last("lobby").captain, a.last("lobby").you);
  assert.notEqual(b.last("lobby").you, a.last("lobby").you);
  b.say({ t: "config", config: ctf() });
  assert.equal(b.last("error").code, "not_captain");
  assert.equal(a.last("lobby").config, null);
  a.say({ t: "config", config: ctf() });
  const l = b.last("lobby");
  assert.equal(l.config.mode, "ctf");
  assert.equal(l.field.bases.length, 2);
  // Two players are dealt onto different sides, and may switch.
  assert.deepEqual(l.players.map((p) => p.team).sort(), [0, 1]);
  b.say({ t: "team", team: 0 });
  assert.deepEqual(a.last("lobby").players.map((p) => p.team), [0, 0]);
  b.say({ t: "team", team: 7 });
  assert.deepEqual(a.last("lobby").players.map((p) => p.team), [0, 0]);
});

test("a captain's setup is cleaned before it is used", () => {
  const c = cleanConfig({ mode: "ctf", theme: "nope", diff: "silly", rules: { capsToWin: 1e9, tagR: "big", made_up: 4, depth: "deep" }, field: { origin: park, w: 1e7, h: -5, teams: 99 }, bots: [50, -3, 2] });
  assert.equal(c.theme, "realm");
  assert.equal(c.diff, "normal");
  assert.equal(c.field.w, 600);
  assert.equal(c.field.h, 20);
  assert.equal(c.field.teams, 4);
  assert.deepEqual(c.bots, [8, 0, 2, 0]);
  assert.equal(c.rules.made_up, undefined);
  assert.equal(c.rules.tagR, undefined);
  assert.equal(c.rules.depth, "deep");
  assert.ok(c.rules.capsToWin <= 3 * 3600);
  assert.equal(cleanConfig({ mode: "ctf", field: { origin: { lat: "x" } } }), null);
});

test("a whole game of capture the flag between two phones", () => {
  const room = new Room("BCDFG");
  const a = phone(room, "key-aaaaaaaa", "Ada"), b = phone(room, "key-bbbbbbbb", "Bo");
  a.say({ t: "config", config: ctf() });
  b.say({ t: "start" });
  assert.equal(room.state, "lobby", "only the captain starts");
  a.say({ t: "start" });
  assert.equal(room.state, "play");
  const setup = b.last("setup").setup;
  assert.equal(setup.solo, false);
  assert.deepEqual(setup.origin, park);
  const f = setup.field, me = a.last("lobby").you, teamA = a.last("lobby").players.find((p) => p.id === me).team;
  const home = f.bases[teamA], away = f.bases[1 - teamA];

  // Both stand on their own bases through the countdown.
  let now = run(room, 0, 11, (t) => { a.say({ t: "pos", x: home.x, y: home.y, h: 0 }, t); b.say({ t: "pos", x: away.x, y: away.y, h: 0 }, t); });
  assert.equal(a.last("view").view.phase, "play");

  // Bo stands well off to one side of his own land; Ada walks to his base and back.
  const corner = { x: away.x + 40, y: away.y };       // the field runs north to south, so this is off to one side
  let at = { ...home }, target = away, carried = false;
  for (let i = 0; i < 4 * 240 && room.state === "play"; i++) {
    now += 250;
    const d = Math.hypot(target.x - at.x, target.y - at.y);
    if (d > 1) { at.x += ((target.x - at.x) / d) * 1; at.y += ((target.y - at.y) / d) * 1; }
    a.say({ t: "pos", x: at.x, y: at.y, h: 0 }, now);
    b.say({ t: "pos", x: corner.x, y: corner.y, h: 0 }, now);
    room.tick(now);
    const v = a.last("view").view;
    if (v.me.carrying >= 0) { carried = true; target = home; }
    // Ada is never told where Bo is: he is not a teammate, and she has no radar.
    assert.equal(v.mates.length, 0);
    assert.equal(v.pings.length, 0);
  }
  assert.ok(carried, "Ada should have picked the flag up");
  assert.equal(room.state, "over");
  assert.equal(a.last("view").view.result.won, true);
  assert.equal(b.last("view").view.result.won, false);
  assert.equal(b.last("lobby").state, "over");
  // What Bo was sent never contained Ada's position, only his own.
  for (const m of b.got) if (m.t === "view") assert.equal(JSON.stringify(m.view).includes('"mates":[{'), false);

  // The captain takes everyone back to the lobby for another.
  b.say({ t: "again" });
  assert.equal(room.state, "over");
  a.say({ t: "again" });
  assert.equal(b.last("lobby").state, "lobby");
  a.say({ t: "start" }, now);
  assert.equal(room.state, "play");
});

test("zombie: someone is made the hunter, and a lone player gets a computer horde", () => {
  const z = { mode: "zombie", theme: "waste", diff: "easy", rules: { surviveTime: 120 }, field: { origin: park, shape: "round", w: 120, h: 120 }, bots: [0, 0] };
  const room = new Room("BCDFG");
  const a = phone(room, "key-aaaaaaaa", "Ada"), b = phone(room, "key-bbbbbbbb", "Bo"), c = phone(room, "key-cccccccc", "Cy");
  a.say({ t: "config", config: z });
  assert.deepEqual(a.last("lobby").players.map((p) => p.team), [0, 0, 0]);
  room.start(room.roster[0], 0, () => 0.5);
  const teams = Object.values(room.g.players).map((p) => p.team);
  assert.equal(teams.filter((t) => t === 1).length, 1);
  assert.equal(c.last("setup").setup.mode, "zombie");

  const solo = new Room("HJKLM");
  const s = phone(solo, "key-ssssssss", "Sol");
  s.say({ t: "config", config: z });
  s.say({ t: "start" });
  assert.ok(Object.values(solo.g.players).filter((p) => p.bot && p.team === 1).length >= 1);
});

test("a phone that drops out keeps its place, and comes back to the same game", () => {
  const room = new Room("BCDFG");
  const a = phone(room, "key-aaaaaaaa", "Ada"), b = phone(room, "key-bbbbbbbb", "Bo");
  a.say({ t: "config", config: ctf() });
  a.say({ t: "start" });
  let now = run(room, 0, 12, (t) => { a.say({ t: "pos", x: 0, y: 0 }, t); b.say({ t: "pos", x: 5, y: 5 }, t); });
  const id = b.last("lobby").you;
  room.closed(b, now);
  assert.equal(a.last("lobby").players.find((p) => p.id === id).on, false);
  now = run(room, now, 30);
  assert.ok(room.g.players[id], "still in the game half a minute later");
  const b2 = phone(room, "key-bbbbbbbb", "Bo", now);
  assert.equal(b2.last("lobby").you, id);
  assert.equal(b2.last("setup").setup.mode, "ctf");
  assert.equal(b2.last("view").view.me.id, id);

  // Someone new arriving mid-game waits for the next one.
  const c = phone(room, "key-cccccccc", "Cy", now);
  assert.equal(c.last("lobby").players.find((p) => p.id === c.last("lobby").you).waiting, true);
  assert.equal(c.last("setup"), undefined);

  // Gone for good: after the grace period the place is given up.
  room.closed(b2, now);
  now = run(room, now, 250);
  assert.equal(room.g.players[id], undefined);
});

test("the captain's job passes on if the captain disappears", () => {
  const room = new Room("BCDFG");
  const a = phone(room, "key-aaaaaaaa", "Ada"), b = phone(room, "key-bbbbbbbb", "Bo");
  const first = a.last("lobby").captain;
  room.closed(a, 0);
  run(room, 0, 25);
  assert.notEqual(b.last("lobby").captain, first);
  assert.equal(b.last("lobby").captain, b.last("lobby").you);
});

test("a game can be saved and carried on after a restart", () => {
  const room = new Room("BCDFG");
  const a = phone(room, "key-aaaaaaaa", "Ada");
  a.say({ t: "config", config: ctf({ bots: [1, 2] }) });
  a.say({ t: "start" });
  let now = run(room, 0, 15, (t) => a.say({ t: "pos", x: 0, y: 0 }, t));
  const saved = JSON.parse(JSON.stringify(room.snapshot()));
  const again = Room.restore(saved, now);
  assert.equal(again.state, "play");
  const a2 = phone(again, "key-aaaaaaaa", "Ada", now);
  assert.equal(a2.last("setup").setup.mode, "ctf");
  now = run(again, now, 5, (t) => a2.say({ t: "pos", x: 1, y: 1 }, t));
  assert.ok(a2.last("view").view.t > 15);
});

test("bad input is ignored, and a room has a limit", () => {
  const room = new Room("BCDFG");
  const a = phone(room, "key-aaaaaaaa", "Ada");
  room.message(a, "not json", 0);
  room.message(a, JSON.stringify({ t: "pos", x: "NaN" }), 0);
  room.message(a, JSON.stringify({ nothing: 1 }), 0);
  const stranger = { got: [], send(o) { this.got.push(o); }, close() {} };
  room.message(stranger, JSON.stringify({ t: "start" }), 0);
  assert.equal(stranger.got[0].code, "hello_first");
  room.message(stranger, JSON.stringify({ t: "hello", v: 99, key: "key-xxxxxxxx" }), 0);
  assert.equal(stranger.got[1].code, "version");
  for (let i = 0; i < MAX_PLAYERS + 2; i++) phone(room, "key-many-" + i, "P" + i);
  assert.equal(room.roster.length, MAX_PLAYERS);
  // An empty room is forgotten after a while.
  const empty = new Room("HJKLM", 0);
  assert.equal(empty.idle(5 * 60e3), false);
  assert.equal(empty.idle(11 * 60e3), true);
});
