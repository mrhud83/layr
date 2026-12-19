// Writes what one phone is sent over a short shared game into the Swift package's test folder,
// so the Swift tests check the app can read exactly what the server sends. Run: npm run fixtures
import { writeFileSync } from "node:fs";
import { Room, PROTOCOL } from "../src/room.js";

const out = new URL("../../ios/GameCore/Tests/GameCoreTests/Fixtures/", import.meta.url).pathname;
const room = new Room("BCDFG");
function phone(key, name, cls) {
  const c = { got: [], send(o) { this.got.push(JSON.parse(JSON.stringify(o))); }, close() {} };
  c.say = (o, at = 0) => room.message(c, JSON.stringify(o), at);
  c.say({ t: "hello", v: PROTOCOL, key, name, cls, look: { skin: 1, hair: 2, hairC: 3, fit: 4 } });
  return c;
}
const a = phone("fixture-key-a", "Mike", "tinker"), b = phone("fixture-key-b", "Bo", "scout");
a.say({ t: "config", config: {
  mode: "ctf", theme: "realm", diff: "normal", practice: true, bots: [1, 1],
  rules: { depth: "deep", capture: "jail", jailTime: 60, respawnTime: 60, capsToWin: 3, timeLimit: 1200, jailbreak: false },
  field: { origin: { lat: 40.7812, lng: -73.9665 }, shape: "rect", w: 160, h: 100, rot: 70, teams: 2 },
} });
b.say({ t: "team", team: 1 });
room.start(room.roster[0], 0, () => 0.42);
let now = 0;
for (let i = 0; i < 4 * 14; i++) {
  now += 250;
  a.say({ t: "pos", x: 20, y: 5, h: 250, acc: 5 }, now);
  b.say({ t: "pos", x: -40, y: -10, h: 70, acc: 5 }, now);
  room.tick(now);
}
a.say({ t: "end" }, now);
for (let i = 0; i < 8; i++) { now += 250; room.tick(now); }
a.say({ t: "again" }, now);

// Keep the file small: one countdown view in four is plenty.
let n = 0;
const kept = a.got.filter((m) => m.t !== "view" || m.view.phase !== "countdown" || m.view.ev.length || n++ % 4 === 0);
writeFileSync(out + "room_session.json", JSON.stringify(kept));
console.log(`room_session.json: ${kept.length} messages (${kept.filter((m) => m.t === "view").length} views) -> ${out}`);
