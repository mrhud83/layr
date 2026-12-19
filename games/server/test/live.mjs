// Plays a short game against a running server with real WebSockets, to check the whole path:
// open a game, two phones join, the captain sets up and starts, both receive views, one drops
// out and comes back. Run the server first (npm run dev), then:
//   node test/live.mjs http://localhost:8787
const base = (process.argv[2] || "http://localhost:8787").replace(/\/$/, "");
const wsBase = base.replace(/^http/, "ws");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fail = (m) => { console.error("FAILED: " + m); process.exit(1); };

function phone(code, key, name) {
  const p = { got: [], last: (t) => [...p.got].reverse().find((m) => m.t === t), count: (t) => p.got.filter((m) => m.t === t).length };
  p.ws = new WebSocket(`${wsBase}/room/${code}`);
  p.ready = new Promise((ok, no) => { p.ws.onopen = ok; p.ws.onerror = () => no(new Error("socket error")); });
  p.ws.onmessage = (e) => p.got.push(JSON.parse(e.data));
  p.say = (o) => p.ws.send(JSON.stringify(o));
  p.hello = () => p.say({ t: "hello", v: 1, key, name, cls: "guard", look: { skin: 1, hair: 1, hairC: 1, fit: 1 } });
  return p;
}

const up = await fetch(base + "/").then((r) => r.json());
if (!up.ok) fail("server did not answer");
const refused = await new Promise((done) => {
  const ws = new WebSocket(wsBase + "/room/ZZZZZ");
  ws.onopen = () => done(false);
  ws.onerror = () => done(true);
});
if (!refused) fail("a code nobody opened should be refused");
if ((await fetch(base + "/check/ZZZZZ")).status !== 404) fail("checking a code nobody opened should say there is no such game");
const { code } = await fetch(base + "/new", { method: "POST" }).then((r) => r.json());
if (!/^[A-Z]{5}$/.test(code)) fail("no game code");
console.log("game code", code);
if (!(await fetch(base + "/check/" + code.toLowerCase()).then((r) => r.json())).ok) fail("checking a code that was just opened should find it");

const a = phone(code, "live-key-aaaaaaaa", "Ada"), b = phone(code.toLowerCase(), "live-key-bbbbbbbb", "Bo");
await Promise.all([a.ready, b.ready]);
a.hello(); await sleep(200); b.hello(); await sleep(300);
if (a.last("lobby")?.players.length !== 2) fail("both phones should be in the lobby");
a.say({ t: "config", config: { mode: "ctf", theme: "realm", diff: "normal", rules: { depth: "deep" }, field: { origin: { lat: 40.7812, lng: -73.9665 }, shape: "rect", w: 160, h: 100, rot: 0, teams: 2 }, bots: [1, 1] } });
await sleep(300);
if (b.last("lobby")?.config?.mode !== "ctf") fail("the other phone should see the captain's setup");
a.say({ t: "start" });
await sleep(500);
if (!b.last("setup")) fail("no setup after start");
const send = setInterval(() => { for (const p of [a, b]) if (p.ws.readyState === 1) p.say({ t: "pos", x: p === a ? 2 : -2, y: p === a ? 50 : -50, h: 0, acc: 5 }); }, 1000);
await sleep(3000);
const n = a.count("view");
if (n < 8 || n > 16) fail(`expected about 12 views in 3 seconds, got ${n}`);
if (a.last("view").view.phase !== "countdown") fail("should be counting down");
console.log("views in 3 s:", n, "| countdown:", a.last("view").view.cd);

// Bo's connection drops; he comes back with the same key and is put straight back in.
b.ws.close(); await sleep(700);
if (a.last("lobby").players.find((p) => p.name === "Bo").on !== false) fail("the lobby should show Bo as away");
const b2 = phone(code, "live-key-bbbbbbbb", "Bo");
await b2.ready; b2.hello(); await sleep(700);
if (!b2.last("setup") || !b2.last("view")) fail("a returning phone should be sent the game again");
await sleep(8500);
if (a.last("view").view.phase !== "play") fail("the game should have begun");
const mine = a.last("view").view, theirs = b2.last("view").view;
if (mine.me.team === theirs.me.team) fail("two players should be on opposite sides");
if (JSON.stringify(mine).includes('"name":"Bo"')) fail("a phone was told about an opponent");
console.log("playing | Ada sees", mine.mates.length, "teammate(s), threat", mine.threat, "| time left", mine.timeLeft);
clearInterval(send);
a.say({ t: "end" }); await sleep(700);
if (b2.last("lobby").state !== "over" || !b2.last("view").view.result) fail("the captain ending the game should end it for everyone");
a.say({ t: "again" }); await sleep(400);
if (b2.last("lobby").state !== "lobby") fail("everyone should be back in the lobby");
a.ws.close(); b2.ws.close();
console.log("OK: the server ran a game end to end");
process.exit(0);
