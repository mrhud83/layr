// Levels, experience and challenges. The profile lives on the phone; this file only does the sums.
export const RANKS = ["Wanderer", "Pathfinder", "Trailblazer", "Outrider", "Warden", "Vanguard", "Champion", "Paragon", "Mythwalker", "Legend"];

export function levelFor(xp) {
  let lv = 1, need = 100, into = xp;
  while (into >= need) { into -= need; lv++; need = Math.round(need * 1.2 + 40); }
  return { lv, into, need, rank: RANKS[Math.min(RANKS.length - 1, Math.floor((lv - 1) / 3))] };
}

export const CHALLENGES = [
  { id: "first", name: "First steps", text: "Finish any game", stat: "games", goal: 1 },
  { id: "runner", name: "Flag runner", text: "Capture 5 flags", stat: "caps", goal: 5 },
  { id: "warden", name: "Gatekeeper", text: "Tag 10 intruders", stat: "tags", goal: 10 },
  { id: "scav", name: "Scavenger", text: "Pick up 25 hidden items", stat: "items", goal: 25 },
  { id: "boom", name: "Shock and awe", text: "Stun 10 opponents", stat: "stuns", goal: 10 },
  { id: "builder", name: "Fence builder", text: "Build 5 fences", stat: "fences", goal: 5 },
  { id: "walk", name: "Ten thousand metres", text: "Walk 10 km while playing", stat: "dist", goal: 10000 },
  { id: "dawn", name: "Saw the dawn", text: "Survive a Zombie Apocalypse", stat: "zWins", goal: 1 },
  { id: "radio", name: "Radio operator", text: "Recover 10 radio parts", stat: "crates", goal: 10 },
  { id: "hard", name: "The hard way", text: "Win on Hard or Nightmare", stat: "hardWins", goal: 1 },
  { id: "relics", name: "Collector", text: "Find 20 relics", stat: "relics", goal: 20 },
  { id: "spirits", name: "Spirit friend", text: "Meet 10 spirits", stat: "spirits", goal: 10 },
  { id: "stones", name: "Pilgrim", text: "Reach 5 waystones", stat: "shrines", goal: 5 },
  { id: "quests", name: "Questing", text: "Complete 10 quests", stat: "quests", goal: 10 },
];

// Experience for one finished game, itemised so the results screen can show the sums.
export function xpForGame(mode, res, setup) {
  const s = res.stats, lines = [];
  const add = (label, xp) => { if (xp > 0) lines.push({ label, xp: Math.round(xp) }); };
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
  if (res.won) add("Victory", { training: 20, easy: 50, normal: 80, hard: 130, nightmare: 200 }[setup?.diff] ?? 80);
  return { total: lines.reduce((a, l) => a + l.xp, 0), lines };
}

function bump(profile, before) {
  const done = [];
  for (const c of CHALLENGES) {
    if (profile.done[c.id]) continue;
    if ((profile.totals[c.stat] || 0) >= c.goal) { profile.done[c.id] = 1; profile.xp += 75; done.push(c); }
  }
  const after = levelFor(profile.xp).lv;
  return { done, levelUp: after > before ? after : 0 };
}

export function applyGame(profile, mode, res, setup) {
  const t = profile.totals, s = res.stats, before = levelFor(profile.xp).lv;
  const xp = xpForGame(mode, res, setup);
  t.games = (t.games || 0) + 1;
  if (res.won) {
    t.wins = (t.wins || 0) + 1;
    if (mode === "zombie") t.zWins = (t.zWins || 0) + 1;
    if (setup?.diff === "hard" || setup?.diff === "nightmare") t.hardWins = (t.hardWins || 0) + 1;
  }
  for (const k of ["caps", "tags", "items", "stuns", "fences", "crates", "bites"]) t[k] = (t[k] || 0) + (s[k] || 0);
  t.dist = Math.round((t.dist || 0) + s.dist);
  profile.xp += xp.total;
  return { ...xp, ...bump(profile, before) };
}

// got: the list a Wander walk collected since it was last applied.
export function applyWander(profile, got, walked) {
  const t = profile.totals, before = levelFor(profile.xp).lv;
  let xp = 0;
  for (const g of got) {
    xp += g.xp;
    const k = { relic: "relics", spirit: "spirits", shrine: "shrines", quest: "quests" }[g.type];
    if (k) t[k] = (t[k] || 0) + 1;
    if (g.type === "relic") profile.codex[g.shape + ":" + g.rar] = (profile.codex[g.shape + ":" + g.rar] || 0) + 1;
    if (g.type === "spirit") { profile.spirits.unshift({ seed: g.seed, rar: g.rar, name: g.name }); profile.spirits.length = Math.min(profile.spirits.length, 60); }
  }
  t.dist = Math.round((t.dist || 0) + walked);
  profile.xp += xp;
  return { total: xp, ...bump(profile, before) };
}

export function newProfile() {
  return { v: 1, name: "", cls: "scout", look: { skin: 1, hair: 1, hairC: 0, fit: 0 }, xp: 0, totals: {}, done: {}, codex: {}, spirits: [], wander: null };
}
