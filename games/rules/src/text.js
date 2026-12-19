// What the game says. Each event from the rules becomes a line on screen, a sound,
// and sometimes a spoken phrase. Wording changes with the era.
import { THEMES, itemName } from "./catalog.js";
import { RARITY, RARITY_WORD, RELIC_NAME } from "./wander.js";

// Returns { text, sfx, tone: "good" | "bad" | "", say } or null for events with no line.
export function line(e, ctx) {
  const th = THEMES[ctx.theme] || THEMES.realm, w = th.words, mine = ctx.team;
  const team = (k) => th.teams[k] || "?";
  const Z = ctx.mode === "zombie";
  switch (e.k) {
    case "go": return { text: Z ? "Night falls. Stay alive." : "Go!", sfx: "go", say: Z ? "Night falls" : "Go" };
    case "released": return { text: "The hunters are loose.", sfx: "alarm", tone: "bad", say: "The hunters are loose" };
    case "cant_act": return { text: "You can't do that right now.", sfx: "deny" };
    case "too_far": return { text: "Get closer.", sfx: "deny" };
    case "full": return { text: "Your pack is full.", sfx: "deny" };
    case "got": return { text: "Picked up: " + itemName(ctx.theme, e.kind), sfx: "pickup", tone: "good" };
    case "crate": return { text: `${e.name} found a ${itemName(ctx.theme, "crate").toLowerCase()} (${e.n}/${e.of}). Rescue is ${e.s}s closer.`, sfx: "good", tone: "good" };
    case "thrown": return { text: `Thrown. ${e.s} seconds...`, sfx: "throw" };
    case "incoming": return { text: "INCOMING! Move!", sfx: "alarm", tone: "bad", say: "Incoming" };
    case "bomb_result": return { text: e.hits ? `Hit ${e.hits} ${e.hits > 1 ? "enemies" : "enemy"}. They can't move.` : "Nobody was caught in it.", sfx: e.hits ? "good" : "deny", tone: e.hits ? "good" : "" };
    case "boom": return { sfx: "boom", boom: e };
    case "need_wire": return { text: `You need ${e.need} ${itemName(ctx.theme, "wire").toLowerCase()} for a ${w.fence}. You have ${e.have}.`, sfx: "deny" };
    case "post_a": return { text: `First post planted. Walk up to ${e.max} m and use it again.`, sfx: "tap" };
    case "fence_short": return { text: "Too short. Walk at least 4 m from the first post.", sfx: "deny" };
    case "fence_long": return { text: `Too long (${e.d} m). The limit is ${e.max} m.`, sfx: "deny" };
    case "fence_built": return { text: `${cap(w.fence)} built: ${e.d} m.`, sfx: "good", tone: "good" };
    case "mate_fence": return { text: `${e.name} built a ${w.fence}.` };
    case "no_fence": return { text: `No enemy ${w.fence} within 10 m.`, sfx: "deny" };
    case "fence_cut": return { text: `${cap(w.fence)} destroyed.`, sfx: "good", tone: "good" };
    case "fence_lost": return { text: `One of your ${w.fence}s is down.`, sfx: "bad" };
    case "fence_trip": return { text: `Someone hit your ${w.fence}!`, sfx: "zap", tone: "good" };
    case "full_hp": return { text: "You're at full health.", sfx: "deny" };
    case "healed": return { text: "Health restored.", sfx: "good", tone: "good" };
    case "shield_on": return { text: `${itemName(ctx.theme, "shield")} up for ${e.s}s.`, sfx: "good" };
    case "cloak_on": return { text: `Hidden for ${e.s}s.`, sfx: "good" };
    case "radar_on": return { text: `Enemies revealed for ${e.s}s.`, sfx: "ping" };
    case "decoy_on": return { text: "Decoy planted.", sfx: "good" };
    case "not_bitten": return { text: "You aren't bitten.", sfx: "deny" };
    case "cured": return { text: "Cured. You're safe for a moment.", sfx: "freed", tone: "good", say: "Cured" };
    case "mate_cured": return { text: `${e.name} is cured.` };
    case "shoved": return { text: `Shoved ${e.n} back. Run.`, sfx: "hit", tone: "good" };
    case "shove_miss": return { text: "Nothing in reach.", sfx: "deny" };
    case "no_target": return { text: "No enemy in range.", sfx: "deny" };
    case "blocked": return { text: `${e.name} blocked it.`, sfx: "deny" };
    case "hit": return { text: `You hit ${e.name} for ${e.dmg}.`, sfx: "hit" };
    case "struck": return { text: `${e.name} hit you for ${e.dmg}.`, sfx: "hurt", tone: "bad" };
    case "shield_broke": return { text: "Your shield took it and broke.", sfx: "zap" };
    case "stunned": return { text: { blast: "Caught in the blast.", fence: `You walked into a ${w.fence}.`, shove: "Shoved back.", oob: "Out of bounds." }[e.why] + ` Stay put for ${e.s}s.`, sfx: e.why === "fence" ? "zap" : "hurt", tone: "bad", say: "Stunned. Stay put" };
    case "hold_still": return { text: "Go back to where you were hit. The clock is stopped.", sfx: "deny", tone: "bad" };
    case "recovered": return { text: "You can move again.", sfx: "freed", tone: "good", say: "Go" };
    case "flag_dropped": return { text: `The ${team(e.team)} ${w.flag} was dropped.`, sfx: "tap" };
    case "flag_home": return { text: e.name ? `${e.name} returned the ${team(e.team)} ${w.flag}.` : `The ${team(e.team)} ${w.flag} is back at its ${w.base}.`, sfx: e.team === mine ? "good" : "tap", tone: e.team === mine ? "good" : "" };
    case "flag_taken":
      if (e.team === mine) return { text: `Your ${w.flag} has been taken!`, sfx: "alarm", tone: "bad", say: "They have our " + w.flag };
      if (e.by === mine) return { text: `${e.name} has the ${team(e.team)} ${w.flag}!`, sfx: "flag", tone: "good", say: e.name === ctx.name ? "You have the " + w.flag + ". Bring it home" : "" };
      return { text: `${team(e.by)} took the ${team(e.team)} ${w.flag}.` };
    case "score": return { text: `${team(e.team)} scores! (${e.n})`, sfx: e.team === mine ? "score" : "bad", tone: e.team === mine ? "good" : "bad", say: e.team === mine ? "We scored" : team(e.team) + " scored" };
    case "you_tagged": return { text: `You caught ${e.name}!`, sfx: "good", tone: "good" };
    case "captured": return {
      text: (e.why === "oob" ? "Out of bounds." : `Caught by ${e.by}.`) + (e.to === "jail" ? ` Walk to the ${w.jail}. Your ${e.s}s start when you get there.` : ` Walk back to your ${w.base} to return in ${e.s}s.`),
      sfx: "caught", tone: "bad", say: e.why === "oob" ? "Out of bounds. Go to the " + w.jail : "Caught. Go to the " + (e.to === "jail" ? w.jail : w.base),
    };
    case "mate_captured": return { text: `${e.name} was caught.`, sfx: "bad" };
    case "you_downed": return { text: `You took down ${e.name}.`, sfx: "good", tone: "good" };
    case "downed": return { text: `You're down. Walk back to your ${w.base}; it takes ${e.s}s to return.`, sfx: "lose", tone: "bad", say: "You are down. Go home" };
    case "mate_down": return { text: `${e.name} is down.`, sfx: "bad" };
    case "jail_in": return { text: `In the ${w.jail}. ${e.s}s to serve.`, sfx: "tap" };
    case "freed": return { text: e.why === "jailbreak" ? "Jailbreak! You're free." : `Time served. Nobody can catch you for ${e.s}s.`, sfx: "freed", tone: "good", say: "You are free" };
    case "you_freed": return { text: `You freed ${e.name}.`, sfx: "good", tone: "good" };
    case "respawning": return { text: `Back at your ${w.base}. Returning in ${e.s}s.`, sfx: "tap" };
    case "respawned": return { text: "You're back in the game.", sfx: "freed", tone: "good", say: "Back in the game" };
    case "oob_warn": return { text: `Out of bounds! Get back in within ${e.s}s.`, sfx: "alarm", tone: "bad", say: "Out of bounds" };
    case "under_fire": return { text: `Under fire from their ${w.fire}!`, sfx: "hurt", tone: "bad", say: "Under fire" };
    case "horde_grows": return { text: "Another one crawls in from the edge.", sfx: "bad", tone: "bad" };
    case "bitten": return { text: (e.oob ? "Something got you in the dark." : `Bitten by ${e.by}!`) + ` You turn in ${e.s}s without an ${itemName(ctx.theme, "antidote").toLowerCase()}.`, sfx: "bite", tone: "bad", say: "Bitten. Find an antidote" };
    case "you_bit": return { text: `You bit ${e.name}.`, sfx: "bite", tone: "good" };
    case "mate_bitten": return { text: `${e.name} has been bitten.`, sfx: "bad" };
    case "you_turned": return { text: `${e.name} is one of you now.`, sfx: "good", tone: "good" };
    case "turned": return e.id === ctx.id ? { text: "You have turned. Hunt the living.", sfx: "lose", tone: "bad", say: "You have turned" } : { text: `${e.name} has turned.`, sfx: "bad" };
    case "found": {
      if (e.type === "relic") return { text: `${RARITY_WORD[e.rar]} ${RELIC_NAME[e.shape]} (${RARITY[e.rar]}) +${e.xp}`, sfx: "pickup", tone: "good" };
      if (e.type === "spirit") return { text: `You met ${e.name}, a ${RARITY[e.rar].toLowerCase()} spirit. +${e.xp}`, sfx: "flag", tone: "good" };
      if (e.type === "shrine") return { text: `Waystone reached. +${e.xp}`, sfx: "score", tone: "good", say: "Waystone reached" };
      return { text: `Cache opened. +${e.xp}`, sfx: "pickup", tone: "good" };
    }
    case "quest_done": return { text: `Quest complete! +${e.xp}`, sfx: "level", tone: "good", say: "Quest complete" };
    default: return null;
  }
}
const cap = (s) => s[0].toUpperCase() + s.slice(1);

export const QUEST_TEXT = {
  walk: (q) => `Walk ${q.goal} m`,
  relic: (q) => `Find ${q.goal} relics`,
  spirit: (q) => `Meet ${q.goal} spirit${q.goal > 1 ? "s" : ""}`,
  shrine: () => "Reach a waystone",
  cache: () => "Open a cache",
};
export const fmtTime = (s) => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
