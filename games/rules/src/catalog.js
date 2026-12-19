// Everything that is "content" rather than "rules": classes, items, eras, difficulty.
// Both the phone and the game server read this file.

// Each class trades one strength for one weakness. Numbers are multipliers unless noted.
export const CLASSES = {
  guard: { hp: 140, power: 1.0, senses: 0.9, loud: 1.25, reach: 2, craft: 1, carry: 5,
    plus: "Toughest. Tags from 2 m further.", minus: "Heavy steps: enemies sense you sooner." },
  scout: { hp: 90, power: 0.9, senses: 1.5, loud: 1.0, reach: 0, craft: 1, carry: 5,
    plus: "Senses enemies and hidden things from half again as far.", minus: "Light armour." },
  shadow: { hp: 80, power: 0.9, senses: 1.0, loud: 0.6, reach: 0, craft: 1, carry: 5,
    plus: "Quiet: enemies sense you much later.", minus: "Frail in a fight." },
  tinker: { hp: 100, power: 0.8, senses: 1.0, loud: 1.0, reach: 0, craft: 1.35, carry: 8,
    plus: "Bigger blasts, cheaper fences, deeper pockets.", minus: "Weak strikes." },
  striker: { hp: 85, power: 1.5, senses: 1.0, loud: 1.1, reach: 0, craft: 1, carry: 5,
    plus: "Hits half again as hard, recovers faster.", minus: "Glass jaw." },
};
export const CLASS_IDS = Object.keys(CLASSES);

// Functional item kinds. Each era gives them its own name and look.
export const ITEMS = {
  bomb: { deep: true, use: "aim" },
  wire: { deep: true, use: "fence" },
  cutters: { deep: true, use: "tap" },
  medkit: { deep: true, use: "tap" },
  shield: { deep: true, use: "tap" },
  cloak: { deep: true, use: "tap" },
  radar: { deep: true, use: "tap" },
  decoy: { deep: true, use: "tap" },
  antidote: { deep: true, use: "tap" },
  crate: { objective: true },
};

// How often each kind turns up, per game.
export const LOOT = {
  ctf: { bomb: 5, wire: 7, cutters: 2, medkit: 4, shield: 3, cloak: 3, radar: 3, decoy: 2 },
  zombie: { bomb: 4, wire: 5, antidote: 5, cloak: 3, radar: 3, decoy: 3, shield: 2 },
};

export const TEAM_COLORS = ["#e5484d", "#3e8ef7", "#3fbf6a", "#f2b632"];

// Eras. An era renames teams, classes and items and repaints the map.
export const THEMES = {
  realm: {
    name: "The Realm", tag: "Swords, keeps and old magic",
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
      crate: ["Supply chest", ""],
    },
    words: { base: "keep", jail: "dungeon", fence: "thorn wall", flag: "banner", fire: "archers" },
  },
  neon: {
    name: "Neon Grid", tag: "Chrome, signal and street crews",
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
      crate: ["Data cache", ""],
    },
    words: { base: "node", jail: "lockup", fence: "laser fence", flag: "core", fire: "turrets" },
  },
  waste: {
    name: "The Wasteland", tag: "Rust, grit and whatever you can find",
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
      crate: ["Radio part", ""],
    },
    words: { base: "camp", jail: "pen", fence: "barricade", flag: "standard", fire: "snipers" },
  },
};

// Bots: walking pace in m/s, how far they notice you, seconds before they react, and how readily they strike.
export const DIFFICULTY = {
  training: { react: 5, label: "Boot camp", speed: 0.7, detect: 16, strike: 0, rivals: 1, horde: 2, grow: 0 },
  easy: { react: 4, label: "Easy", speed: 0.95, detect: 26, strike: 0.3, rivals: 2, horde: 3, grow: 120 },
  normal: { react: 2.5, label: "Normal", speed: 1.2, detect: 36, strike: 0.6, rivals: 3, horde: 4, grow: 90 },
  hard: { react: 1.5, label: "Hard", speed: 1.5, detect: 48, strike: 0.85, rivals: 4, horde: 5, grow: 60 },
  nightmare: { react: 0.7, label: "Nightmare", speed: 1.9, detect: 64, strike: 1, rivals: 5, horde: 7, grow: 40 },
};

// Rules the captain can change. Distances in metres, times in seconds.
export const RULES = {
  ctf: {
    depth: "quick",      // "quick": pure tag.  "deep": items, health, battles.
    tagR: 8,             // get this close to an intruder on your land to capture them
    grabR: 8,            // get this close to a flag to take it
    baseR: 10,           // carry the flag this close to your base to score
    capture: "jail",     // "jail": walk to jail and serve time.  "home": walk home and respawn.
    jailTime: 60,
    respawnTime: 60,
    oobGrace: 10,        // seconds outside the boundary before you are sent to jail
    safeTime: 20,        // seconds nobody can tag you after you are freed
    capsToWin: 3,
    timeLimit: 20 * 60,
    matesOnMap: true,
    flagDrop: "return",  // "return": a dropped flag goes straight home.  "stay": it lies where it fell.
    flagReturnT: 30,
    jailbreak: false,    // a free teammate who reaches the jail releases everyone on their team
    battleR: 25,
    turfDps: 4,          // health lost per second while fighting on enemy land
    turretR: 18,         // ...and, more slowly, whenever this close to the enemy flag stand
    turretDps: 2,
    strike: 14,
    strikeCool: 2.5,
    bombR: 9, bombFuse: 4, bombStun: 15, bombDmg: 30,
    fenceWire: 3, fenceMax: 40, fenceStun: 10, fenceDmg: 20,
    scanR: 70, pickR: 7,
  },
  zombie: {
    depth: "deep",
    surviveTime: 10 * 60,
    headStart: 30,       // seconds survivors get before the hunters are released
    biteR: 7,
    infect: "timer",     // "timer": a bite turns you after infectTime unless cured.  "instant": at once.
    infectTime: 45,
    oobGrace: 10,
    safeTime: 12,
    shoveR: 10, shoveStun: 8, shoveCool: 30,
    crates: 5, crateBonus: 40, // each radio part brings rescue this many seconds closer
    bombR: 9, bombFuse: 4, bombStun: 15, bombDmg: 0,
    fenceWire: 3, fenceMax: 40, fenceStun: 12, fenceDmg: 0,
    scanR: 70, pickR: 7,
    matesOnMap: true,
  },
};

export const WARN_BANDS = [60, 30, 15]; // metres at which "far", "near" and "danger" start

export function classStats(cls) {
  return CLASSES[cls] || CLASSES.guard;
}
export function itemName(theme, kind) {
  return (THEMES[theme] || THEMES.realm).items[kind]?.[0] || kind;
}
