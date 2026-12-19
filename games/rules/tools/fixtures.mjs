// Writes sample replies from the packed rules into the Swift package's test folder,
// so the Swift tests check they can read exactly what the rules send.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import vm from "node:vm";

const res = new URL("../../ios/GameCore/Sources/GameCore/Resources/rules.js", import.meta.url);
const out = new URL("../../ios/GameCore/Tests/GameCoreTests/Fixtures/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });
const box = vm.createContext({});
vm.runInContext(readFileSync(res, "utf8"), box);
const call = (name, args) => JSON.parse(vm.runInContext("LayrRules.call", box)(name, args === undefined ? undefined : JSON.stringify(args)));
const put = (name, v) => writeFileSync(out + name + ".json", JSON.stringify(v));

const origin = { lat: 40.7812, lng: -73.9665 };
const me = { name: "Mike", cls: "tinker", look: { skin: 1, hair: 2, hairC: 3, fit: 4 } };
put("catalog", call("catalog"));
put("field3", call("field", { spec: { origin, shape: "round", w: 200, h: 200, rot: 30, teams: 3 } }));

// Capture the Flag, deep rules, mid-game with a bit of everything on screen.
const field = { origin, shape: "rect", w: 160, h: 100, rot: 70, teams: 2 };
let setup = call("soloStart", { mode: "ctf", theme: "realm", rules: { depth: "deep" }, field, diff: "normal", allies: 2, rivals: 3, me, seed: 21, countdown: 1, kit: { bomb: 2, wire: 3, cutters: 1, medkit: 1, shield: 1, cloak: 1, radar: 1, decoy: 1 } });
put("ctf_setup", setup);
call("pos", { x: 24, y: -6, h: 300, acc: 5 });
put("ctf_countdown", call("step", { dt: 0.25 }));
let v;
for (let i = 0; i < 12; i++) v = call("step", { dt: 0.25 });
call("act", { t: "use", kind: "wire" });
call("pos", { x: 30, y: 10, h: 250, acc: 5 }); call("step", { dt: 0.25 });
call("act", { t: "use", kind: "wire" });
call("act", { t: "use", kind: "decoy" });
call("pos", { x: 16, y: 2, h: 250, acc: 5 }); call("step", { dt: 0.25 });
call("act", { t: "use", kind: "radar" });
call("act", { t: "use", kind: "bomb", brg: 250, range: 22 });
v = call("step", { dt: 0.25 });
put("ctf_view", v);
// ...then get caught: walk deep into enemy land and wait.
const b = setup.field.bases[1];
call("pos", { x: b.x * 0.6, y: b.y * 0.6, h: 250, acc: 5 });
for (let i = 0; i < 400 && v.me.st === "active"; i++) v = call("step", { dt: 0.25 });
put("ctf_caught", v);

// Zombie Apocalypse, as a survivor, a little after the hunters are released.
setup = call("soloStart", { mode: "zombie", theme: "waste", rules: { headStart: 2 }, field: { ...field, shape: "round", w: 180, h: 180 }, diff: "normal", allies: 2, me, seed: 9, countdown: 1 });
put("zombie_setup", setup);
call("pos", { x: 5, y: 5, h: 40, acc: 5 });
for (let i = 0; i < 80; i++) v = call("step", { dt: 0.25 });
put("zombie_view", v);

// Wander.
setup = call("wanderStart", { lat: origin.lat, lng: origin.lng, save: null, day: 20000 });
put("wander_setup", setup);
const o = setup.origin;
const R = 6371000, D = Math.PI / 180;
const x = (origin.lng - o.lng) * D * R * Math.cos(o.lat * D), y = (origin.lat - o.lat) * D * R;
call("pos", { x, y, h: 0, acc: 5 });
v = call("step", { dt: 0.5 });
// walk to the strongest signal so it is identified
const s = v.scan.slice().sort((a, b) => b.sig - a.sig)[0];
put("wander_view", v);
let profile = call("newProfile");
put("profile", profile);
put("level", call("level", { xp: 480 }));
const fin = { won: true, draw: false, turned: false, t: 300, stats: { tags: 2, caught: 1, caps: 3, grabs: 4, returns: 1, items: 6, dist: 820, hits: 3, downs: 1, bites: 0, crates: 0, stuns: 2, fences: 1, survived: 0 } };
call("soloStart", { mode: "ctf", theme: "realm", rules: {}, field, diff: "hard", me, seed: 1 });
put("finish", call("finish", { profile, result: fin }));
console.log("fixtures written to", out, "| strongest wander signal:", s?.sig);
