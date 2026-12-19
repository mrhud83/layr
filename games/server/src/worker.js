// The game server, as a Cloudflare Worker. Each shared game is one Durable Object: a small
// always-the-same place that every phone in that game connects to by WebSocket.
//
//   POST /new            -> { code }      open a new game and get the code friends type in
//   GET  /room/CODE      -> WebSocket     join it (see room.js for the messages)
//   GET  /check/CODE     -> { ok }        is there a game with this code? (404 if not)
//   GET  /               -> a line of text, to check the server is up
import { Room, PROTOCOL } from "./room.js";

const LETTERS = "BCDFGHJKLMNPQRSTVWXZ";      // no vowels (no accidental words), nothing that looks like a digit
const TICK_MS = 250;
const SAVE_MS = 5000;
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json", "access-control-allow-origin": "*" } });

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === "/") return json({ ok: true, what: "Layr game server", protocol: PROTOCOL });
    if (url.pathname === "/new" && req.method === "POST") {
      for (let tries = 0; tries < 6; tries++) {
        const pick = crypto.getRandomValues(new Uint8Array(5));
        const code = Array.from(pick, (b) => LETTERS[b % LETTERS.length]).join("");
        const room = env.ROOMS.get(env.ROOMS.idFromName(code));
        const r = await room.fetch("https://room/claim?code=" + code, { method: "POST" });
        if (r.ok) return json({ code });
      }
      return json({ error: "busy", text: "Could not open a game just now. Try again." }, 503);
    }
    const c = /^\/check\/([A-Za-z]{5})$/.exec(url.pathname);
    if (c) {
      const code = c[1].toUpperCase();
      return env.ROOMS.get(env.ROOMS.idFromName(code)).fetch("https://room/exists");
    }
    const m = /^\/room\/([A-Za-z]{5})$/.exec(url.pathname);
    if (m) {
      if (req.headers.get("Upgrade") !== "websocket") return json({ error: "websocket", text: "Connect with a WebSocket." }, 426);
      const code = m[1].toUpperCase();
      return env.ROOMS.get(env.ROOMS.idFromName(code)).fetch(req);
    }
    return json({ error: "not_found" }, 404);
  },
};

export class GameRoom {
  constructor(state) {
    this.state = state;
    this.room = null;
    this.timer = null;
    this.sockets = 0;
    this.savedAt = 0;
    // If the server was restarted mid-game, pick the game back up where it was saved.
    state.blockConcurrencyWhile(async () => {
      const saved = await state.storage.get("room");
      if (saved) this.room = Room.restore(saved, Date.now());
    });
  }

  async fetch(req) {
    const url = new URL(req.url);
    const now = Date.now();
    if (url.pathname === "/claim") {
      if (this.room && !this.room.idle(now) && this.room.roster.length) return json({ error: "taken" }, 409);
      this.room = new Room(url.searchParams.get("code"), now);
      await this.save(true);
      await this.state.storage.setAlarm(now + 15 * 60e3);
      return json({ ok: true });
    }
    if (!this.room || this.room.idle(now)) return json({ error: "no_game", text: "There is no game with that code." }, 404);
    if (url.pathname === "/exists") return json({ ok: true, state: this.room.state });

    const pair = new WebSocketPair();
    const [client, server] = [pair[0], pair[1]];
    server.accept();
    const conn = {
      send: (o) => { try { server.send(JSON.stringify(o)); } catch {} },
      close: () => { try { server.close(1000, "bye"); } catch {} },
    };
    this.sockets++;
    let open = true;
    const gone = () => {
      if (!open) return;
      open = false;
      this.sockets--;
      this.room?.closed(conn, Date.now());
      if (this.sockets <= 0) this.stop();
    };
    server.addEventListener("message", (e) => {
      if (typeof e.data !== "string" || e.data.length > 8000) return;
      this.room?.message(conn, e.data, Date.now());
    });
    server.addEventListener("close", gone);
    server.addEventListener("error", gone);
    this.run();
    return new Response(null, { status: 101, webSocket: client });
  }

  /// Keep the game moving while anyone is connected.
  run() {
    if (this.timer) return;
    this.timer = setInterval(() => {
      const now = Date.now();
      this.room.tick(now);
      const due = this.room.state === "play" ? now - this.savedAt > SAVE_MS : this.room.dirty;
      if (due) this.save();
    }, TICK_MS);
  }
  stop() {
    clearInterval(this.timer);
    this.timer = null;
    this.save(true);
    this.state.storage.setAlarm(Date.now() + 15 * 60e3);
  }
  async save() {
    if (!this.room) return;
    this.savedAt = Date.now();
    await this.state.storage.put("room", this.room.snapshot());
  }

  /// Runs a while after the last phone leaves: forget games nobody came back to.
  async alarm() {
    const now = Date.now();
    if (this.sockets > 0) return;
    if (!this.room || this.room.idle(now)) { this.room = null; await this.state.storage.deleteAll(); }
    else await this.state.storage.setAlarm(now + 15 * 60e3);
  }
}
