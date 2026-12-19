import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

// Load the packed file the way the iPhone app does: as a plain script with nothing else around it.
const code = readFileSync(new URL("../../ios/GameCore/Sources/GameCore/Resources/rules.js", import.meta.url), "utf8");
const box = vm.createContext({});
vm.runInContext(code, box);
const call = (name, args) => JSON.parse(vm.runInContext("LayrRules.call", box)(name, args === undefined ? undefined : JSON.stringify(args)));

const field = { origin: { lat: 40.78, lng: -73.96 }, shape: "rect", w: 160, h: 100, rot: 90, teams: 2 };
const me = { name: "Mike", cls: "tinker", look: { skin: 1, hair: 2, hairC: 3, fit: 4 } };

test("packed rules: a solo game runs through the JSON door", () => {
  const cat = call("catalog");
  assert.equal(cat.classes.length, 5);
  assert.equal(cat.themes.length, 3);
  const f = call("field", { spec: field });
  assert.equal(f.boundary.length, 4);
  const setup = call("soloStart", { mode: "ctf", theme: "realm", rules: { depth: "deep" }, field, diff: "easy", allies: 1, me, seed: 5, countdown: 1 });
  assert.equal(setup.field.bases.length, 2);
  call("pos", { x: setup.field.bases[0].x, y: setup.field.bases[0].y, h: 0, acc: 5 });
  let v;
  for (let i = 0; i < 8; i++) v = call("step", { dt: 0.25 });
  assert.equal(v.phase, "play");
  assert.equal(v.me.team, 0);
  assert.equal(v.mates.length, 1);
  assert.ok(Array.isArray(v.pack) && Array.isArray(v.ev));
  // walk to the enemy flag
  const b = setup.field.bases[1];
  call("pos", { x: b.x + 2, y: b.y, h: 0, acc: 5 });
  let texts = [];
  for (let i = 0; i < 4; i++) { v = call("step", { dt: 0.25 }); texts.push(...v.ev.map((e) => e.text)); }
  assert.ok(v.me.carrying === 1 || v.me.st !== "active", "either we took the banner or a defender got us");
  assert.ok(texts.length > 0);
});

test("packed rules: wander and progress", () => {
  let profile = call("newProfile");
  call("wanderStart", { lat: 40.7812, lng: -73.9665, save: null, day: 200 });
  call("pos", { x: 10, y: 10 });
  let v = call("step", { dt: 1 });
  assert.equal(v.mode, "wander");
  assert.ok(v.scan.length > 0 && typeof v.scan[0].id === "string");
  assert.equal(v.quests.length, 3);
  assert.ok(v.quests[0].text.length > 3);
  const target = v.scan.slice().sort((a, b) => b.sig - a.sig)[0];
  assert.ok(target);
  const out = call("wanderBank", { profile });
  assert.ok(out.profile.wander.quests);
  assert.equal(call("level", { xp: 0 }).lv, 1);
});
