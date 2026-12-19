// One shared game: the lobby, who is in it, and the running game.
//
// This file knows nothing about the network or the clock. Whatever hosts it (the Cloudflare
// worker in worker.js, or a test) hands it connections and messages and calls tick().
// A connection is any object with send(object) and close().
//
// The game itself is the same rules the phone runs for solo play (games/rules). Each phone is
// sent only its own player's view, so nobody's phone ever holds an opponent's position.
import { createGame, addPlayer, addBot, removePlayer, startGame, step, setPos, act, viewFor, publicSetup, end } from "../../rules/src/game.js";
import { makeField } from "../../rules/src/field.js";
import { RULES, CLASSES, THEMES, DIFFICULTY } from "../../rules/src/catalog.js";
import { shapeView } from "../../rules/src/shape.js";

export const PROTOCOL = 1;
export const MAX_PLAYERS = 24;
const MAX_BOTS = 8;                 // per side
const COUNTDOWN = 10;               // seconds between "start" and "go"
const LOBBY_GRACE = 120e3;          // a dropped phone keeps its place in the lobby this long
const GAME_GRACE = 240e3;           // ...and in a running game this long
const CAPTAIN_GRACE = 20e3;         // a captain who drops out hands over after this
const EMPTY_LIFE = 10 * 60e3;       // a room with nobody connected is forgotten after this
const POS_PER_SEC = 6;              // position messages beyond this rate are ignored
const ACTIONS = new Set(["pickup", "use", "attack", "fence_cancel"]);

const num = (v, lo, hi, or) => (Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : or);
const int = (v, lo, hi, or) => Math.round(num(v, lo, hi, or));

/// Take only what a captain is allowed to set, and keep every number inside sane limits.
export function cleanConfig(c) {
  if (!c || typeof c !== "object") return null;
  const mode = c.mode === "zombie" ? "zombie" : "ctf";
  const f = c.field || {};
  const lat = Number(f.origin?.lat), lng = Number(f.origin?.lng);
  if (!(Math.abs(lat) <= 90) || !(Math.abs(lng) <= 180)) return null;
  const teams = mode === "zombie" ? 0 : int(f.teams, 2, 4, 2);
  const field = {
    origin: { lat, lng }, shape: f.shape === "round" ? "round" : "rect",
    w: num(f.w, 30, 600, 160), h: num(f.h, 20, 600, 100), rot: num(f.rot, -720, 720, 0), teams,
  };
  const pt = (p) => (p && Number.isFinite(p.x) && Number.isFinite(p.y) && Math.hypot(p.x, p.y) <= 600 ? { x: p.x, y: p.y } : null);
  if (mode === "ctf" && Array.isArray(f.bases) && f.bases.length === teams && f.bases.every(pt)) field.bases = f.bases.map(pt);
  if (pt(f.jail)) field.jail = pt(f.jail);
  // Rules: only names the game already has, and only a value of the same kind.
  const rules = {};
  for (const [k, v] of Object.entries(c.rules || {})) {
    const base = RULES[mode][k];
    if (base === undefined || typeof v !== typeof base) continue;
    rules[k] = typeof v === "number" ? num(v, 0, 3 * 3600, base) : typeof v === "string" ? v.slice(0, 16) : v;
  }
  const sides = mode === "zombie" ? 2 : teams;
  const bots = Array.from({ length: sides }, (_, k) => int(c.bots?.[k], 0, MAX_BOTS, 0));
  return {
    mode, theme: THEMES[c.theme] ? c.theme : mode === "zombie" ? "waste" : "realm",
    diff: DIFFICULTY[c.diff] ? c.diff : "normal", rules, field, bots, practice: !!c.practice,
  };
}

function cleanLook(l) {
  return { skin: int(l?.skin, 0, 9, 1), hair: int(l?.hair, 0, 9, 1), hairC: int(l?.hairC, 0, 9, 0), fit: int(l?.fit, 0, 9, 0) };
}

export class Room {
  constructor(code, now = 0) {
    this.code = code;
    this.state = "lobby";            // "lobby", "play" or "over"
    this.roster = [];                // everyone who has joined, in the order they came
    this.captain = null;
    this.config = null;
    this.field = null;
    this.g = null;
    this.setup = null;
    this.n = 0;
    this.last = now;
    this.emptySince = now;
    this.overSent = 0;
    this.dirty = false;              // something worth saving has changed
  }

  // ---- connections ------------------------------------------------------------------------
  /// A text message from one phone.
  message(conn, text, now) {
    let m;
    try { m = JSON.parse(text); } catch { return; }
    if (!m || typeof m.t !== "string") return;
    if (m.t === "hello") return this.hello(conn, m, now);
    const p = this.roster.find((q) => q.conn === conn);
    if (!p) return conn.send({ t: "error", code: "hello_first", text: "Say hello first." });
    switch (m.t) {
      case "ping": return conn.send({ t: "pong" });
      case "pos": return this.pos(p, m, now);
      case "act": return this.act(p, m);
      case "config": return this.setConfig(p, m.config);
      case "team": return this.setTeam(p, m.team);
      case "start": return this.start(p, now);
      case "end": return this.endGame(p);
      case "again": return this.again(p);
      case "leave": return this.leave(p);
    }
  }

  hello(conn, m, now) {
    if (m.v !== PROTOCOL) return conn.send({ t: "error", code: "version", text: "This copy of the game is out of date. Update it to play with friends." });
    const key = typeof m.key === "string" && m.key.length >= 8 && m.key.length <= 80 ? m.key : null;
    if (!key) return conn.send({ t: "error", code: "bad_hello", text: "That phone could not be recognised." });
    let p = this.roster.find((q) => q.key === key);
    if (p) {
      // The same phone coming back: it takes its old place.
      if (p.conn && p.conn !== conn) { try { p.conn.close(); } catch {} }
    } else {
      if (this.roster.length >= MAX_PLAYERS) return conn.send({ t: "error", code: "full", text: "That game is full." });
      p = { id: "p" + ++this.n, key, team: 0, waiting: this.state !== "lobby", rate: 0, rateAt: 0 };
      this.roster.push(p);
      p.team = this.smallestTeam(p);
      if (!this.captain) this.captain = p.id;
    }
    p.conn = conn; p.offAt = null;
    p.name = String(m.name || "Player").trim().slice(0, 16) || "Player";
    p.cls = CLASSES[m.cls] ? m.cls : "scout";
    p.look = cleanLook(m.look);
    this.emptySince = null;
    this.dirty = true;
    this.sendLobby();
    // Coming back into a running game: catch up at once.
    if (this.g && !p.waiting && this.g.players[p.id]) {
      conn.send({ t: "setup", setup: this.setup });
      conn.send({ t: "view", view: this.viewOf(p) });
    }
  }

  /// A phone's connection has gone. Its player keeps their place for a while.
  closed(conn, now) {
    const p = this.roster.find((q) => q.conn === conn);
    if (!p) return;
    p.conn = null; p.offAt = now;
    if (!this.roster.some((q) => q.conn)) this.emptySince = now;
    this.sendLobby();
  }

  leave(p) {
    const conn = p.conn;
    this.drop(p);
    if (conn) { conn.send({ t: "closed", why: "left" }); try { conn.close(); } catch {} }
    this.sendLobby();
  }

  drop(p) {
    this.roster = this.roster.filter((q) => q !== p);
    if (this.g && this.g.players[p.id]) removePlayer(this.g, p.id);
    if (this.captain === p.id) this.passCaptain();
    this.dirty = true;
  }

  passCaptain() {
    const next = this.roster.find((q) => q.conn) || this.roster[0];
    this.captain = next ? next.id : null;
  }

  get connected() { return this.roster.filter((p) => p.conn).length; }

  /// True once nobody has been connected for long enough that the room can be forgotten.
  idle(now) { return this.emptySince != null && now - this.emptySince > EMPTY_LIFE; }

  // ---- the lobby --------------------------------------------------------------------------
  sides() { return !this.config ? 2 : this.config.mode === "zombie" ? 2 : this.config.field.teams; }

  smallestTeam(skip) {
    if (this.config?.mode === "zombie") return 0;       // everyone starts as a survivor
    const n = Array(this.sides()).fill(0);
    for (const q of this.roster) if (q !== skip && q.team < n.length) n[q.team]++;
    return n.indexOf(Math.min(...n));
  }

  setConfig(p, raw) {
    if (p.id !== this.captain) return p.conn?.send({ t: "error", code: "not_captain", text: "Only the captain can change the game." });
    if (this.state !== "lobby") return;
    const c = cleanConfig(raw);
    if (!c) return p.conn?.send({ t: "error", code: "bad_config", text: "That setup could not be used." });
    const modeChanged = !this.config || this.config.mode !== c.mode;
    this.config = c;
    this.field = makeField(c.field);
    // Anyone on a side that no longer exists is moved; a change of game deals sides afresh.
    for (const q of this.roster) if (modeChanged || q.team >= this.sides()) { q.team = 0; q.team = this.smallestTeam(q); }
    this.dirty = true;
    this.sendLobby();
  }

  setTeam(p, team) {
    if (this.state !== "lobby" || !Number.isInteger(team) || team < 0 || team >= this.sides()) return;
    p.team = team;
    this.dirty = true;
    this.sendLobby();
  }

  lobbyFor(p) {
    return {
      t: "lobby", v: PROTOCOL, code: this.code, you: p.id, captain: this.captain, state: this.state,
      players: this.roster.map((q) => ({ id: q.id, name: q.name, cls: q.cls, look: q.look, team: q.team, on: !!q.conn, waiting: !!q.waiting })),
      config: this.config, field: this.field,
    };
  }
  sendLobby() { for (const p of this.roster) if (p.conn) p.conn.send(this.lobbyFor(p)); }

  // ---- the game ---------------------------------------------------------------------------
  start(p, now, rand = Math.random) {
    if (p.id !== this.captain) return p.conn?.send({ t: "error", code: "not_captain", text: "Only the captain can start the game." });
    if (this.state !== "lobby") return;
    const c = this.config;
    if (!c) return p.conn?.send({ t: "error", code: "no_config", text: "Set the game up first." });
    const playing = this.roster.filter((q) => q.conn);
    if (!playing.length) return;
    const bots = [...c.bots];
    if (c.mode === "zombie") {
      // Somebody has to hunt. If nobody chose to, one player is picked; alone, the horde is computer-run.
      const hunters = playing.filter((q) => q.team === 1).length + bots[1];
      if (!hunters) {
        if (playing.length >= 2) playing[Math.floor(rand() * playing.length)].team = 1;
        else bots[1] = DIFFICULTY[c.diff].horde;
      }
      if (!playing.some((q) => q.team === 0) && !bots[0]) bots[0] = 3;
    }
    const g = createGame({ mode: c.mode, theme: c.theme, rules: c.rules, field: c.field, diff: c.diff, solo: false, seed: Math.floor(rand() * 0xffffff) + 1 });
    for (const q of this.roster) {
      q.waiting = !q.conn;
      if (!q.waiting) addPlayer(g, { id: q.id, name: q.name, cls: q.cls, look: q.look, team: q.team });
      q.ctx = null;
    }
    bots.forEach((n, team) => {
      for (let i = 0; i < n; i++) addBot(g, team, c.mode === "zombie" ? (team === 1 ? "zombie" : "survivor") : i % 2 === 0 ? "def" : "att");
    });
    startGame(g, COUNTDOWN);
    this.g = g;
    this.setup = { ...publicSetup(g), origin: g.field.origin, practice: c.practice };
    this.state = "play";
    this.last = now;
    this.overSent = 0;
    this.dirty = true;
    this.sendLobby();
    for (const q of this.roster) if (q.conn && !q.waiting) q.conn.send({ t: "setup", setup: this.setup });
  }

  viewOf(p) {
    const g = this.g;
    if (!p.ctx) p.ctx = { theme: g.theme, mode: g.mode, team: p.team, id: p.id, name: p.name };
    return shapeView(viewFor(g, p.id), p.ctx);
  }

  pos(p, m, now) {
    if (!this.g || this.state !== "play" || p.waiting) return;
    // A phone reports its position about once a second; anything far faster is dropped.
    if (now - p.rateAt >= 1000) { p.rateAt = now; p.rate = 0; }
    if (++p.rate > POS_PER_SEC) return;
    if (!Number.isFinite(m.x) || !Number.isFinite(m.y) || Math.hypot(m.x, m.y) > 5000) return;
    setPos(this.g, p.id, m.x, m.y, num(m.h, -720, 720, undefined), num(m.acc, 0, 5000, 0));
  }

  act(p, m) {
    const a = m.a;
    if (!this.g || this.state !== "play" || p.waiting || !a || !ACTIONS.has(a.t)) return;
    if (a.t === "pickup") return act(this.g, p.id, { t: "pickup", id: Number(a.id) });
    if (a.t === "use") return act(this.g, p.id, { t: "use", kind: String(a.kind).slice(0, 16), brg: num(a.brg, -720, 720, undefined), range: num(a.range, 0, 100, undefined) });
    act(this.g, p.id, { t: a.t });
  }

  endGame(p) {
    if (p.id !== this.captain || this.state !== "play" || !this.g) return;
    end(this.g, -1);
  }

  /// Back to the lobby with the same people and the same setup.
  again(p) {
    if (p.id !== this.captain || this.state === "lobby") return;
    this.g = null; this.setup = null;
    this.state = "lobby";
    for (const q of this.roster) { q.waiting = false; q.ctx = null; }
    this.dirty = true;
    this.sendLobby();
  }

  /// Move the game on. The host calls this a few times a second.
  tick(now) {
    const dt = Math.min(0.5, Math.max(0, (now - this.last) / 1000));
    this.last = now;
    // People who dropped out and never came back lose their place.
    for (const p of [...this.roster]) {
      if (p.conn || p.offAt == null) continue;
      const grace = this.state === "play" && !p.waiting ? GAME_GRACE : LOBBY_GRACE;
      if (now - p.offAt > grace) { this.drop(p); this.sendLobby(); }
      else if (p.id === this.captain && now - p.offAt > CAPTAIN_GRACE && this.roster.some((q) => q.conn)) { this.passCaptain(); this.dirty = true; this.sendLobby(); }
    }
    if (!this.g) return;
    if (this.state === "play") {
      step(this.g, dt);
      if (this.g.phase === "over") { this.state = "over"; this.dirty = true; this.sendLobby(); }
      else if (!Object.values(this.g.players).some((q) => !q.bot)) { end(this.g, -1); }   // everyone left
    } else if (this.state === "over") {
      // Keep saying how it ended, once a second, for phones that reconnect late.
      this.overSent += dt;
      if (this.overSent < 1) return;
      this.overSent = 0;
    }
    for (const p of this.roster) {
      if (p.waiting || !this.g.players[p.id]) continue;
      if (p.conn) p.conn.send({ t: "view", view: this.viewOf(p) });
      else if (this.g.out[p.id]?.length > 40) this.g.out[p.id].splice(0, this.g.out[p.id].length - 40);
    }
  }

  // ---- saving and loading -----------------------------------------------------------------
  /// Everything needed to carry on after the host restarts, as plain data.
  snapshot() {
    this.dirty = false;
    return {
      v: PROTOCOL, code: this.code, state: this.state, captain: this.captain, config: this.config, n: this.n,
      roster: this.roster.map(({ id, key, name, cls, look, team, waiting }) => ({ id, key, name, cls, look, team, waiting })),
      g: this.g, setup: this.setup,
    };
  }
  static restore(s, now) {
    const r = new Room(s.code, now);
    if (s.v !== PROTOCOL) return r;
    Object.assign(r, { state: s.state, captain: s.captain, config: s.config, n: s.n, g: s.g, setup: s.setup });
    r.field = s.config ? makeField(s.config.field) : null;
    r.roster = s.roster.map((p) => ({ ...p, conn: null, offAt: now, rate: 0, rateAt: 0 }));
    return r;
  }
}
