// Built from games/rules/src by `npm run build`. Do not edit by hand.
var LayrRules = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/api.js
  var api_exports = {};
  __export(api_exports, {
    call: () => call
  });

  // src/geo.js
  var D2R = Math.PI / 180;
  var dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  function bearing(a, b) {
    return (Math.atan2(b.x - a.x, b.y - a.y) / D2R + 360) % 360;
  }
  function move(p, brg, d) {
    const r = brg * D2R;
    return { x: p.x + Math.sin(r) * d, y: p.y + Math.cos(r) * d };
  }
  function inPoly(p, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const a = poly[i], b = poly[j];
      if (a.y > p.y !== b.y > p.y && p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x) inside = !inside;
    }
    return inside;
  }
  function distToSeg(p, a, b) {
    const dx = b.x - a.x, dy = b.y - a.y;
    const l2 = dx * dx + dy * dy;
    let t = l2 ? ((p.x - a.x) * dx + (p.y - a.y) * dy) / l2 : 0;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
  }
  function distToPoly(p, poly) {
    let m = Infinity;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) m = Math.min(m, distToSeg(p, poly[i], poly[j]));
    return m;
  }
  var cross = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  function segHit(a, b, c, d) {
    const d1 = cross(c, d, a), d2 = cross(c, d, b), d3 = cross(a, b, c), d4 = cross(a, b, d);
    return (d1 > 0 && d2 < 0 || d1 < 0 && d2 > 0) && (d3 > 0 && d4 < 0 || d3 < 0 && d4 > 0);
  }
  function polyArea(poly) {
    let s = 0;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) s += (poly[j].x + poly[i].x) * (poly[j].y - poly[i].y);
    return Math.abs(s / 2);
  }
  var clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  // src/field.js
  var SIZES = {
    S: { w: 90, h: 55, label: "Small" },
    M: { w: 160, h: 100, label: "Medium" },
    L: { w: 280, h: 170, label: "Large" },
    XL: { w: 460, h: 280, label: "Huge" }
  };
  function makeField(spec) {
    var _a;
    const f = {
      origin: spec.origin,
      shape: spec.shape || "rect",
      w: spec.w,
      h: spec.h,
      rot: ((spec.rot || 0) % 360 + 360) % 360,
      teams: (_a = spec.teams) != null ? _a : 2
    };
    const c = { x: 0, y: 0 };
    if (f.shape === "round") {
      f.boundary = [];
      for (let i = 0; i < 24; i++) f.boundary.push(move(c, f.rot + i * 15, f.w / 2));
    } else {
      const a = move(c, f.rot, f.w / 2), b = move(c, f.rot + 180, f.w / 2);
      f.boundary = [move(a, f.rot + 90, f.h / 2), move(a, f.rot - 90, f.h / 2), move(b, f.rot - 90, f.h / 2), move(b, f.rot + 90, f.h / 2)];
    }
    f.area = polyArea(f.boundary);
    f.bases = [];
    for (let k = 0; k < Math.max(1, f.teams); k++) {
      const dir = f.rot + k * 360 / Math.max(1, f.teams);
      f.bases.push(f.teams ? move(c, dir, reach(f, dir) * 0.72) : { x: 0, y: 0 });
    }
    const jr = Math.max(5, Math.min(9, Math.min(f.w, f.h) / 9));
    if (f.teams === 2) f.jail = { ...move(c, f.rot + 90, reach(f, f.rot + 90) - jr - 3), r: jr };
    else f.jail = { x: 0, y: 0, r: jr };
    if (spec.bases) spec.bases.forEach((b, k) => {
      if (f.bases[k] && territoryAt(f, b) === k) f.bases[k] = { x: b.x, y: b.y };
    });
    if (spec.jail && inField(f, spec.jail)) f.jail = { x: spec.jail.x, y: spec.jail.y, r: jr };
    return f;
  }
  function reach(f, dir) {
    let lo = 0, hi = Math.max(f.w, f.h);
    for (let i = 0; i < 20; i++) {
      const mid = (lo + hi) / 2;
      if (inPoly(move({ x: 0, y: 0 }, dir, mid), f.boundary)) lo = mid;
      else hi = mid;
    }
    return lo;
  }
  var inField = (f, p) => inPoly(p, f.boundary);
  var edgeDist = (f, p) => distToPoly(p, f.boundary);
  function territoryAt(f, p) {
    if (!inPoly(p, f.boundary)) return -1;
    return sectorAt(f, p);
  }
  function sectorAt(f, p) {
    if (f.teams < 2) return 0;
    const step2 = 360 / f.teams;
    const a = ((bearing({ x: 0, y: 0 }, p) - f.rot) % 360 + 360) % 360;
    return Math.round(a / step2) % f.teams;
  }
  function randomPoint(f, rand, margin = 4) {
    const R = Math.max(f.w, f.h) / 2;
    for (let i = 0; i < 200; i++) {
      const p = { x: (rand() * 2 - 1) * R, y: (rand() * 2 - 1) * R };
      if (inField(f, p) && edgeDist(f, p) >= margin) return p;
    }
    return { x: 0, y: 0 };
  }
  function edgePoint(f, rand, inset = 5) {
    const dir = rand() * 360;
    return move({ x: 0, y: 0 }, dir, Math.max(0, reach(f, dir) - inset));
  }
  function clampToField(f, p, inset = 2) {
    if (inField(f, p) && edgeDist(f, p) >= inset) return p;
    const dir = bearing({ x: 0, y: 0 }, p);
    return move({ x: 0, y: 0 }, dir, Math.max(0, Math.min(Math.hypot(p.x, p.y), reach(f, dir) - inset)));
  }

  // src/rng.js
  function mulberry(seed) {
    let a = seed >>> 0;
    return () => {
      a = a + 1831565813 >>> 0;
      let t = a;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function hash(...n) {
    let h = 2166136261;
    for (const v of n) {
      h ^= v | 0;
      h = Math.imul(h, 16777619);
      h ^= h >>> 13;
      h = Math.imul(h, 1540483477);
      h ^= h >>> 15;
    }
    return h >>> 0;
  }
  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
    return h >>> 0;
  }
  function rnd(g2) {
    g2.rs = g2.rs + 1831565813 >>> 0;
    let t = g2.rs;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  function weighted(r, table) {
    let total = 0;
    for (const k in table) total += table[k];
    let x = r * total;
    for (const k in table) {
      x -= table[k];
      if (x <= 0) return k;
    }
    return Object.keys(table)[0];
  }

  // src/catalog.js
  var CLASSES = {
    guard: {
      hp: 140,
      power: 1,
      senses: 0.9,
      loud: 1.25,
      reach: 2,
      craft: 1,
      carry: 5,
      plus: "Toughest. Tags from 2 m further.",
      minus: "Heavy steps: enemies sense you sooner."
    },
    scout: {
      hp: 90,
      power: 0.9,
      senses: 1.5,
      loud: 1,
      reach: 0,
      craft: 1,
      carry: 5,
      plus: "Senses enemies and hidden things from half again as far.",
      minus: "Light armour."
    },
    shadow: {
      hp: 80,
      power: 0.9,
      senses: 1,
      loud: 0.6,
      reach: 0,
      craft: 1,
      carry: 5,
      plus: "Quiet: enemies sense you much later.",
      minus: "Frail in a fight."
    },
    tinker: {
      hp: 100,
      power: 0.8,
      senses: 1,
      loud: 1,
      reach: 0,
      craft: 1.35,
      carry: 8,
      plus: "Bigger blasts, cheaper fences, deeper pockets.",
      minus: "Weak strikes."
    },
    striker: {
      hp: 85,
      power: 1.5,
      senses: 1,
      loud: 1.1,
      reach: 0,
      craft: 1,
      carry: 5,
      plus: "Hits half again as hard, recovers faster.",
      minus: "Glass jaw."
    }
  };
  var CLASS_IDS = Object.keys(CLASSES);
  var ITEMS = {
    bomb: { deep: true, use: "aim" },
    wire: { deep: true, use: "fence" },
    cutters: { deep: true, use: "tap" },
    medkit: { deep: true, use: "tap" },
    shield: { deep: true, use: "tap" },
    cloak: { deep: true, use: "tap" },
    radar: { deep: true, use: "tap" },
    decoy: { deep: true, use: "tap" },
    antidote: { deep: true, use: "tap" },
    crate: { objective: true }
  };
  var LOOT = {
    ctf: { bomb: 5, wire: 7, cutters: 2, medkit: 4, shield: 3, cloak: 3, radar: 3, decoy: 2 },
    zombie: { bomb: 4, wire: 5, antidote: 5, cloak: 3, radar: 3, decoy: 3, shield: 2 }
  };
  var TEAM_COLORS = ["#e5484d", "#3e8ef7", "#3fbf6a", "#f2b632"];
  var THEMES = {
    realm: {
      name: "The Realm",
      tag: "Swords, keeps and old magic",
      teams: ["Ember", "Tide", "Thorn", "Sun"],
      classes: { guard: "Knight", scout: "Ranger", shadow: "Rogue", tinker: "Artificer", striker: "Battlemage" },
      items: {
        bomb: ["Fire flask", "Throw it. Stuns everyone in the blast."],
        wire: ["Thornvine", "Collect enough to grow a thorn wall between two posts."],
        cutters: ["Hatchet", "Chops down one enemy wall nearby."],
        medkit: ["Healing draught", "Restores half your health."],
        shield: ["Ward stone", "Blocks the next tag, hit or blast."],
        cloak: ["Shadow cloak", "Enemies cannot sense you for a while."],
        radar: ["Scrying orb", "Shows where enemies are for ten seconds."],
        decoy: ["Will-o'-wisp", "Plants a false presence that spooks enemies."],
        antidote: ["Moonpetal", "Cures a bite."],
        crate: ["Supply chest", ""]
      },
      words: { base: "keep", jail: "dungeon", fence: "thorn wall", flag: "banner", fire: "archers" }
    },
    neon: {
      name: "Neon Grid",
      tag: "Chrome, signal and street crews",
      teams: ["Redline", "Bluewave", "Greenroom", "Goldchain"],
      classes: { guard: "Enforcer", scout: "Tracker", shadow: "Ghost", tinker: "Rigger", striker: "Blaster" },
      items: {
        bomb: ["EMP grenade", "Throw it. Stuns everyone in the blast."],
        wire: ["Fibre spool", "Collect enough to string a laser fence between two posts."],
        cutters: ["Splice key", "Shorts out one enemy fence nearby."],
        medkit: ["Nano patch", "Restores half your health."],
        shield: ["Hardlight plate", "Blocks the next tag, hit or blast."],
        cloak: ["Stealth field", "Enemies cannot sense you for a while."],
        radar: ["Ping drone", "Shows where enemies are for ten seconds."],
        decoy: ["Ghost signal", "Plants a false presence that spooks enemies."],
        antidote: ["Purge shot", "Cures a bite."],
        crate: ["Data cache", ""]
      },
      words: { base: "node", jail: "lockup", fence: "laser fence", flag: "core", fire: "turrets" }
    },
    waste: {
      name: "The Wasteland",
      tag: "Rust, grit and whatever you can find",
      teams: ["Rust", "Ash", "Moss", "Dust"],
      classes: { guard: "Bruiser", scout: "Lookout", shadow: "Sneak", tinker: "Mechanic", striker: "Slugger" },
      items: {
        bomb: ["Flare", "Throw it. Stuns everyone in the blast."],
        wire: ["Razor wire", "Collect enough to string a barricade between two posts."],
        cutters: ["Bolt cutters", "Cuts one enemy barricade nearby."],
        medkit: ["First-aid tin", "Restores half your health."],
        shield: ["Scrap armour", "Blocks the next tag, hit or bite."],
        cloak: ["Dead scent", "The other side cannot sense you for a while."],
        radar: ["Motion tracker", "Shows where the other side is for ten seconds."],
        decoy: ["Noisemaker", "Draws the other side to the wrong place."],
        antidote: ["Antidote", "Cures a bite before you turn."],
        crate: ["Radio part", ""]
      },
      words: { base: "camp", jail: "pen", fence: "barricade", flag: "standard", fire: "snipers" }
    }
  };
  var DIFFICULTY = {
    training: { react: 5, label: "Boot camp", speed: 0.7, detect: 16, strike: 0, rivals: 1, horde: 2, grow: 0 },
    easy: { react: 4, label: "Easy", speed: 0.95, detect: 26, strike: 0.3, rivals: 2, horde: 3, grow: 120 },
    normal: { react: 2.5, label: "Normal", speed: 1.2, detect: 36, strike: 0.6, rivals: 3, horde: 4, grow: 90 },
    hard: { react: 1.5, label: "Hard", speed: 1.5, detect: 48, strike: 0.85, rivals: 4, horde: 5, grow: 60 },
    nightmare: { react: 0.7, label: "Nightmare", speed: 1.9, detect: 64, strike: 1, rivals: 5, horde: 7, grow: 40 }
  };
  var RULES = {
    ctf: {
      depth: "quick",
      // "quick": pure tag.  "deep": items, health, battles.
      tagR: 8,
      // get this close to an intruder on your land to capture them
      grabR: 8,
      // get this close to a flag to take it
      baseR: 10,
      // carry the flag this close to your base to score
      capture: "jail",
      // "jail": walk to jail and serve time.  "home": walk home and respawn.
      jailTime: 60,
      respawnTime: 60,
      oobGrace: 10,
      // seconds outside the boundary before you are sent to jail
      safeTime: 20,
      // seconds nobody can tag you after you are freed
      capsToWin: 3,
      timeLimit: 20 * 60,
      matesOnMap: true,
      flagDrop: "return",
      // "return": a dropped flag goes straight home.  "stay": it lies where it fell.
      flagReturnT: 30,
      jailbreak: false,
      // a free teammate who reaches the jail releases everyone on their team
      battleR: 25,
      turfDps: 4,
      // health lost per second while fighting on enemy land
      turretR: 18,
      // ...and, more slowly, whenever this close to the enemy flag stand
      turretDps: 2,
      strike: 14,
      strikeCool: 2.5,
      bombR: 9,
      bombFuse: 4,
      bombStun: 15,
      bombDmg: 30,
      fenceWire: 3,
      fenceMax: 40,
      fenceStun: 10,
      fenceDmg: 20,
      scanR: 70,
      pickR: 7
    },
    zombie: {
      depth: "deep",
      surviveTime: 10 * 60,
      headStart: 30,
      // seconds survivors get before the hunters are released
      biteR: 7,
      infect: "timer",
      // "timer": a bite turns you after infectTime unless cured.  "instant": at once.
      infectTime: 45,
      oobGrace: 10,
      safeTime: 12,
      shoveR: 10,
      shoveStun: 8,
      shoveCool: 30,
      crates: 5,
      crateBonus: 40,
      // each radio part brings rescue this many seconds closer
      bombR: 9,
      bombFuse: 4,
      bombStun: 15,
      bombDmg: 0,
      fenceWire: 3,
      fenceMax: 40,
      fenceStun: 12,
      fenceDmg: 0,
      scanR: 70,
      pickR: 7,
      matesOnMap: true
    }
  };
  var WARN_BANDS = [60, 30, 15];
  function classStats(cls) {
    return CLASSES[cls] || CLASSES.guard;
  }
  function itemName(theme, kind) {
    var _a;
    return ((_a = (THEMES[theme] || THEMES.realm).items[kind]) == null ? void 0 : _a[0]) || kind;
  }

  // src/bots.js
  function stepBots(g2, dt, act2) {
    const D = DIFFICULTY[g2.diff] || DIFFICULTY.normal;
    for (const id of g2.order.slice()) {
      const b = g2.players[id];
      if (!b || !b.bot || b.stunT > 0) continue;
      if (g2.mode === "ctf") ctfBot(g2, b, D, dt, act2);
      else if (b.team === 1) hunterBot(g2, b, D, dt);
      else survivorBot(g2, b, D, dt, act2);
    }
  }
  function walk(g2, b, to, speed, dt) {
    const d = dist(b, to);
    if (d < 0.05) return true;
    const h = bearing(b, to);
    const n = clampToField(g2.field, move(b, h, Math.min(d, speed * dt)), 1);
    b.heading = h;
    b.x = n.x;
    b.y = n.y;
    return d - speed * dt < 1.5;
  }
  function notices(b, e, range) {
    return dist(b, e) <= range * classStats(e.cls).loud * (e.cloakT > 0 ? 0.2 : 1);
  }
  function wander(g2, b, speed, dt, around, radius) {
    const ai = b.ai;
    ai.wpT = (ai.wpT || 0) - dt;
    if (!ai.wp || ai.wpT <= 0) {
      ai.wp = around ? clampToField(g2.field, move(around, rnd(g2) * 360, 6 + rnd(g2) * radius), 3) : randomPoint(g2.field, () => rnd(g2), 4);
      ai.wpT = 6 + rnd(g2) * 9;
    }
    if (walk(g2, b, ai.wp, speed, dt)) ai.wp = null;
  }
  function ctfBot(g2, b, D, dt, act2) {
    const f = g2.field, r = g2.rules, ai = b.ai;
    if (b.st === "captured") {
      ai.flank = null;
      return void walk(g2, b, f.jail, D.speed * 1.1, dt);
    }
    if (b.st === "downed") {
      ai.flank = null;
      return void walk(g2, b, f.bases[b.team], D.speed * 1.1, dt);
    }
    const foes = g2.order.map((id) => g2.players[id]).filter((e) => e.team !== b.team && e.st === "active" && e.hasPos);
    if (r.depth === "deep" && D.strike > 0 && b.cool <= 0 && foes.some((e) => dist(e, b) <= r.battleR) && rnd(g2) < D.strike * dt) act2(g2, b.id, { t: "attack" });
    if (b.carrying >= 0) return void walk(g2, b, f.bases[b.team], D.speed * 1.05, dt);
    const defend = () => {
      let tgt = null, bd = Infinity;
      for (const e of foes) {
        if (territoryAt(f, e) !== b.team) continue;
        if (!notices(b, e, D.detect) && !(e.carrying === b.team && notices(b, e, D.detect * 1.6))) continue;
        const d = dist(b, e);
        if (d < bd) {
          bd = d;
          tgt = e;
        }
      }
      if (!tgt) {
        for (const d of g2.decoys) if (d.team !== b.team && territoryAt(f, d) === b.team && dist(b, d) <= D.detect) tgt = d;
      }
      if (tgt) {
        ai.alert = (ai.alert || 0) + dt;
        if (ai.alert >= D.react) {
          ai.wp = null;
          return void walk(g2, b, tgt, D.speed, dt);
        }
      } else ai.alert = Math.max(0, (ai.alert || 0) - dt * 0.5);
      wander(g2, b, D.speed * 0.7, dt, f.bases[b.team], Math.min(f.w, f.h) * 0.3);
    };
    if (ai.role !== "att") return defend();
    if (ai.target == null || ai.target === b.team) {
      const others = [];
      for (let k = 0; k < f.teams; k++) if (k !== b.team) others.push(k);
      ai.target = others[Math.floor(rnd(g2) * others.length)];
    }
    const fl = g2.flags[ai.target];
    if (!fl || fl.state === "carried") return defend();
    if (!ai.flank) {
      const d = dist(b, fl), h = bearing(b, fl);
      const side = rnd(g2) < 0.5 ? -1 : 1;
      ai.flank = clampToField(f, move(move(b, h, d * 0.55), h + 90 * side, d * (0.15 + rnd(g2) * 0.3)), 4);
      ai.flanked = false;
    }
    if (!ai.flanked) {
      if (walk(g2, b, ai.flank, D.speed, dt)) ai.flanked = true;
    } else walk(g2, b, fl, D.speed, dt);
  }
  function hunterBot(g2, b, D, dt) {
    if (g2.holdT > 0) return;
    const ai = b.ai;
    const prey = g2.order.map((id) => g2.players[id]).filter((e) => e.team === 0 && e.st === "active" && e.hasPos);
    let tgt = null, bd = Infinity;
    for (const e of prey) {
      if (!notices(b, e, D.detect)) continue;
      const d = dist(b, e);
      if (d < bd) {
        bd = d;
        tgt = e;
      }
    }
    for (const d of g2.decoys) if (d.team === 0 && dist(b, d) <= D.detect * 1.3 && dist(b, d) < bd) {
      bd = dist(b, d);
      tgt = d;
    }
    if (tgt) {
      ai.wp = null;
      return void walk(g2, b, tgt, D.speed * 1.1, dt);
    }
    ai.wpT = (ai.wpT || 0) - dt;
    if (!ai.wp || ai.wpT <= 0) {
      const sniff = prey.length && rnd(g2) < D.strike * 0.6;
      const near2 = sniff ? prey[Math.floor(rnd(g2) * prey.length)] : null;
      ai.wp = near2 ? clampToField(g2.field, move(near2, rnd(g2) * 360, 15 + rnd(g2) * 40), 3) : randomPoint(g2.field, () => rnd(g2), 4);
      ai.wpT = 8 + rnd(g2) * 10;
    }
    if (walk(g2, b, ai.wp, D.speed * 0.6, dt)) ai.wp = null;
  }
  function survivorBot(g2, b, D, dt, act2) {
    var _a;
    const hunters = g2.order.map((id2) => g2.players[id2]).filter((e) => e.team === 1 && e.hasPos && e.stunT <= 0);
    let z = null, bd = 40;
    for (const e of hunters) {
      const d = dist(b, e);
      if (d < bd) {
        bd = d;
        z = e;
      }
    }
    if (z) {
      if (bd <= g2.rules.shoveR - 1 && b.cool <= 0) act2(g2, b.id, { t: "attack" });
      if (b.bittenT > 0 && b.inv.antidote) act2(g2, b.id, { t: "use", kind: "antidote" });
      let away = bearing(z, b);
      let to = clampToField(g2.field, move(b, away, 14), 3);
      if (dist(to, b) < 6) to = clampToField(g2.field, move(b, away + ((_a = b.ai).turn || (_a.turn = rnd(g2) < 0.5 ? 80 : -80)), 14), 3);
      b.ai.wp = null;
      return void walk(g2, b, to, 1.15, dt);
    }
    b.ai.turn = 0;
    let it = null, id = Infinity;
    for (const i of g2.items) {
      const d = dist(b, i);
      if (d < id) {
        id = d;
        it = i;
      }
    }
    if (it && id <= g2.rules.pickR) {
      act2(g2, b.id, { t: "pickup", id: it.id });
      return;
    }
    if (it && id < 60) return void walk(g2, b, it, 0.9, dt);
    wander(g2, b, 0.8, dt);
  }

  // src/game.js
  var HOLD_R = 9;
  var EDGE_SLACK = 3;
  var BOT_NAMES = ["Bramble", "Wick", "Thistle", "Mote", "Quill", "Fennel", "Rook", "Sable", "Pike", "Juno", "Cinder", "Vesper", "Marrow", "Tansy", "Flint", "Oriel"];
  function createGame(cfg) {
    var _a;
    const mode = cfg.mode === "zombie" ? "zombie" : "ctf";
    const rules = { ...RULES[mode], ...cfg.rules || {} };
    const spec = { ...cfg.field, teams: mode === "zombie" ? 0 : clamp(cfg.field.teams || 2, 2, 4) };
    return {
      mode,
      theme: cfg.theme || (mode === "zombie" ? "waste" : "realm"),
      rules,
      field: makeField(spec),
      diff: DIFFICULTY[cfg.diff] ? cfg.diff : "normal",
      solo: !!cfg.solo,
      rs: ((_a = cfg.seed) != null ? _a : 1) >>> 0,
      t: 0,
      phase: "lobby",
      cd: 0,
      holdT: 0,
      timeLeft: mode === "ctf" ? rules.timeLimit : rules.surviveTime,
      players: {},
      order: [],
      flags: [],
      items: [],
      fences: [],
      bombs: [],
      decoys: [],
      score: [],
      winner: null,
      nid: 1,
      out: {},
      dripT: 0,
      growT: 0,
      crates: 0,
      cratesFound: 0,
      bots: 0
    };
  }
  function addPlayer(g2, s) {
    var _a, _b, _c, _d, _e;
    const c = classStats(s.cls);
    const p = {
      id: s.id,
      name: s.name || "Player",
      team: (_a = s.team) != null ? _a : 0,
      cls: s.cls || "guard",
      look: s.look || null,
      bot: !!s.bot,
      x: (_b = s.x) != null ? _b : 0,
      y: (_c = s.y) != null ? _c : 0,
      px: (_d = s.x) != null ? _d : 0,
      py: (_e = s.y) != null ? _e : 0,
      heading: 0,
      acc: 0,
      hasPos: !!s.bot,
      st: "active",
      hp: c.hp,
      maxHp: c.hp,
      zone: -1,
      jailT: 0,
      respT: 0,
      stunT: 0,
      stunAt: null,
      safeT: 0,
      oobT: 0,
      fenceSafe: 0,
      cool: 0,
      cloakT: 0,
      shieldT: 0,
      radarT: 0,
      bittenT: 0,
      inv: {},
      carrying: -1,
      fenceA: null,
      inJail: false,
      inBase: false,
      known: {},
      nag: {},
      stats: { tags: 0, caught: 0, caps: 0, grabs: 0, returns: 0, items: 0, dist: 0, hits: 0, downs: 0, bites: 0, crates: 0, stuns: 0, fences: 0, survived: 0 },
      ai: s.bot ? { role: s.role || "def" } : null
    };
    g2.players[p.id] = p;
    g2.order.push(p.id);
    g2.out[p.id] = [];
    return p;
  }
  function addBot(g2, team, role, at) {
    const id = "bot" + ++g2.bots;
    const cls = ["guard", "scout", "shadow", "tinker", "striker"][Math.floor(rnd(g2) * 5)];
    const look = { skin: Math.floor(rnd(g2) * 5), hair: Math.floor(rnd(g2) * 5), hairC: Math.floor(rnd(g2) * 6), fit: Math.floor(rnd(g2) * 6) };
    return addPlayer(g2, { id, name: BOT_NAMES[(g2.bots - 1) % BOT_NAMES.length], team, cls, look, bot: true, role, x: at == null ? void 0 : at.x, y: at == null ? void 0 : at.y });
  }
  function startGame(g2, countdown = 5) {
    const f = g2.field, r = g2.rules, rand = () => rnd(g2);
    g2.phase = "countdown";
    g2.cd = countdown;
    g2.score = Array(Math.max(2, f.teams)).fill(0);
    if (g2.mode === "ctf") {
      g2.flags = f.bases.map((b, k) => ({ team: k, x: b.x, y: b.y, state: "home", carrier: null, dropT: 0 }));
      for (const p of list(g2)) if (p.bot) Object.assign(p, jitter(g2, f.bases[p.team], 6));
      if (r.depth === "deep") for (let i = itemTarget(g2); i > 0; i--) spawnItem(g2);
    } else {
      g2.holdT = r.headStart + countdown;
      for (const p of list(g2)) if (p.bot) Object.assign(p, p.team === 1 ? edgePoint(f, rand, 4) : jitter(g2, { x: 0, y: 0 }, 10));
      g2.crates = r.crates;
      for (let i = 0; i < r.crates; i++) spawnItem(g2, "crate");
      for (let i = itemTarget(g2); i > 0; i--) spawnItem(g2);
    }
    for (const p of list(g2)) {
      p.px = p.x;
      p.py = p.y;
    }
  }
  var list = (g2) => g2.order.map((id) => g2.players[id]);
  var jitter = (g2, c, r) => move(c, rnd(g2) * 360, rnd(g2) * r);
  var itemTarget = (g2) => clamp(Math.round(g2.field.area / 900), 8, 36);
  var deep = (g2) => g2.rules.depth === "deep";
  function spawnItem(g2, kind) {
    const f = g2.field;
    let p;
    for (let i = 0; i < 30; i++) {
      p = randomPoint(f, () => rnd(g2), 5);
      if (!f.bases.some((b) => dist(b, p) < 12) || f.teams === 0) break;
    }
    const it = { id: g2.nid++, kind: kind || weighted(rnd(g2), LOOT[g2.mode]), x: p.x, y: p.y };
    g2.items.push(it);
    return it;
  }
  function say(g2, id, k, d) {
    if (g2.out[id]) g2.out[id].push(d ? { k, ...d } : { k });
  }
  function sayTeam(g2, team, k, d, except) {
    for (const p of list(g2)) if (p.team === team && p.id !== except) say(g2, p.id, k, d);
  }
  function sayAll(g2, k, d) {
    for (const id of g2.order) say(g2, id, k, d);
  }
  function nag(g2, p, k, every, d) {
    var _a;
    if (((_a = p.nag[k]) != null ? _a : -1e9) + every > g2.t) return;
    p.nag[k] = g2.t;
    say(g2, p.id, k, d);
  }
  function drain(g2, id) {
    const o = g2.out[id] || [];
    g2.out[id] = [];
    return o;
  }
  function setPos(g2, id, x, y, heading, acc) {
    const p = g2.players[id];
    if (!p || !Number.isFinite(x) || !Number.isFinite(y)) return;
    if (!p.hasPos) {
      p.px = x;
      p.py = y;
    }
    p.x = x;
    p.y = y;
    p.hasPos = true;
    if (Number.isFinite(heading)) p.heading = heading;
    p.acc = Number.isFinite(acc) ? acc : 0;
  }
  function canAct(g2, p) {
    return p.st === "active" && p.stunT <= 0 && p.hasPos && !(g2.mode === "zombie" && p.team === 1 && g2.holdT > 0);
  }
  function act(g2, id, a) {
    const p = g2.players[id];
    if (!p || g2.phase !== "play" || !a) return;
    if (a.t === "fence_cancel") {
      p.fenceA = null;
      return;
    }
    if (!canAct(g2, p)) return nag(g2, p, "cant_act", 3);
    if (a.t === "pickup") return pickup(g2, p, a.id);
    if (a.t === "use") return useItem(g2, p, a);
    if (a.t === "attack") return attack(g2, p);
  }
  function pickup(g2, p, itemId) {
    if (g2.mode === "zombie" && p.team === 1) return;
    const i = g2.items.findIndex((it2) => it2.id === itemId);
    if (i < 0) return;
    const it = g2.items[i];
    if (dist(p, it) > g2.rules.pickR + 2) return say(g2, p.id, "too_far");
    if (it.kind === "crate") {
      g2.items.splice(i, 1);
      g2.cratesFound++;
      g2.timeLeft = Math.max(1, g2.timeLeft - g2.rules.crateBonus);
      p.stats.crates++;
      return sayAll(g2, "crate", { name: p.name, n: g2.cratesFound, of: g2.crates, s: g2.rules.crateBonus });
    }
    const held = Object.values(p.inv).reduce((a, b) => a + b, 0);
    if (held >= classStats(p.cls).carry) return say(g2, p.id, "full");
    g2.items.splice(i, 1);
    p.inv[it.kind] = (p.inv[it.kind] || 0) + 1;
    p.stats.items++;
    say(g2, p.id, "got", { kind: it.kind });
  }
  function spend(p, kind, n = 1) {
    p.inv[kind] -= n;
    if (p.inv[kind] <= 0) delete p.inv[kind];
  }
  function useItem(g2, p, a) {
    const r = g2.rules, kind = a.kind, c = classStats(p.cls);
    if (!ITEMS[kind] || !(p.inv[kind] > 0)) return;
    if (kind === "bomb") {
      const at = move(p, Number.isFinite(a.brg) ? a.brg : p.heading, clamp(a.range || 15, 5, 35));
      const b = { id: g2.nid++, x: at.x, y: at.y, t: r.bombFuse, by: p.id, team: p.team, r: r.bombR * c.craft };
      g2.bombs.push(b);
      spend(p, kind);
      say(g2, p.id, "thrown", { s: r.bombFuse });
      for (const e of list(g2)) if (e.team !== p.team && e.hasPos && dist(e, b) <= b.r + 4) say(g2, e.id, "incoming", { s: r.bombFuse });
    } else if (kind === "wire") {
      const need = Math.max(1, Math.round(r.fenceWire / c.craft));
      if (p.inv.wire < need) return say(g2, p.id, "need_wire", { have: p.inv.wire, need });
      if (!p.fenceA) {
        p.fenceA = { x: p.x, y: p.y };
        return say(g2, p.id, "post_a", { max: r.fenceMax });
      }
      const d = dist(p.fenceA, p);
      if (d < 4) return say(g2, p.id, "fence_short");
      if (d > r.fenceMax) return say(g2, p.id, "fence_long", { max: r.fenceMax, d: Math.round(d) });
      g2.fences.push({ id: g2.nid++, a: p.fenceA, b: { x: p.x, y: p.y }, team: p.team, by: p.id, hp: 3 });
      p.fenceA = null;
      spend(p, kind, need);
      p.stats.fences++;
      say(g2, p.id, "fence_built", { d: Math.round(d) });
      sayTeam(g2, p.team, "mate_fence", { name: p.name }, p.id);
    } else if (kind === "cutters") {
      let best = null, bd = 10;
      for (const fc of g2.fences) {
        if (fc.team === p.team) continue;
        const d = distToSeg(p, fc.a, fc.b);
        if (d <= bd) {
          bd = d;
          best = fc;
        }
      }
      if (!best) return say(g2, p.id, "no_fence");
      g2.fences = g2.fences.filter((x) => x !== best);
      spend(p, kind);
      say(g2, p.id, "fence_cut");
      sayTeam(g2, best.team, "fence_lost");
    } else if (kind === "medkit") {
      if (p.hp >= p.maxHp) return say(g2, p.id, "full_hp");
      p.hp = Math.min(p.maxHp, p.hp + p.maxHp * 0.5);
      spend(p, kind);
      say(g2, p.id, "healed");
    } else if (kind === "shield") {
      p.shieldT = 60;
      spend(p, kind);
      say(g2, p.id, "shield_on", { s: 60 });
    } else if (kind === "cloak") {
      p.cloakT = 45;
      spend(p, kind);
      say(g2, p.id, "cloak_on", { s: 45 });
    } else if (kind === "radar") {
      p.radarT = 10;
      spend(p, kind);
      say(g2, p.id, "radar_on", { s: 10 });
    } else if (kind === "decoy") {
      g2.decoys.push({ id: g2.nid++, x: p.x, y: p.y, team: p.team, t: 60 });
      spend(p, kind);
      say(g2, p.id, "decoy_on", { s: 60 });
    } else if (kind === "antidote") {
      if (p.bittenT <= 0) return say(g2, p.id, "not_bitten");
      p.bittenT = 0;
      p.safeT = 20;
      spend(p, kind);
      say(g2, p.id, "cured");
      sayTeam(g2, p.team, "mate_cured", { name: p.name }, p.id);
    }
  }
  function attack(g2, p) {
    const r = g2.rules, c = classStats(p.cls);
    if (p.cool > 0) return;
    if (g2.mode === "zombie") {
      if (p.team !== 0) return;
      let n = 0;
      for (const z of list(g2)) if (z.team === 1 && z.hasPos && dist(z, p) <= r.shoveR) {
        stun(g2, z, r.shoveStun * c.power, "shove");
        n++;
      }
      p.cool = n ? r.shoveCool / (p.cls === "striker" ? 1.3 : 1) : 5;
      p.stats.stuns += n;
      return say(g2, p.id, n ? "shoved" : "shove_miss", { n });
    }
    if (!deep(g2)) return;
    const e = nearestEnemy(g2, p, r.battleR);
    if (!e) return nag(g2, p, "no_target", 3);
    const d = dist(p, e);
    const dmg = Math.round(r.strike * c.power * (1 - 0.4 * (d / r.battleR)));
    p.cool = r.strikeCool * (p.cls === "striker" ? 0.75 : 1);
    if (absorb(g2, e)) return say(g2, p.id, "blocked", { name: e.name });
    p.stats.hits++;
    say(g2, p.id, "hit", { dmg, name: e.name });
    say(g2, e.id, "struck", { dmg, name: p.name });
    hurt(g2, e, dmg, p);
  }
  function nearestEnemy(g2, p, range) {
    let best = null, bd = range;
    for (const e of list(g2)) {
      if (e.team === p.team || e.st !== "active" || !e.hasPos) continue;
      const d = dist(p, e);
      if (d <= bd) {
        bd = d;
        best = e;
      }
    }
    return best;
  }
  function absorb(g2, p) {
    if (p.shieldT <= 0) return false;
    p.shieldT = 0;
    p.safeT = Math.max(p.safeT, 6);
    say(g2, p.id, "shield_broke");
    return true;
  }
  function stun(g2, p, secs, why) {
    p.stunT = Math.max(p.stunT, secs);
    p.stunAt = { x: p.x, y: p.y };
    say(g2, p.id, "stunned", { s: Math.round(secs), why });
  }
  function hurt(g2, p, dmg, by) {
    if (!deep(g2) || g2.mode !== "ctf" || p.st !== "active") return;
    p.hp -= dmg;
    if (p.hp <= 0) down(g2, p, by);
  }
  function dropFlag(g2, p) {
    if (p.carrying < 0) return;
    const fl = g2.flags[p.carrying];
    p.carrying = -1;
    if (!fl) return;
    fl.carrier = null;
    if (g2.rules.flagDrop === "stay") {
      fl.state = "dropped";
      fl.x = p.x;
      fl.y = p.y;
      fl.dropT = g2.rules.flagReturnT;
      sayAll(g2, "flag_dropped", { team: fl.team });
    } else sendFlagHome(g2, fl, null);
  }
  function sendFlagHome(g2, fl, by) {
    const b = g2.field.bases[fl.team];
    fl.state = "home";
    fl.x = b.x;
    fl.y = b.y;
    fl.carrier = null;
    if (by) by.stats.returns++;
    sayAll(g2, "flag_home", { team: fl.team, name: by == null ? void 0 : by.name });
  }
  function capture(g2, p, why, by) {
    const r = g2.rules;
    dropFlag(g2, p);
    p.stats.caught++;
    p.fenceA = null;
    if (by) {
      by.stats.tags++;
      say(g2, by.id, "you_tagged", { name: p.name });
    }
    if (r.capture === "jail" || why === "oob") {
      p.st = "captured";
      p.jailT = r.jailTime;
      p.inJail = false;
    } else {
      p.st = "downed";
      p.respT = r.respawnTime;
      p.inBase = false;
      p.hp = 0;
    }
    say(g2, p.id, "captured", { why, by: by == null ? void 0 : by.name, to: p.st === "captured" ? "jail" : "home", s: p.st === "captured" ? r.jailTime : r.respawnTime });
    sayTeam(g2, p.team, "mate_captured", { name: p.name }, p.id);
  }
  function down(g2, p, by) {
    dropFlag(g2, p);
    p.st = "downed";
    p.hp = 0;
    p.respT = g2.rules.respawnTime;
    p.inBase = false;
    p.fenceA = null;
    if (by) {
      by.stats.downs++;
      say(g2, by.id, "you_downed", { name: p.name });
    }
    say(g2, p.id, "downed", { by: by == null ? void 0 : by.name, s: g2.rules.respawnTime });
    sayTeam(g2, p.team, "mate_down", { name: p.name }, p.id);
  }
  function release(g2, p, why) {
    p.st = "active";
    p.jailT = 0;
    p.inJail = false;
    p.safeT = g2.rules.safeTime;
    say(g2, p.id, "freed", { why, s: g2.rules.safeTime });
  }
  function step(g2, dt) {
    g2.t += dt;
    if (g2.phase === "countdown") {
      g2.cd -= dt;
      if (g2.holdT > 0) g2.holdT -= dt;
      if (g2.cd <= 0) {
        g2.phase = "play";
        sayAll(g2, "go");
      }
      return;
    }
    if (g2.phase !== "play") return;
    g2.timeLeft -= dt;
    if (g2.holdT > 0) {
      g2.holdT -= dt;
      if (g2.holdT <= 0) sayAll(g2, "released");
    }
    stepBots(g2, dt, act);
    const ps = list(g2);
    for (const p of ps) tick(g2, p, dt);
    stepFences(g2, ps);
    stepBombs(g2, ps, dt);
    for (const d of g2.decoys) d.t -= dt;
    g2.decoys = g2.decoys.filter((d) => d.t > 0);
    if (g2.mode === "ctf") stepCtf(g2, ps, dt);
    else stepZombie(g2, ps, dt);
    if (deep(g2)) {
      g2.dripT += dt;
      if (g2.dripT >= 40) {
        g2.dripT = 0;
        if (g2.items.filter((i) => i.kind !== "crate").length < itemTarget(g2)) spawnItem(g2);
      }
    }
    for (const p of list(g2)) {
      p.px = p.x;
      p.py = p.y;
    }
    checkEnd(g2);
  }
  function tick(g2, p, dt) {
    if (!p.hasPos) return;
    const f = g2.field, r = g2.rules;
    const moved = Math.hypot(p.x - p.px, p.y - p.py);
    if (moved < 50) p.stats.dist += moved;
    for (const k of ["safeT", "cool", "cloakT", "shieldT", "radarT", "fenceSafe"]) if (p[k] > 0) p[k] = Math.max(0, p[k] - dt);
    p.zone = territoryAt(f, p);
    if (p.stunT > 0) {
      if (!p.stunAt || dist(p, p.stunAt) <= HOLD_R) {
        p.stunT -= dt;
        if (p.stunT <= 0) {
          p.stunT = 0;
          p.stunAt = null;
          say(g2, p.id, "recovered");
        }
      } else nag(g2, p, "hold_still", 5);
    }
    if (p.st === "active") {
      const inside = p.zone >= 0 || edgeDist(f, p) < EDGE_SLACK;
      if (inside) p.oobT = 0;
      else {
        if (p.oobT === 0) say(g2, p.id, "oob_warn", { s: r.oobGrace });
        p.oobT += dt;
        if (p.oobT >= r.oobGrace) {
          p.oobT = 0;
          if (g2.mode === "ctf") capture(g2, p, "oob");
          else if (p.team === 0) bite(g2, p, null, true);
          else stun(g2, p, 10, "oob");
        }
      }
    }
    if (p.st === "captured") {
      const inJ = dist(p, f.jail) <= f.jail.r + EDGE_SLACK;
      if (inJ && !p.inJail) say(g2, p.id, "jail_in", { s: Math.ceil(p.jailT) });
      p.inJail = inJ;
      if (inJ) {
        p.jailT -= dt;
        if (p.jailT <= 0) release(g2, p, "served");
      }
    }
    if (p.st === "downed") {
      const home = dist(p, f.bases[p.team]) <= r.baseR;
      if (home && !p.inBase) say(g2, p.id, "respawning", { s: Math.ceil(p.respT) });
      p.inBase = home;
      if (home) {
        p.respT -= dt;
        if (p.respT <= 0) {
          p.st = "active";
          p.hp = p.maxHp;
          p.safeT = 5;
          say(g2, p.id, "respawned");
        }
      }
    }
  }
  function stepFences(g2, ps) {
    if (!g2.fences.length) return;
    for (const p of ps) {
      if (!p.hasPos || p.fenceSafe > 0 || p.st !== "active") continue;
      const a = { x: p.px, y: p.py };
      const len = dist(a, p);
      if (len === 0 || len > 40) continue;
      for (const fc of g2.fences) {
        if (fc.team === p.team || fc.hp <= 0 || !segHit(a, p, fc.a, fc.b)) continue;
        p.fenceSafe = 6;
        p.known[fc.id] = 1;
        fc.hp--;
        sayTeam(g2, fc.team, "fence_trip");
        if (!absorb(g2, p)) {
          stun(g2, p, g2.rules.fenceStun, "fence");
          hurt(g2, p, g2.rules.fenceDmg, null);
        }
        break;
      }
    }
    if (g2.fences.some((fc) => fc.hp <= 0)) {
      for (const fc of g2.fences) if (fc.hp <= 0) sayTeam(g2, fc.team, "fence_lost");
      g2.fences = g2.fences.filter((fc) => fc.hp > 0);
    }
  }
  function stepBombs(g2, ps, dt) {
    if (!g2.bombs.length) return;
    for (const b of g2.bombs) {
      b.t -= dt;
      if (b.t > 0) continue;
      const by = g2.players[b.by];
      let hits = 0;
      for (const v of ps) {
        if (v.team === b.team || !v.hasPos || v.st !== "active" || dist(v, b) > b.r) continue;
        if (absorb(g2, v)) continue;
        hits++;
        stun(g2, v, g2.rules.bombStun, "blast");
        hurt(g2, v, g2.rules.bombDmg, by);
      }
      if (by) {
        by.stats.stuns += hits;
        say(g2, by.id, "bomb_result", { hits });
      }
      for (const v of ps) if (v.hasPos && dist(v, b) < 90) say(g2, v.id, "boom", { x: b.x, y: b.y, r: b.r });
    }
    g2.bombs = g2.bombs.filter((b) => b.t > 0);
  }
  function stepCtf(g2, ps, dt) {
    const f = g2.field, r = g2.rules;
    for (const fl of g2.flags) {
      if (fl.state === "carried") {
        const c = g2.players[fl.carrier];
        if (!c || c.st !== "active") {
          if (c) dropFlag(g2, c);
          else sendFlagHome(g2, fl, null);
          continue;
        }
        fl.x = c.x;
        fl.y = c.y;
        if (dist(c, f.bases[c.team]) <= r.baseR) {
          g2.score[c.team]++;
          c.stats.caps++;
          c.carrying = -1;
          const b = f.bases[fl.team];
          fl.state = "home";
          fl.x = b.x;
          fl.y = b.y;
          fl.carrier = null;
          sayAll(g2, "score", { team: c.team, name: c.name, flag: fl.team, n: g2.score[c.team] });
          if (g2.score[c.team] >= r.capsToWin) return end(g2, c.team);
        }
        continue;
      }
      if (fl.state === "dropped") {
        fl.dropT -= dt;
        if (fl.dropT <= 0) {
          sendFlagHome(g2, fl, null);
          continue;
        }
      }
      for (const q of ps) {
        if (!canAct(g2, q) || q.safeT > 0 || dist(q, fl) > r.grabR) continue;
        if (q.team === fl.team) {
          if (fl.state === "dropped") {
            sendFlagHome(g2, fl, q);
            break;
          }
        } else if (q.carrying < 0) {
          fl.state = "carried";
          fl.carrier = q.id;
          q.carrying = fl.team;
          q.stats.grabs++;
          sayAll(g2, "flag_taken", { team: fl.team, by: q.team, name: q.name });
          break;
        }
      }
    }
    for (const d of ps) {
      if (!canAct(g2, d) || d.zone !== d.team || d.safeT > 0) continue;
      const reach2 = r.tagR + classStats(d.cls).reach;
      for (const i of ps) {
        if (i.team === d.team || i.st !== "active" || !i.hasPos || i.zone !== d.team || i.safeT > 0) continue;
        if (dist(d, i) > reach2) continue;
        if (!absorb(g2, i)) capture(g2, i, "tag", d);
      }
    }
    if (r.jailbreak) {
      for (const q of ps) {
        if (!canAct(g2, q) || dist(q, f.jail) > f.jail.r) continue;
        for (const m of ps) if (m.team === q.team && m.st === "captured" && m.inJail) {
          release(g2, m, "jailbreak");
          say(g2, q.id, "you_freed", { name: m.name });
        }
      }
    }
    if (deep(g2)) {
      for (const p of ps) {
        if (p.st !== "active" || !p.hasPos) continue;
        let hot = 0;
        if (p.zone >= 0 && p.zone !== p.team && p.safeT <= 0) {
          if (dist(p, f.bases[p.zone]) <= r.turretR) hot = r.turretDps;
          for (const e of ps) if (e.team === p.zone && canAct(g2, e) && dist(e, p) <= r.battleR) {
            hot = r.turfDps;
            break;
          }
        }
        if (hot) {
          if (!p.underFire) say(g2, p.id, "under_fire");
          p.underFire = true;
          hurt(g2, p, hot * dt, null);
        } else {
          p.underFire = false;
          if (p.zone === p.team && p.hp < p.maxHp) p.hp = Math.min(p.maxHp, p.hp + 2 * dt);
        }
      }
    }
  }
  function stepZombie(g2, ps, dt) {
    const r = g2.rules;
    for (const z of ps) {
      if (z.team !== 1 || !canAct(g2, z)) continue;
      for (const s of ps) {
        if (s.team !== 0 || s.st !== "active" || !s.hasPos || s.safeT > 0) continue;
        if (dist(z, s) <= r.biteR) bite(g2, s, z);
      }
    }
    for (const s of ps) {
      if (s.team !== 0 || s.bittenT <= 0) continue;
      s.bittenT -= dt;
      if (s.bittenT <= 0) turn(g2, s);
    }
    const grow = DIFFICULTY[g2.diff].grow;
    if (g2.solo && grow > 0 && g2.holdT <= 0) {
      g2.growT += dt;
      if (g2.growT >= grow && ps.filter((p) => p.team === 1).length < 14) {
        g2.growT = 0;
        const b = addBot(g2, 1, "zombie", edgePoint(g2.field, () => rnd(g2), 4));
        b.px = b.x;
        b.py = b.y;
        sayAll(g2, "horde_grows");
      }
    }
  }
  function bite(g2, s, z, forced) {
    if (!forced && absorb(g2, s)) return;
    if (z) z.stats.bites++;
    if (g2.rules.infect === "instant" || s.bittenT > 0) return turn(g2, s, z);
    s.bittenT = g2.rules.infectTime;
    s.safeT = g2.rules.safeTime;
    say(g2, s.id, "bitten", { s: g2.rules.infectTime, by: z == null ? void 0 : z.name, oob: !!forced });
    if (z) say(g2, z.id, "you_bit", { name: s.name });
    sayTeam(g2, 0, "mate_bitten", { name: s.name }, s.id);
  }
  function turn(g2, s, z) {
    s.team = 1;
    s.bittenT = 0;
    s.stunT = 4;
    s.stunAt = null;
    s.inv = {};
    s.fenceA = null;
    s.stats.survived = Math.round(g2.t);
    s.turned = true;
    if (s.ai) s.ai = { role: "zombie" };
    if (z) say(g2, z.id, "you_turned", { name: s.name });
    sayAll(g2, "turned", { name: s.name, id: s.id });
  }
  function checkEnd(g2) {
    if (g2.phase !== "play") return;
    if (g2.mode === "zombie") {
      if (!list(g2).some((p) => p.team === 0)) return end(g2, 1);
      if (g2.timeLeft <= 0) return end(g2, 0);
    } else if (g2.timeLeft <= 0) {
      const top = Math.max(...g2.score);
      const leaders = g2.score.map((s, k) => s === top ? k : -1).filter((k) => k >= 0 && k < g2.field.teams);
      end(g2, leaders.length === 1 ? leaders[0] : -1);
    }
  }
  function end(g2, winner) {
    if (g2.phase === "over") return;
    g2.phase = "over";
    g2.winner = winner;
    for (const p of list(g2)) if (g2.mode === "zombie" && !p.turned && p.team === 0) p.stats.survived = Math.round(g2.t);
    sayAll(g2, "over", { winner });
  }
  function threatBand(g2, p) {
    if (!p.hasPos) return 0;
    const mySenses = classStats(p.cls).senses;
    let band = 0;
    const feel = (d, k) => {
      for (let b = 3; b >= 1; b--) if (d <= WARN_BANDS[b - 1] * k) {
        band = Math.max(band, b);
        break;
      }
    };
    for (const e of list(g2)) {
      if (e.team === p.team || !e.hasPos || e.st !== "active") continue;
      feel(dist(p, e), mySenses * classStats(e.cls).loud * (e.cloakT > 0 ? 0.15 : 1));
    }
    for (const d of g2.decoys) if (d.team !== p.team) feel(dist(p, d), mySenses);
    return band;
  }
  var r1 = (n) => Math.round(n * 10) / 10;
  function viewFor(g2, id) {
    const p = g2.players[id];
    if (!p) return null;
    const f = g2.field, r = g2.rules;
    const v = {
      t: r1(g2.t),
      phase: g2.phase,
      mode: g2.mode,
      cd: Math.ceil(g2.cd),
      timeLeft: Math.max(0, Math.ceil(g2.timeLeft)),
      hold: Math.max(0, Math.ceil(g2.holdT)),
      score: g2.score,
      winner: g2.winner,
      me: {
        id: p.id,
        name: p.name,
        team: p.team,
        cls: p.cls,
        st: p.st,
        x: r1(p.x),
        y: r1(p.y),
        zone: p.zone,
        hp: Math.max(0, Math.round(p.hp)),
        maxHp: p.maxHp,
        jailT: Math.ceil(p.jailT),
        respT: Math.ceil(p.respT),
        stunT: Math.ceil(p.stunT),
        stunAt: p.stunAt,
        safeT: Math.ceil(p.safeT),
        oob: p.oobT > 0 ? Math.ceil(r.oobGrace - p.oobT) : 0,
        cool: r1(p.cool),
        cloakT: Math.ceil(p.cloakT),
        shieldT: Math.ceil(p.shieldT),
        radarT: Math.ceil(p.radarT),
        bittenT: Math.ceil(p.bittenT),
        inv: p.inv,
        carrying: p.carrying,
        fenceA: p.fenceA,
        inJail: p.inJail,
        inBase: p.inBase,
        underFire: !!p.underFire,
        turned: !!p.turned
      },
      threat: g2.phase === "play" ? threatBand(g2, p) : 0,
      mates: [],
      flags: [],
      scan: [],
      fences: [],
      pings: [],
      bombs: [],
      decoys: []
    };
    if (r.matesOnMap) {
      for (const m of list(g2)) {
        if (m.id === p.id || m.team !== p.team || !m.hasPos) continue;
        v.mates.push({ id: m.id, name: m.name, x: r1(m.x), y: r1(m.y), st: m.st, cls: m.cls, look: m.look, carrying: m.carrying, bot: m.bot, stun: m.stunT > 0 });
      }
    }
    for (const fl of g2.flags) {
      const c = fl.carrier ? g2.players[fl.carrier] : null;
      const seen = fl.state !== "carried" || c && c.team === p.team || fl.carrier === p.id;
      v.flags.push({ team: fl.team, state: fl.state, mine: fl.carrier === p.id, x: seen ? r1(fl.x) : null, y: seen ? r1(fl.y) : null, by: c ? c.team : -1 });
    }
    if (g2.phase === "play" && p.hasPos && !(g2.mode === "zombie" && p.team === 1)) {
      const R = r.scanR * classStats(p.cls).senses;
      const who = hashStr(String(p.id));
      for (const it of g2.items) {
        const d = dist(p, it);
        if (d > R) continue;
        const amp = d <= 10 ? 0 : Math.min(30, (d - 10) * 0.5);
        const wob = (hash(it.id, who, Math.floor(g2.t / 4)) / 4294967296 - 0.5) * 2 * amp;
        const known = d <= 22;
        v.scan.push({ id: it.id, brg: Math.round((bearing(p, it) + wob + 360) % 360), sig: r1(1 - d / R), near: d <= r.pickR + 2, kind: known ? it.kind : null, m: known ? Math.round(d) : null, x: known ? r1(it.x) : null, y: known ? r1(it.y) : null });
      }
    }
    const sharp = p.inv.cutters > 0;
    for (const fc of g2.fences) {
      const mine = fc.team === p.team;
      if (mine || p.known[fc.id] || sharp && distToSeg(p, fc.a, fc.b) <= 14) v.fences.push({ id: fc.id, a: fc.a, b: fc.b, mine, hp: fc.hp });
    }
    if (p.radarT > 0) {
      for (const e of list(g2)) if (e.team !== p.team && e.hasPos && e.st === "active" && dist(e, p) <= 150) v.pings.push({ x: r1(e.x), y: r1(e.y) });
    }
    for (const b of g2.bombs) if (b.team === p.team || dist(p, b) <= b.r + 6) v.bombs.push({ x: r1(b.x), y: r1(b.y), r: r1(b.r), t: r1(b.t), mine: b.team === p.team });
    for (const d of g2.decoys) if (d.team === p.team) v.decoys.push({ x: r1(d.x), y: r1(d.y), t: Math.ceil(d.t) });
    if (g2.mode === "ctf" && deep(g2) && p.st === "active") {
      const e = nearestEnemy(g2, p, r.battleR);
      if (e) v.foe = { name: e.name, hp: Math.round(e.hp / e.maxHp * 100) };
    }
    if (g2.mode === "zombie") {
      let s = 0, z = 0;
      for (const q of list(g2)) q.team === 0 ? s++ : z++;
      v.count = { survivors: s, hunters: z, crates: g2.cratesFound, of: g2.crates };
      if (p.team === 0) {
        let n = 0;
        for (const q of list(g2)) if (q.team === 1 && q.hasPos && dist(q, p) <= r.shoveR) n++;
        v.inReach = n;
      }
    }
    if (g2.phase === "over") {
      const won = g2.mode === "zombie" ? !p.turned && g2.winner === p.team : g2.winner === p.team;
      v.result = { won, draw: g2.winner === -1, turned: !!p.turned, stats: p.stats, t: Math.round(g2.t) };
    }
    v.ev = drain(g2, id);
    return v;
  }
  function publicSetup(g2) {
    return { mode: g2.mode, theme: g2.theme, rules: g2.rules, field: g2.field, diff: g2.diff, solo: g2.solo };
  }

  // src/wander.js
  var CELL = 90;
  var SCAN_R = 120;
  var PICK_R = 9;
  var RARITY = ["Common", "Uncommon", "Rare", "Epic", "Legendary"];
  var RARITY_WORD = ["Worn", "Fine", "Gleaming", "Ancient", "Mythic"];
  var RELICS = ["coin", "key", "ring", "gem", "scroll", "skull", "idol", "feather", "shell", "mask", "orb", "rune"];
  var RELIC_NAME = { coin: "Coin", key: "Key", ring: "Ring", gem: "Gem", scroll: "Scroll", skull: "Skull", idol: "Idol", feather: "Feather", shell: "Shell", mask: "Mask", orb: "Orb", rune: "Runestone" };
  var XP = { relic: [10, 20, 40, 80, 200], spirit: [15, 30, 60, 120, 300], shrine: 50, cache: 25, quest: 100 };
  function anchorFor(lat, lng) {
    return { lat: Math.round(lat * 20) / 20, lng: Math.round(lng * 20) / 20 };
  }
  var dayNumber = (ms = Date.now()) => Math.floor(ms / 864e5);
  function rarity(r) {
    return r < 0.6 ? 0 : r < 0.85 ? 1 : r < 0.96 ? 2 : r < 0.995 ? 3 : 4;
  }
  var SYL = ["mo", "ra", "vak", "eli", "thu", "nor", "isk", "aba", "zel", "oru", "fen", "kai", "lum", "dre", "sha", "wyn", "tor", "ebb", "ix", "ama"];
  function spiritName(seed) {
    const r = mulberry(seed);
    let s = "";
    for (let i = 0, n = 2 + Math.floor(r() * 2); i < n; i++) s += SYL[Math.floor(r() * SYL.length)];
    return s[0].toUpperCase() + s.slice(1);
  }
  function cellThings(anchorKey, cx, cy, day) {
    const base = hash(hashStr(anchorKey), cx, cy);
    const r = mulberry(base);
    const out = [];
    const at = () => ({ x: (cx + 0.08 + r() * 0.84) * CELL, y: (cy + 0.08 + r() * 0.84) * CELL });
    const relics = 1 + (r() < 0.4 ? 1 : 0);
    for (let i = 0; i < relics; i++) {
      const p = at(), shape2 = RELICS[Math.floor(r() * RELICS.length)], rar = rarity(r());
      out.push({ id: `r:${anchorKey}:${cx}:${cy}:${i}`, type: "relic", shape: shape2, rar, ...p });
    }
    if (base % 7 === 0) out.push({ id: `h:${anchorKey}:${cx}:${cy}`, type: "shrine", x: (cx + 0.5) * CELL, y: (cy + 0.5) * CELL });
    const d = mulberry(hash(base, day));
    if (d() < 0.55) {
      const seed = hash(base, day, 7);
      out.push({ id: `s:${anchorKey}:${cx}:${cy}:${day}`, type: "spirit", seed, rar: rarity(d()), x: (cx + 0.1 + d() * 0.8) * CELL, y: (cy + 0.1 + d() * 0.8) * CELL });
    }
    if (d() < 0.3) out.push({ id: `c:${anchorKey}:${cx}:${cy}:${day}`, type: "cache", x: (cx + 0.1 + d() * 0.8) * CELL, y: (cy + 0.1 + d() * 0.8) * CELL });
    return out;
  }
  var QUESTS = [
    (r) => ({ k: "walk", goal: [400, 800, 1500][Math.floor(r() * 3)] }),
    (r) => ({ k: "relic", goal: 2 + Math.floor(r() * 3) }),
    (r) => ({ k: "spirit", goal: 1 + Math.floor(r() * 2) }),
    () => ({ k: "shrine", goal: 1 }),
    () => ({ k: "cache", goal: 1 })
  ];
  function dailyQuests(day) {
    const r = mulberry(hash(day, 99));
    const pool = QUESTS.slice(), out = [];
    for (let i = 0; i < 3; i++) out.push({ ...pool.splice(Math.floor(r() * pool.length), 1)[0](r), n: 0, done: false });
    return out;
  }
  function createWander({ anchor, day, save }) {
    var _a;
    const key = anchor.lat.toFixed(2) + "," + anchor.lng.toFixed(2);
    const quests = ((_a = save == null ? void 0 : save.quests) == null ? void 0 : _a.day) === day ? save.quests : { day, list: dailyQuests(day) };
    return { mode: "wander", anchor, key, day, found: { ...(save == null ? void 0 : save.found) || {} }, quests, x: 0, y: 0, px: 0, py: 0, hasPos: false, t: 0, out: [], cache: {}, walked: 0, got: [] };
  }
  function setWanderPos(w2, x, y) {
    if (!w2.hasPos) {
      w2.px = x;
      w2.py = y;
    }
    w2.x = x;
    w2.y = y;
    w2.hasPos = true;
  }
  function near(w2, radius) {
    var _a;
    const out = [], n = Math.ceil(radius / CELL);
    const cx0 = Math.floor(w2.x / CELL), cy0 = Math.floor(w2.y / CELL);
    for (let cx = cx0 - n; cx <= cx0 + n; cx++) for (let cy = cy0 - n; cy <= cy0 + n; cy++) {
      const k = cx + ":" + cy;
      const list2 = (_a = w2.cache)[k] || (_a[k] = cellThings(w2.key, cx, cy, w2.day));
      for (const th of list2) if (dist(w2, th) <= radius) out.push(th);
    }
    return out;
  }
  function quest(w2, k, n) {
    for (const q of w2.quests.list) {
      if (q.k !== k || q.done) continue;
      q.n = Math.min(q.goal, q.n + n);
      if (q.n >= q.goal) {
        q.done = true;
        w2.out.push({ k: "quest_done", quest: q.k, goal: q.goal, xp: XP.quest });
        w2.got.push({ type: "quest", xp: XP.quest });
      }
    }
  }
  function stepWander(w2, dt) {
    w2.t += dt;
    if (!w2.hasPos) return;
    const moved = Math.hypot(w2.x - w2.px, w2.y - w2.py);
    if (moved < 50) {
      w2.walked += moved;
      quest(w2, "walk", moved);
    }
    w2.px = w2.x;
    w2.py = w2.y;
    for (const th of near(w2, 14)) if (th.type === "shrine" && !w2.found[th.id]) collect(w2, th);
  }
  function collect(w2, th) {
    w2.found[th.id] = 1;
    const xp = th.type === "relic" ? XP.relic[th.rar] : th.type === "spirit" ? XP.spirit[th.rar] : XP[th.type];
    const got = { type: th.type, xp, shape: th.shape, rar: th.rar, seed: th.seed, name: th.type === "spirit" ? spiritName(th.seed) : void 0 };
    w2.got.push(got);
    w2.out.push({ k: "found", ...got });
    quest(w2, th.type, 1);
  }
  function wanderAct(w2, a) {
    if ((a == null ? void 0 : a.t) !== "pickup") return;
    const th = near(w2, PICK_R + 3).find((x) => x.id === a.id);
    if (th && !w2.found[th.id] && th.type !== "shrine") collect(w2, th);
  }
  function wanderView(w2) {
    const v = { mode: "wander", phase: "play", t: w2.t, me: { x: w2.x, y: w2.y, st: "active", team: 0, inv: {} }, scan: [], marks: [], quests: w2.quests.list, walked: Math.round(w2.walked) };
    if (w2.hasPos) {
      for (const th of near(w2, 420)) {
        const d = dist(w2, th);
        if (th.type === "shrine") {
          v.marks.push({ id: th.id, x: th.x, y: th.y, done: !!w2.found[th.id], m: Math.round(d) });
          continue;
        }
        if (d > SCAN_R || w2.found[th.id]) continue;
        const amp = d <= 12 ? 0 : Math.min(28, (d - 12) * 0.35);
        const wob = (hash(hashStr(th.id), Math.floor(w2.t / 4)) / 4294967296 - 0.5) * 2 * amp;
        const known = d <= 25;
        v.scan.push({ id: th.id, brg: Math.round((bearing(w2, th) + wob + 360) % 360), sig: Math.round((1 - d / SCAN_R) * 10) / 10, near: d <= PICK_R, kind: known ? th.type : null, shape: known ? th.shape : null, rar: known ? th.rar : null, seed: known ? th.seed : null, m: known ? Math.round(d) : null, x: known ? th.x : null, y: known ? th.y : null });
      }
    }
    v.ev = w2.out;
    w2.out = [];
    return v;
  }
  function wanderSave(w2) {
    return { found: w2.found, quests: w2.quests };
  }

  // src/progress.js
  var RANKS = ["Wanderer", "Pathfinder", "Trailblazer", "Outrider", "Warden", "Vanguard", "Champion", "Paragon", "Mythwalker", "Legend"];
  function levelFor(xp) {
    let lv = 1, need = 100, into = xp;
    while (into >= need) {
      into -= need;
      lv++;
      need = Math.round(need * 1.2 + 40);
    }
    return { lv, into, need, rank: RANKS[Math.min(RANKS.length - 1, Math.floor((lv - 1) / 3))] };
  }
  var CHALLENGES = [
    { id: "first", name: "First steps", text: "Finish any game", stat: "games", goal: 1 },
    { id: "runner", name: "Flag runner", text: "Capture 5 flags", stat: "caps", goal: 5 },
    { id: "warden", name: "Gatekeeper", text: "Tag 10 intruders", stat: "tags", goal: 10 },
    { id: "scav", name: "Scavenger", text: "Pick up 25 hidden items", stat: "items", goal: 25 },
    { id: "boom", name: "Shock and awe", text: "Stun 10 opponents", stat: "stuns", goal: 10 },
    { id: "builder", name: "Fence builder", text: "Build 5 fences", stat: "fences", goal: 5 },
    { id: "walk", name: "Ten thousand metres", text: "Walk 10 km while playing", stat: "dist", goal: 1e4 },
    { id: "dawn", name: "Saw the dawn", text: "Survive a Zombie Apocalypse", stat: "zWins", goal: 1 },
    { id: "radio", name: "Radio operator", text: "Recover 10 radio parts", stat: "crates", goal: 10 },
    { id: "hard", name: "The hard way", text: "Win on Hard or Nightmare", stat: "hardWins", goal: 1 },
    { id: "relics", name: "Collector", text: "Find 20 relics", stat: "relics", goal: 20 },
    { id: "spirits", name: "Spirit friend", text: "Meet 10 spirits", stat: "spirits", goal: 10 },
    { id: "stones", name: "Pilgrim", text: "Reach 5 waystones", stat: "shrines", goal: 5 },
    { id: "quests", name: "Questing", text: "Complete 10 quests", stat: "quests", goal: 10 }
  ];
  function xpForGame(mode, res, setup2) {
    var _a;
    const s = res.stats, lines = [];
    const add = (label, xp) => {
      if (xp > 0) lines.push({ label, xp: Math.round(xp) });
    };
    add("Played", 20);
    add("Walked " + Math.round(s.dist) + " m", s.dist / 10);
    if (mode === "ctf") {
      add("Flags captured", s.caps * 60);
      add("Flags taken", (s.grabs - s.caps) * 15);
      add("Intruders tagged", s.tags * 25);
      add("Flags returned", s.returns * 15);
      add("Foes downed", s.downs * 25);
    } else {
      add("Survived " + Math.round(s.survived / 60) + " min", s.survived / 6);
      add("Radio parts", s.crates * 30);
      add("Bites", s.bites * 30);
    }
    add("Items found", s.items * 8);
    add("Opponents stunned", s.stuns * 12);
    add("Fences built", s.fences * 15);
    if (res.won) add("Victory", (_a = { training: 20, easy: 50, normal: 80, hard: 130, nightmare: 200 }[setup2 == null ? void 0 : setup2.diff]) != null ? _a : 80);
    return { total: lines.reduce((a, l) => a + l.xp, 0), lines };
  }
  function bump(profile, before) {
    const done = [];
    for (const c of CHALLENGES) {
      if (profile.done[c.id]) continue;
      if ((profile.totals[c.stat] || 0) >= c.goal) {
        profile.done[c.id] = 1;
        profile.xp += 75;
        done.push(c);
      }
    }
    const after = levelFor(profile.xp).lv;
    return { done, levelUp: after > before ? after : 0 };
  }
  function applyGame(profile, mode, res, setup2) {
    const t = profile.totals, s = res.stats, before = levelFor(profile.xp).lv;
    const xp = xpForGame(mode, res, setup2);
    t.games = (t.games || 0) + 1;
    if (res.won) {
      t.wins = (t.wins || 0) + 1;
      if (mode === "zombie") t.zWins = (t.zWins || 0) + 1;
      if ((setup2 == null ? void 0 : setup2.diff) === "hard" || (setup2 == null ? void 0 : setup2.diff) === "nightmare") t.hardWins = (t.hardWins || 0) + 1;
    }
    for (const k of ["caps", "tags", "items", "stuns", "fences", "crates", "bites"]) t[k] = (t[k] || 0) + (s[k] || 0);
    t.dist = Math.round((t.dist || 0) + s.dist);
    profile.xp += xp.total;
    return { ...xp, ...bump(profile, before) };
  }
  function applyWander(profile, got, walked) {
    const t = profile.totals, before = levelFor(profile.xp).lv;
    let xp = 0;
    for (const g2 of got) {
      xp += g2.xp;
      const k = { relic: "relics", spirit: "spirits", shrine: "shrines", quest: "quests" }[g2.type];
      if (k) t[k] = (t[k] || 0) + 1;
      if (g2.type === "relic") profile.codex[g2.shape + ":" + g2.rar] = (profile.codex[g2.shape + ":" + g2.rar] || 0) + 1;
      if (g2.type === "spirit") {
        profile.spirits.unshift({ seed: g2.seed, rar: g2.rar, name: g2.name });
        profile.spirits.length = Math.min(profile.spirits.length, 60);
      }
    }
    t.dist = Math.round((t.dist || 0) + walked);
    profile.xp += xp;
    return { total: xp, ...bump(profile, before) };
  }
  function newProfile() {
    return { v: 1, name: "", cls: "scout", look: { skin: 1, hair: 1, hairC: 0, fit: 0 }, xp: 0, totals: {}, done: {}, codex: {}, spirits: [], wander: null };
  }

  // src/text.js
  function line(e, ctx2) {
    const th = THEMES[ctx2.theme] || THEMES.realm, w2 = th.words, mine = ctx2.team;
    const team = (k) => th.teams[k] || "?";
    const Z = ctx2.mode === "zombie";
    switch (e.k) {
      case "go":
        return { text: Z ? "Night falls. Stay alive." : "Go!", sfx: "go", say: Z ? "Night falls" : "Go" };
      case "released":
        return { text: "The hunters are loose.", sfx: "alarm", tone: "bad", say: "The hunters are loose" };
      case "cant_act":
        return { text: "You can't do that right now.", sfx: "deny" };
      case "too_far":
        return { text: "Get closer.", sfx: "deny" };
      case "full":
        return { text: "Your pack is full.", sfx: "deny" };
      case "got":
        return { text: "Picked up: " + itemName(ctx2.theme, e.kind), sfx: "pickup", tone: "good" };
      case "crate":
        return { text: `${e.name} found a ${itemName(ctx2.theme, "crate").toLowerCase()} (${e.n}/${e.of}). Rescue is ${e.s}s closer.`, sfx: "good", tone: "good" };
      case "thrown":
        return { text: `Thrown. ${e.s} seconds...`, sfx: "throw" };
      case "incoming":
        return { text: "INCOMING! Move!", sfx: "alarm", tone: "bad", say: "Incoming" };
      case "bomb_result":
        return { text: e.hits ? `Hit ${e.hits} ${e.hits > 1 ? "enemies" : "enemy"}. They can't move.` : "Nobody was caught in it.", sfx: e.hits ? "good" : "deny", tone: e.hits ? "good" : "" };
      case "boom":
        return { sfx: "boom", boom: e };
      case "need_wire":
        return { text: `You need ${e.need} ${itemName(ctx2.theme, "wire").toLowerCase()} for a ${w2.fence}. You have ${e.have}.`, sfx: "deny" };
      case "post_a":
        return { text: `First post planted. Walk up to ${e.max} m and use it again.`, sfx: "tap" };
      case "fence_short":
        return { text: "Too short. Walk at least 4 m from the first post.", sfx: "deny" };
      case "fence_long":
        return { text: `Too long (${e.d} m). The limit is ${e.max} m.`, sfx: "deny" };
      case "fence_built":
        return { text: `${cap(w2.fence)} built: ${e.d} m.`, sfx: "good", tone: "good" };
      case "mate_fence":
        return { text: `${e.name} built a ${w2.fence}.` };
      case "no_fence":
        return { text: `No enemy ${w2.fence} within 10 m.`, sfx: "deny" };
      case "fence_cut":
        return { text: `${cap(w2.fence)} destroyed.`, sfx: "good", tone: "good" };
      case "fence_lost":
        return { text: `One of your ${w2.fence}s is down.`, sfx: "bad" };
      case "fence_trip":
        return { text: `Someone hit your ${w2.fence}!`, sfx: "zap", tone: "good" };
      case "full_hp":
        return { text: "You're at full health.", sfx: "deny" };
      case "healed":
        return { text: "Health restored.", sfx: "good", tone: "good" };
      case "shield_on":
        return { text: `${itemName(ctx2.theme, "shield")} up for ${e.s}s.`, sfx: "good" };
      case "cloak_on":
        return { text: `Hidden for ${e.s}s.`, sfx: "good" };
      case "radar_on":
        return { text: `Enemies revealed for ${e.s}s.`, sfx: "ping" };
      case "decoy_on":
        return { text: "Decoy planted.", sfx: "good" };
      case "not_bitten":
        return { text: "You aren't bitten.", sfx: "deny" };
      case "cured":
        return { text: "Cured. You're safe for a moment.", sfx: "freed", tone: "good", say: "Cured" };
      case "mate_cured":
        return { text: `${e.name} is cured.` };
      case "shoved":
        return { text: `Shoved ${e.n} back. Run.`, sfx: "hit", tone: "good" };
      case "shove_miss":
        return { text: "Nothing in reach.", sfx: "deny" };
      case "no_target":
        return { text: "No enemy in range.", sfx: "deny" };
      case "blocked":
        return { text: `${e.name} blocked it.`, sfx: "deny" };
      case "hit":
        return { text: `You hit ${e.name} for ${e.dmg}.`, sfx: "hit" };
      case "struck":
        return { text: `${e.name} hit you for ${e.dmg}.`, sfx: "hurt", tone: "bad" };
      case "shield_broke":
        return { text: "Your shield took it and broke.", sfx: "zap" };
      case "stunned":
        return { text: { blast: "Caught in the blast.", fence: `You walked into a ${w2.fence}.`, shove: "Shoved back.", oob: "Out of bounds." }[e.why] + ` Stay put for ${e.s}s.`, sfx: e.why === "fence" ? "zap" : "hurt", tone: "bad", say: "Stunned. Stay put" };
      case "hold_still":
        return { text: "Go back to where you were hit. The clock is stopped.", sfx: "deny", tone: "bad" };
      case "recovered":
        return { text: "You can move again.", sfx: "freed", tone: "good", say: "Go" };
      case "flag_dropped":
        return { text: `The ${team(e.team)} ${w2.flag} was dropped.`, sfx: "tap" };
      case "flag_home":
        return { text: e.name ? `${e.name} returned the ${team(e.team)} ${w2.flag}.` : `The ${team(e.team)} ${w2.flag} is back at its ${w2.base}.`, sfx: e.team === mine ? "good" : "tap", tone: e.team === mine ? "good" : "" };
      case "flag_taken":
        if (e.team === mine) return { text: `Your ${w2.flag} has been taken!`, sfx: "alarm", tone: "bad", say: "They have our " + w2.flag };
        if (e.by === mine) return { text: `${e.name} has the ${team(e.team)} ${w2.flag}!`, sfx: "flag", tone: "good", say: e.name === ctx2.name ? "You have the " + w2.flag + ". Bring it home" : "" };
        return { text: `${team(e.by)} took the ${team(e.team)} ${w2.flag}.` };
      case "score":
        return { text: `${team(e.team)} scores! (${e.n})`, sfx: e.team === mine ? "score" : "bad", tone: e.team === mine ? "good" : "bad", say: e.team === mine ? "We scored" : team(e.team) + " scored" };
      case "you_tagged":
        return { text: `You caught ${e.name}!`, sfx: "good", tone: "good" };
      case "captured":
        return {
          text: (e.why === "oob" ? "Out of bounds." : `Caught by ${e.by}.`) + (e.to === "jail" ? ` Walk to the ${w2.jail}. Your ${e.s}s start when you get there.` : ` Walk back to your ${w2.base} to return in ${e.s}s.`),
          sfx: "caught",
          tone: "bad",
          say: e.why === "oob" ? "Out of bounds. Go to the " + w2.jail : "Caught. Go to the " + (e.to === "jail" ? w2.jail : w2.base)
        };
      case "mate_captured":
        return { text: `${e.name} was caught.`, sfx: "bad" };
      case "you_downed":
        return { text: `You took down ${e.name}.`, sfx: "good", tone: "good" };
      case "downed":
        return { text: `You're down. Walk back to your ${w2.base}; it takes ${e.s}s to return.`, sfx: "lose", tone: "bad", say: "You are down. Go home" };
      case "mate_down":
        return { text: `${e.name} is down.`, sfx: "bad" };
      case "jail_in":
        return { text: `In the ${w2.jail}. ${e.s}s to serve.`, sfx: "tap" };
      case "freed":
        return { text: e.why === "jailbreak" ? "Jailbreak! You're free." : `Time served. Nobody can catch you for ${e.s}s.`, sfx: "freed", tone: "good", say: "You are free" };
      case "you_freed":
        return { text: `You freed ${e.name}.`, sfx: "good", tone: "good" };
      case "respawning":
        return { text: `Back at your ${w2.base}. Returning in ${e.s}s.`, sfx: "tap" };
      case "respawned":
        return { text: "You're back in the game.", sfx: "freed", tone: "good", say: "Back in the game" };
      case "oob_warn":
        return { text: `Out of bounds! Get back in within ${e.s}s.`, sfx: "alarm", tone: "bad", say: "Out of bounds" };
      case "under_fire":
        return { text: `Under fire from their ${w2.fire}!`, sfx: "hurt", tone: "bad", say: "Under fire" };
      case "horde_grows":
        return { text: "Another one crawls in from the edge.", sfx: "bad", tone: "bad" };
      case "bitten":
        return { text: (e.oob ? "Something got you in the dark." : `Bitten by ${e.by}!`) + ` You turn in ${e.s}s without an ${itemName(ctx2.theme, "antidote").toLowerCase()}.`, sfx: "bite", tone: "bad", say: "Bitten. Find an antidote" };
      case "you_bit":
        return { text: `You bit ${e.name}.`, sfx: "bite", tone: "good" };
      case "mate_bitten":
        return { text: `${e.name} has been bitten.`, sfx: "bad" };
      case "you_turned":
        return { text: `${e.name} is one of you now.`, sfx: "good", tone: "good" };
      case "turned":
        return e.id === ctx2.id ? { text: "You have turned. Hunt the living.", sfx: "lose", tone: "bad", say: "You have turned" } : { text: `${e.name} has turned.`, sfx: "bad" };
      case "found": {
        if (e.type === "relic") return { text: `${RARITY_WORD[e.rar]} ${RELIC_NAME[e.shape]} (${RARITY[e.rar]}) +${e.xp}`, sfx: "pickup", tone: "good" };
        if (e.type === "spirit") return { text: `You met ${e.name}, a ${RARITY[e.rar].toLowerCase()} spirit. +${e.xp}`, sfx: "flag", tone: "good" };
        if (e.type === "shrine") return { text: `Waystone reached. +${e.xp}`, sfx: "score", tone: "good", say: "Waystone reached" };
        return { text: `Cache opened. +${e.xp}`, sfx: "pickup", tone: "good" };
      }
      case "quest_done":
        return { text: `Quest complete! +${e.xp}`, sfx: "level", tone: "good", say: "Quest complete" };
      default:
        return null;
    }
  }
  var cap = (s) => s[0].toUpperCase() + s.slice(1);
  var QUEST_TEXT = {
    walk: (q) => `Walk ${q.goal} m`,
    relic: (q) => `Find ${q.goal} relics`,
    spirit: (q) => `Meet ${q.goal} spirit${q.goal > 1 ? "s" : ""}`,
    shrine: () => "Reach a waystone",
    cache: () => "Open a cache"
  };

  // src/shape.js
  var ME = {
    id: "me",
    name: "",
    team: 0,
    cls: "scout",
    st: "active",
    x: 0,
    y: 0,
    zone: -1,
    hp: 0,
    maxHp: 0,
    jailT: 0,
    respT: 0,
    stunT: 0,
    stunAt: null,
    safeT: 0,
    oob: 0,
    cool: 0,
    cloakT: 0,
    shieldT: 0,
    radarT: 0,
    bittenT: 0,
    carrying: -1,
    fenceA: null,
    inJail: false,
    inBase: false,
    underFire: false,
    turned: false
  };
  function shapeView(v, ctx2) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s;
    const theme = ctx2.theme;
    ctx2.team = v.me.team;
    const pack = Object.entries(v.me.inv || {}).map(([kind, n]) => {
      var _a2;
      return { kind, n, name: itemName(theme, kind), hint: ((_a2 = THEMES[theme].items[kind]) == null ? void 0 : _a2[1]) || "" };
    });
    const ev = [];
    for (const e of v.ev || []) {
      const l = line(e, ctx2);
      if (l) ev.push({ k: e.k, text: l.text || "", sfx: l.sfx || "", tone: l.tone || "", say: l.say || "", boom: l.boom ? { x: l.boom.x, y: l.boom.y, r: l.boom.r } : null });
    }
    const me = { ...ME, ...v.me };
    delete me.inv;
    return {
      t: v.t,
      phase: v.phase,
      mode: v.mode,
      cd: (_a = v.cd) != null ? _a : 0,
      timeLeft: (_b = v.timeLeft) != null ? _b : 0,
      hold: (_c = v.hold) != null ? _c : 0,
      score: (_d = v.score) != null ? _d : [],
      winner: (_e = v.winner) != null ? _e : null,
      me,
      pack,
      threat: (_f = v.threat) != null ? _f : 0,
      mates: (_g = v.mates) != null ? _g : [],
      flags: (_h = v.flags) != null ? _h : [],
      scan: (v.scan || []).map((s) => {
        var _a2, _b2, _c2, _d2, _e2, _f2, _g2;
        return {
          id: String(s.id),
          brg: s.brg,
          sig: s.sig,
          near: !!s.near,
          kind: (_a2 = s.kind) != null ? _a2 : null,
          shape: (_b2 = s.shape) != null ? _b2 : null,
          rar: (_c2 = s.rar) != null ? _c2 : null,
          seed: (_d2 = s.seed) != null ? _d2 : null,
          m: (_e2 = s.m) != null ? _e2 : null,
          x: (_f2 = s.x) != null ? _f2 : null,
          y: (_g2 = s.y) != null ? _g2 : null,
          name: s.kind == null ? null : s.kind === "relic" ? `${RARITY_WORD[s.rar]} ${RELIC_NAME[s.shape]}` : s.kind === "spirit" ? `${RARITY[s.rar]} spirit` : s.kind === "cache" ? "Cache" : itemName(theme, s.kind)
        };
      }),
      fences: (_i = v.fences) != null ? _i : [],
      pings: (_j = v.pings) != null ? _j : [],
      bombs: (_k = v.bombs) != null ? _k : [],
      decoys: (_l = v.decoys) != null ? _l : [],
      foe: (_m = v.foe) != null ? _m : null,
      count: (_n = v.count) != null ? _n : null,
      inReach: (_o = v.inReach) != null ? _o : 0,
      result: (_p = v.result) != null ? _p : null,
      marks: (_q = v.marks) != null ? _q : [],
      quests: (v.quests || []).map((q) => ({ ...q, text: QUEST_TEXT[q.k](q) })),
      walked: (_r = v.walked) != null ? _r : 0,
      gain: (_s = v.gain) != null ? _s : null,
      ev
    };
  }

  // src/api.js
  var g = null;
  var w = null;
  var ctx = null;
  var setup = null;
  var banked = 0;
  var shape = (v) => shapeView(v, ctx);
  var API = {
    // Everything the menus need to draw themselves.
    catalog() {
      return {
        classes: Object.entries(CLASSES).map(([id, c]) => ({ id, ...c })),
        themes: Object.entries(THEMES).map(([id, t]) => ({ id, name: t.name, tag: t.tag, teams: t.teams, classes: t.classes, words: t.words, items: Object.entries(t.items).map(([kind, [name, hint]]) => ({ kind, name, hint })) })),
        difficulty: Object.entries(DIFFICULTY).map(([id, d]) => ({ id, ...d })),
        sizes: Object.entries(SIZES).map(([id, s]) => ({ id, ...s })),
        rules: RULES,
        teamColors: TEAM_COLORS,
        challenges: CHALLENGES,
        rarity: RARITY,
        rarityWord: RARITY_WORD,
        relics: RELICS.map((id) => ({ id, name: RELIC_NAME[id] }))
      };
    },
    // The field a captain's choices produce: boundary, bases, jail.
    field({ spec }) {
      return makeField(spec);
    },
    // o: { mode, theme, rules, field, diff, rivals, allies, role, me: { name, cls, look } }
    soloStart(o) {
      var _a, _b, _c, _d, _e, _f;
      const D = DIFFICULTY[o.diff] || DIFFICULTY.normal;
      w = null;
      g = createGame({ mode: o.mode, theme: o.theme, rules: o.rules, field: o.field, diff: o.diff, solo: true, seed: (_a = o.seed) != null ? _a : (Date.now() & 16777215) + 1 });
      const hunter = o.mode === "zombie" && o.role === "hunter";
      addPlayer(g, { id: "me", ...o.me, team: hunter ? 1 : 0 });
      if (o.mode === "ctf") {
        for (let i = 0; i < (o.allies || 0); i++) addBot(g, 0, i === 0 ? "def" : "att");
        for (let t = 1; t < g.field.teams; t++) for (let i = 0; i < ((_b = o.rivals) != null ? _b : D.rivals); i++) addBot(g, t, i % 2 === 0 ? "def" : "att");
      } else if (hunter) {
        for (let i = 0; i < (o.allies || 0); i++) addBot(g, 1, "zombie");
        for (let i = 0; i < ((_c = o.rivals) != null ? _c : 4); i++) addBot(g, 0, "survivor");
      } else {
        for (let i = 0; i < (o.allies || 0); i++) addBot(g, 0, "survivor");
        for (let i = 0; i < ((_d = o.rivals) != null ? _d : D.horde); i++) addBot(g, 1, "zombie");
      }
      if (o.kit) g.players.me.inv = { ...o.kit };
      startGame(g, (_e = o.countdown) != null ? _e : 5);
      ctx = { theme: g.theme, mode: g.mode, team: hunter ? 1 : 0, id: "me", name: ((_f = o.me) == null ? void 0 : _f.name) || "" };
      setup = { ...publicSetup(g), origin: g.field.origin };
      return setup;
    },
    wanderStart({ lat, lng, save, day }) {
      g = null;
      const anchor = anchorFor(lat, lng);
      w = createWander({ anchor, day: day != null ? day : dayNumber(), save });
      banked = 0;
      ctx = { theme: "realm", mode: "wander", team: 0, id: "me", name: "" };
      setup = { mode: "wander", theme: "realm", rules: {}, field: null, diff: "normal", solo: true, origin: anchor };
      return setup;
    },
    pos({ x, y, h, acc }) {
      if (g) setPos(g, "me", x, y, h, acc);
      else if (w) setWanderPos(w, x, y);
    },
    act(a) {
      if (g) act(g, "me", a.t === "pickup" ? { ...a, id: Number(a.id) } : a);
      else if (w) wanderAct(w, a);
    },
    // Advance the clock and say what the player may now see.
    step({ dt }) {
      if (g) {
        step(g, dt);
        return shape(viewFor(g, "me"));
      }
      if (w) {
        stepWander(w, dt);
        return shape(wanderView(w));
      }
      return null;
    },
    // Wander: fold what was found since the last call into the profile.
    wanderBank({ profile }) {
      if (!w) return { profile, out: null };
      const out = applyWander(profile, w.got, w.walked - banked);
      banked = w.walked;
      w.got = [];
      profile.wander = wanderSave(w);
      return { profile, out };
    },
    // A finished game: fold the result into the profile. A shared game passes its own setup,
    // since the rules on this phone did not run it.
    finish({ profile, result, setup: played }) {
      const s = played || setup;
      const out = applyGame(profile, s.mode, result, s);
      return { profile, out };
    },
    stop() {
      g = null;
      w = null;
    },
    newProfile() {
      return newProfile();
    },
    level({ xp }) {
      return levelFor(xp);
    }
  };
  function call(name, json) {
    const fn = API[name];
    if (!fn) throw new Error("unknown call: " + name);
    const out = fn(json ? JSON.parse(json) : {});
    return JSON.stringify(out === void 0 ? null : out);
  }
  return __toCommonJS(api_exports);
})();
