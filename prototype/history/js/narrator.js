// Writing and voice. With a Claude API key (kept on this phone only) the stories are written live
// from the located records. Without one, the app shows the records as they are.
import Anthropic from "../vendor/anthropic-sdk.js";
import { NOW, fmtWhen, fmtTime } from "./time.js";
import { fmtDist, compass, RADIUS_M, distance } from "./sources.js";
import { apiKey } from "./auth.js";
import { iconFor } from "./icons.js";
import { SETTINGS, SETTING_KEYS } from "./paleo.js";

const MODEL = "claude-opus-5-5";
export const hasKey = () => !!apiKey();

const VOICE = `You write for Layr, a phone app that shows people the history of the exact ground they are standing on, from today back to bedrock.

Voice: the plain narration of a Ken Burns film or a David Attenborough documentary. Say what happened, where, when and to whom, with names, dates, numbers, distances and, when a source supplies one, a short verbatim quotation. The interest comes from the precision of a fact and how near it is to the reader. It never comes from adjectives. Do not use "imagine", superlatives, rhetorical questions or teasers, and do not tell the reader how to feel or why something matters. Place things relative to the reader when you can ("400 feet north of you", "under this street"). Write in full sentences a narrator could read aloud. Use plain punctuation: no em dashes, no bullet points, no headings, no markdown.

Storytelling: you are the reader's own guide, standing beside them. Tell one continuous story, not a list. Each period leads into the one before it: what was here, who came, what they built or lost, and what that left behind for the next arrivals to find. Carry threads through (a road that was a trail, a mill that used the same falls, a family that reappears). Use people when the records name them and let a quoted line do the work when you have one. Vary sentence length. A plain short sentence after a long one is how this voice lands a fact. The restraint above still holds: the story is made of specifics.

Accuracy: a claim about a specific building, person, event or date at a specific spot must come from the records you are given. Regional background (geology, ice sheets, sea level, which peoples lived here and what they called places, colonial claims, roads and railways) may come from what is well established. If you are not sure of something, leave it out. Never invent a quotation, a name or a number. When records disagree or a date is approximate, say so in a few words.`;

function client() {
  // The key is the user's own, decrypted in memory after sign-in; requests go straight to the API.
  return new Anthropic({ apiKey: apiKey(), dangerouslyAllowBrowser: true, maxRetries: 2 });
}

export function explain(err) {
  if (err instanceof Anthropic.AuthenticationError) return "That API key was not accepted. Check it in Settings.";
  if (err instanceof Anthropic.PermissionDeniedError) return "This API key is not allowed to use the model.";
  if (err instanceof Anthropic.RateLimitError) return "The API is rate limited right now. Try again in a minute.";
  if (err instanceof Anthropic.APIConnectionError) return "Could not reach the Claude API. Check your connection.";
  if (err instanceof Anthropic.APIError) return `The Claude API answered ${err.status}.`;
  return err?.message || "Something went wrong.";
}

async function run({ system, user, schema, effort = "medium", onText }) {
  const stream = client().beta.messages.stream({
    model: MODEL,
    max_tokens: 20000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default", // if a safety classifier declines, the API retries on its default fallback model
    system,
    output_config: schema ? { effort, format: { type: "json_schema", schema } } : { effort },
    messages: [{ role: "user", content: user }],
  });
  if (onText) stream.on("text", (delta, snapshot) => onText(delta, snapshot));
  const msg = await stream.finalMessage();
  if (msg.stop_reason === "refusal") throw new Error("The model declined this request.");
  if (msg.stop_reason === "max_tokens") throw new Error("The answer was cut off. Try again.");
  const text = msg.content.filter(b => b.type === "text").map(b => b.text).join("");
  return schema ? JSON.parse(text) : text;
}

const obj = (properties) => ({ type: "object", properties, required: Object.keys(properties), additionalProperties: false });
const S = { type: "string" }, N = { type: "number" }, I = { type: "integer" };
const KINDS = { type: "string", enum: ["site", "event", "natural", "people", "rock", "fossil"] };

const LIFE_KINDS = ["mammal", "bird", "reptile", "dinosaur", "amphibian", "fish", "shellfish", "jointed", "plant", "other"];
const LIFE_ICONS = { mammal: "paw", bird: "bird", reptile: "track", dinosaur: "track", amphibian: "track", fish: "fish", shellfish: "shell", jointed: "bug", plant: "leaf", other: "bone" };
const hash01 = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619); return ((h >>> 0) % 100000) / 100000; };
const RESEARCH_SCHEMA = obj({
  place_title: S,
  place_line: S,
  here: S,
  overview_script: S,
  report: { type: "array", items: obj({ heading: S, body: S }) },
  eras: { type: "array", items: obj({ from_year: I, to_year: I, title: S, line: S }) },
  finds: { type: "array", items: obj({ ref: I, start_year: I, end_year: I, kind: KINDS, hook: S }) },
  extra_finds: { type: "array", items: obj({ title: S, lat: N, lon: N, start_year: I, end_year: I, kind: KINDS, hook: S, basis: S }) },
  landscapes: { type: "array", items: obj({ from_years_ago: I, to_years_ago: I, setting: { type: "string", enum: SETTING_KEYS }, line: S, basis: { type: "string", enum: ["record", "background"] } }) },
  under: { type: "array", items: obj({ title: S, depth: S, line: S, basis: { type: "string", enum: ["record", "background"] } }) },
  life: { type: "array", items: obj({ ref: I, name: S, kind: { type: "string", enum: LIFE_KINDS }, from_years_ago: I, to_years_ago: I, line: S, basis: { type: "string", enum: ["fossils_listed", "regional"] } }) },
});

const HIDDEN = new Set(["rock", "fossil", "life"]); // not places a person walks to: handled apart from the located records
const where = f => f.dist < 25 ? "at your position" : `${fmtDist(f.dist)} ${compass(f.bearing)}`;

/** Everything the app found for this spot, set out for the model. Both the research and the single story read from it. */
function dossier({ loc, place, finds, context, bedrock, scenes, article, track }, cut = 620) {
  const cands = finds.filter(f => !HIDDEN.has(f.kind)).slice(0, 48);
  const life = finds.filter(f => f.kind === "life");
  const fossils = finds.filter(f => f.kind === "fossil");
  const lines = cands.map((f, i) =>
    `[${i}] ${f.title} | ${where(f)} | ${f.born != null ? (f.dateGuess ? "year mentioned: " : "dated: ") + fmtWhen(f.born) : "undated"}${f.gone != null ? " to " + fmtWhen(f.gone) : ""}${f.heritage ? " | listed: " + f.heritage : ""} | ${f.hook || ""}\n    ${(f.extract || "").replace(/\s+/g, " ").slice(0, cut)}`).join("\n");
  return `The reader is standing at ${loc.lat.toFixed(5)}, ${loc.lon.toFixed(5)}${place ? `: ${[place.local, place.neighbourhood, place.town, place.county, place.state, place.country].filter(Boolean).join(", ")}` : ""}. The current year is ${NOW}. Everything below was found within five miles (${(RADIUS_M / 1000).toFixed(1)} km) of them. Nearer records matter more.

LOCATED RECORDS (Wikipedia and Wikidata; distance and compass direction are from the reader)
${lines || "(none)"}

NEARBY PLACES (context, not pinned)
${context.map(c => `- ${c.title}: ${c.desc || ""}${c.year ? ` (${c.year})` : ""}, ${fmtDist(c.dist)}`).join("\n") || "(none)"}

BEDROCK MAPPED AT THIS POINT (Macrostrat)
${bedrock ? `${bedrock.name}; ${bedrock.interval}; ${bedrock.baseMa} to ${bedrock.topMa} million years old; ${bedrock.lith}. ${bedrock.descrip} ${bedrock.comments}`.trim() : "(no record)"}

ROCK COLUMN FOR THIS AREA, YOUNGEST FIRST (Macrostrat; each unit records what the surface was while it was laid down; gaps mean no rock of that age survives)
${(scenes || []).filter(o => !o.background).map(o => `- ${fmtTime(o.to)} to ${fmtTime(o.from)}: ${o.line} [read as: ${o.key}]`).join("\n") || "(no record)"}

FOSSIL COLLECTIONS IN THE RADIUS (Paleobiology Database)
${fossils.map(f => `- ${where(f)}: ${f.hook}. ${f.extract}`).join("\n") || "(none recorded)"}

LIFE RECORDED IN THE ROCKS OF THE WIDER REGION (Paleobiology Database; none of these was found inside the radius)
${life.map((f, i) => `[L${i}] ${f.title} | ${f.word || "organism"} | ${fmtTime(f.gone ?? f.born)} to ${fmtTime(f.born)} | nearest fossil ${fmtDist(f.found?.dist || 0)} away`).join("\n") || "(none recorded)"}

WHERE THIS SPOT OF CRUST SAT ON THE GLOBE (GPlates, PALEOMAP plate model: a reconstruction, so say "by plate reconstructions" once if you use it; today it is at ${loc.lat.toFixed(1)}° latitude)
${(track || []).map(t => `${t.ma} million years ago: ${Math.abs(t.lat).toFixed(0)}° ${t.lat >= 0 ? "north" : "south"} of the equator`).join("\n") || "(not available)"}

THE ARTICLE ABOUT THIS PLACE (Wikipedia: ${article?.title || "none found"})
${article ? [article.intro, article.name && "Name: " + article.name, article.history && "History: " + article.history, article.geography && "Geography: " + article.geography].filter(Boolean).join("\n\n") : "(none)"}`;
}

/** One pass over everything found: the overview, the report, local era names, and a dated, curated list of finds. */
export async function research(state, onText) {
  const user = `${dossier(state)}

Write the following.

place_title: the name a local would give this exact spot (street, green, neighbourhood or town). Two to four words.
place_line: one sentence of at most 16 words that says what this ground is, as a fact.

here: 130 to 170 words. This is the first thing the reader sees and it has to answer, in facts, the question "what is this place?". Start with the exact spot and the few hundred yards around it, nearest things first. Then say what is true of this place and of few others: the specific thing that happened, was made, was decided or was found here. State those facts and stop. Do not call the place unique, important or special; the facts do that work.

overview_script: a narration of 170 to 200 words, read aloud by the phone. It is the story of this ground told backwards, in one breath. Begin where the reader's feet are today, then let each paragraph step further back, with every step tied to the last one by something that connects them (the same road, the same river, the same hill, the people who were displaced by the people just described). Pass through the last century, the centuries before it, the people who lived here before written records and what is known of them, the cold of the last ice age or its equivalent here, and the sea, swamp, river or desert that the rock column records. End on the oldest thing, stated plainly, with the reader standing on it. Do not list. Do not open sentences with a bare year more than twice.

report: this is the long read, the piece a guide would write for one visitor about this one place. Seven to nine sections. The first is headed "Where this place came from": why a settlement began at this point and not a mile away (the ford, the ridge, the road, the falls, the land grant), who began it, when, and where its name comes from. Then the sections move backwards through time, from the street as it is to the bedrock, each one picking up where the last left off. One of them, placed where it fits, sets this ground in the larger story: the road, river, colony, migration, war or industry that it was one part of, and what part it played. The last section is headed "Under your feet" and goes down through the ground in order, from the paving to the bedrock: made ground and old foundations, buried surfaces and what has been dug up from them, the soil and what laid it, then the rock, how it formed and what is in it. Each has a short heading (a period or a subject, no colon) and a body of 130 to 220 words in two paragraphs. Open each section on a scene or a person, not a summary. Name the people, give the numbers, quote the line when a record has one, and say where each thing is from the reader. Follow the consequences from one section into the next. For the prehistoric sections, describe what the land was according to the rock column and fossil records, and say when the record is silent.

landscapes: what the land at this spot was in prehistory, as consecutive stretches from 11,700 years ago back to the oldest rock, without overlaps. Use the rock column: each unit's setting covers its age range. Choose setting from the list; use "ice" only where glacial ice is known to have covered this spot, "tundra" for cold open ground beyond the ice, and "unknown" for any stretch the records and established regional geology do not cover. line: one sentence of at most 26 words that says what was here and what records it. basis: "record" if it comes from the rock column or fossils above, "background" if it comes from established regional geology.

under: what lies beneath the reader, as five to eight layers in order from the surface down, ending at the bedrock mapped here. Each is something a person could in principle dig to: paving and fill, the foundations or cellar floors of what stood before, a ploughed field surface, a buried stream or road bed, objects known to have been found in the ground nearby, the soil and the deposit it formed in, weathered rock, bedrock. title: at most five words. depth: a plain estimate such as "the top two feet" or "below about ten feet" only when the records or established local geology support one, otherwise an empty string. line: one or two sentences, at most 36 words, saying what it is, how old, and what it holds. basis: "record" when it rests on the records above, "background" when it is what is generally true of ground like this. Leave out any layer you cannot support.

life: 14 to 22 animals and plants a person standing here would have met in the times before the located records begin, from a few centuries ago back to the oldest rock. Spread them over the whole span: the forest and its animals before the towns, the cold-climate animals of the last glacial period, and for older times the creatures and plants of the settings in the rock column. Use the regional fossil list where it has something a general reader would find worth meeting (ref is the number after L) and add others that are well established for this region and period (ref -1). name: the common name where there is one, then the scientific name in brackets. kind: from the list. from_years_ago is the older end and to_years_ago the newer end of when it lived in this region. line: one sentence of at most 28 words saying what it was and what it did here, with a size, a number or a habit. basis: "fossils_listed" if it is in the regional fossil list, "regional" otherwise. Never invent a find spot.

eras: eight to eleven consecutive spans that cover this place from ${NOW} back to the age of the bedrock. from_year is the older end, to_year the newer end, as calendar years (negative for BCE; for deep time use minus the number of years ago, for example -12000 or -200000000). title: at most five words naming what this place was in that span (for example "Lenape homeland", "Under the Laurentide ice", "Canal and railroad town"). line: one factual sentence of at most 22 words.

finds: choose up to 30 of the located records that a curious person would walk to. Prefer the nearest, the oldest and the most specific; leave out the ordinary. ref is the number in square brackets. start_year is when it came into being or happened; end_year is when it ceased, was demolished or ended, or 0 if it is still there. For a battle or other event give the same year for both. Use the record's own date when it has one; otherwise take it from the text; if you cannot tell, use 0 for start_year. hook: one sentence of at most 24 words with the single most concrete fact about it.

extra_finds: up to eight places within five miles that are missing from the records above and that you can locate to within about 200 yards with confidence: a named river crossing, a documented village or portage of the people who lived here, a glacial feature, a shoreline, a quarry, a vanished building whose site is known. Give coordinates, years as above, a hook, and in basis a few words on how the location is known. If you are not confident of the location, leave it out. An empty list is fine.`;
  return run({ system: VOICE, user, schema: RESEARCH_SCHEMA, onText });
}

/** Fold the research back into the find list. */
export function applyResearch(res, state) {
  const cands = state.finds.filter(f => !HIDDEN.has(f.kind)).slice(0, 48);
  const keep = new Map();
  const ya = y => y === 0 ? null : Math.max(0, NOW - y);
  for (const r of res.finds || []) {
    const f = cands[r.ref];
    if (!f) continue;
    const born = ya(r.start_year);
    if (born != null) { f.born = born; f.dateGuess = false; }
    f.gone = r.end_year !== 0 && r.end_year < NOW - 1 ? ya(r.end_year) : null;
    if (f.gone != null && f.born != null && f.gone > f.born) f.gone = f.born;
    f.kind = r.kind; f.hook = r.hook; f.curated = true; f.win = null; f.icon = iconFor(f);
    keep.set(f.id, f);
  }
  const others = state.finds.filter(f => f.kind === "rock" || f.kind === "fossil");
  // life of the time: Claude's choice, set down around the reader. Entries it left out of the regional fossil list are dropped.
  const listed = state.finds.filter(f => f.kind === "life"), living = [];
  for (const x of res.life || []) {
    if (!(x.from_years_ago > 0) || !x.name) continue;
    const base = x.ref >= 0 ? listed[x.ref] : null;
    const a = hash01(x.name), b = hash01(x.name + "#"), R = 6371008.8, d = 70 + b * b * 1500, brg = a * 2 * Math.PI;
    const at = base || { lat: state.loc.lat + (d * Math.cos(brg) / R) * 180 / Math.PI, lon: state.loc.lon + (d * Math.sin(brg) / R / Math.cos(state.loc.lat * Math.PI / 180)) * 180 / Math.PI };
    living.push({
      ...(base || { source: "Claude, from general knowledge of the region", extract: "" }),
      id: base ? base.id : "life:x" + living.length, kind: "life", scattered: true, title: x.name, lat: at.lat, lon: at.lon, dist: distance(state.loc, at),
      born: x.from_years_ago, gone: x.to_years_ago > 0 && x.to_years_ago < x.from_years_ago ? x.to_years_ago : null, hook: x.line, icon: LIFE_ICONS[x.kind] || "bone", curated: true, win: null,
      basis: base ? base.basis : "well established for this region and period; no find spot is claimed, and the marker is placed near you for exploring",
    });
  }
  if (!living.length) living.push(...listed);
  const extras = [];
  (res.extra_finds || []).forEach((x, i) => {
    if (!isFinite(x.lat) || !isFinite(x.lon)) return;
    const d = distance(state.loc, x);
    if (d > RADIUS_M) return;
    extras.push({
      id: "x" + i, title: x.title, lat: x.lat, lon: x.lon, dist: d, kind: x.kind, born: ya(x.start_year), gone: x.end_year !== 0 && x.end_year < NOW - 1 ? ya(x.end_year) : null,
      hook: x.hook, extract: "", basis: x.basis, approx: true, source: "Claude, from general knowledge", curated: true,
    });
    extras[extras.length - 1].icon = iconFor(extras[extras.length - 1]);
  });
  // Keep Claude's picks first; if it kept very few, top up with the best remaining records.
  const rest = cands.filter(f => !keep.has(f.id)).slice(0, Math.max(0, 12 - keep.size));
  return [...keep.values(), ...rest, ...extras, ...others, ...living];
}

/** A longer account of one find, streamed as it is written. */
export function story(find, place, onText) {
  const user = `The reader is ${find.dist < 25 ? "standing on" : fmtDist(find.dist) + " from"} this place${find.dist >= 25 ? `, which lies to their ${compass(find.bearing)}` : ""}${place?.town ? `, in ${place.town}` : ""}.

${find.title}
${find.born != null ? `Date: ${fmtWhen(find.born)}${find.gone != null ? " to " + fmtWhen(find.gone) : ""}` : "Undated"}${find.heritage ? `\nListed: ${find.heritage}` : ""}
Source (${find.source}):
${find.extract || find.hook || "(no text on record)"}${find.basis ? `\nHow the location is known: ${find.basis}` : ""}

Write 150 to 220 words about it in two or three paragraphs. Open with the most concrete fact. Keep to what the source says, plus well-established background where it helps the reader understand what stood or happened here. Plain text only.`;
  return run({ system: VOICE, user, effort: "low", onText });
}

// ---------- one true story ----------
const TALE_VOICE = `You write for Layr, a phone app that shows a person the history of the exact ground they are standing on. This is the piece the app exists for: one true story from this spot, told so that the reader looks up from the phone and sees the place in front of them differently. The person who commissioned it put it this way: "The point is the stories and imagination. What gets us in touch with the past." The more local it is and the more it is a story, the better.

Choosing. Tell one thing only. Near beats famous: something that happened on this lot, this corner, this field or this stretch of road is worth more than something larger a mile off, and anything beyond about a mile has to be extraordinary to be chosen. It must be an event and not a description: someone, or some creature, doing something on a day or in a season, with something at stake and a turn in it. Strong material is a death, a rescue, an escape, a crime, a trial, a disaster, a deception, an invention, a meeting, a last stand, a discovery in the ground, the first or the last of something, an ordinary person caught up in a large event, a thing lost or buried that is still there, a coincidence the records document. Weak material is a founding date, a building style, a heritage listing, a succession of owners, a famous person who passed through. If the well-known story of this town really is the best one and it happened close by, tell it through the part most people do not know. The oldest layers count too: an animal that died here, the edge of an ice sheet, a shoreline. The test is whether the reader would stop a friend to tell them.

Telling. Begin inside the moment: a day, an hour if the sources give one, a named person in the middle of doing something, at a place fixed from where the reader stands ("forty yards to your left, where the bank is now"). Then let it unfold in order: what the person wanted, what stood in the way, what happened, what it cost, what came of it. Keep the reader's own position in the story. The past tense is the default; the opening scene may be in the present tense if it reads better. Use the verbatim words of a letter, a diary, a newspaper or a court record when you have them, and say whose they are. Vary the sentences; a short plain one after a long one lands a fact. Finish on a concrete thing, an object, a mark in the ground, a line someone wrote, a number, and stop there.

Imagination. The reader's imagination is the point, and exact physical detail is what starts it. You may build the scene around the documented event from what is established about this place and period: what the ground was then (a field, a marsh, a dirt road one wagon wide), the light and weather that the date implies or a source records, what could be seen and heard from this spot, what people wore, carried, ate and worked with, how long a journey took. Keep that to what was certainly or very probably so. Never use it to supply a named person, an action, a thought, a spoken word, a number or an object that the sources do not give. Where the record stops, say so in a few words: "the account does not say".

Truth. Every event, name, date, number and quotation comes from the records you are given or from a page you read while searching. When sources disagree, say so in a clause. When the familiar version is a legend, tell what the records support and call the rest tradition. A modest true story is better than an embellished one. If nothing near the reader has a story in it, look further out within the five miles and say plainly how far away it is.

Voice. The plain narration of a Ken Burns film or a David Attenborough documentary. The facts carry it. No superlatives, no rhetorical questions, no teasers ("little did they know"), no "imagine", no telling the reader how to feel or why it matters, no closing moral or reflection. Full sentences a narrator could read aloud. Plain punctuation: no em dashes, no bullet points, no headings, no markdown.`;

const SEARCH = [{ type: "web_search_20260318", name: "web_search", max_uses: 8 }];
const TALE_KEYS = ["TITLE", "LINE", "DATE", "YEAR", "PLACE", "SPOT", "LOOK", "STORY", "TRACE", "BASIS", "SOURCES"];
function taleAsk({ told, around }) {
  return `YOUR TASK
Find the one true story from this ground that the reader will repeat to the next person they meet, and tell it.

The records above are where to start, not the limit of what you may use. They are short and they miss most of what happened here. If you have a web search tool, use it before you write. Look for what the short records leave out: the local historical society, the town or county history, National Register nomination forms, the text of historical markers, newspaper accounts, court records, archaeological reports, diaries and letters. Search by the street, the building, the family or the event by name, not only by the town. Follow the most promising lead through to the details (who, which day, what was said, what was found) instead of surveying everything. Prefer pages that give their own sources.
${around ? `\nThe reader has turned the time dial to ${around.label}. Choose a story from about that time if a good one exists near them. If none does, take the nearest in time and let the date line make that clear.\n` : ""}${told.length ? `\nAlready told to this reader, so choose something else, about different people and a different event:\n${told.map(t => `- ${t}`).join("\n")}\n` : ""}
When you have finished looking, write nothing except the following, in exactly this layout, each label at the start of its own line:

=== STORY ===
TITLE: at most seven words, naming a thing, a person or an act. Not a teaser.
LINE: the thing itself in one sentence of at most 32 words, as the reader would say it to a friend, with the name, the date and how far it is from where they stand.
DATE: when it happened, as exactly as the sources allow, as a reader should see it ("3 January 1777", "Winter 1838", "About 12,000 years ago").
YEAR: one whole number for the app's time dial: the calendar year (negative for BCE), or for deep time minus the number of years ago (for example -12000).
PLACE: where it happened. Write "record N" with the number in square brackets from LOCATED RECORDS if it is at one of those; or "here" if it is the ground within about 100 feet of the reader; or decimal coordinates as "lat, lon" if you can place it to within about 200 yards. If you cannot place it that closely, use the nearest located record that anchors it.
SPOT: at most 14 words placing it from the reader ("400 feet north-east of you, where the bank now stands").
LOOK: one sentence telling the reader which way to face or where to walk from where they stand, and what marks the place today.
STORY:
The story, 350 to 500 words in four to six paragraphs separated by blank lines.
TRACE: one or two sentences on what is left of it that the reader can see, touch or stand on today and where it is, or what still lies in the ground. If nothing is left, say that.
BASIS: one or two sentences saying what the account rests on, which parts of the scene are reconstructed from what is known of the period, and anything that is in doubt.
SOURCES:
One per line, as "Title | URL", for each web page you read and used. For a located record, write "record N". List nothing you did not use.`;
}
function taleSection(t, key) {
  const m = new RegExp(`^${key}:[ \\t]*`, "m").exec(t); if (!m) return "";
  const rest = t.slice(m.index + m[0].length); let end = rest.length;
  for (const k of TALE_KEYS.slice(TALE_KEYS.indexOf(key) + 1)) { const x = new RegExp(`^${k}:`, "m").exec(rest); if (x && x.index < end) end = x.index; }
  return rest.slice(0, end).trim();
}
/** Read the labelled layout back into fields. Works on a half-written answer too, so the page can fill as it arrives. */
export function parseTale(text, cands = []) {
  const i = text.lastIndexOf("=== STORY ===");
  const t = (i >= 0 ? text.slice(i + 13) : text).replace(/^[ \t]*[*#]*[ \t]*([A-Z]{4,7}):\**/gm, "$1:");
  const g = k => taleSection(t, k), one = k => g(k).split("\n")[0].trim();
  const place = one("PLACE"), rec = /record\s*\[?(\d+)\]?/i.exec(place), ll = /(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)/.exec(place);
  const year = parseInt(one("YEAR").replace(/[, ]/g, ""), 10);
  const sources = [];
  for (const raw of g("SOURCES").split("\n")) {
    const line = raw.replace(/^[-•*\s]+/, "").trim(); if (!line) continue;
    const r = /^record\s*\[?(\d+)\]?/i.exec(line), url = (/https?:\/\/[^\s|)>\]]+/.exec(line) || [])[0];
    if (r && cands[+r[1]]) sources.push({ title: `${cands[+r[1]].title} (${cands[+r[1]].source || "record"})`, url: cands[+r[1]].url || "" });
    else if (url) sources.push({ title: line.replace(url, "").replace(/[|\s]+$/, "").replace(/^\[|\]\($/g, "").trim() || url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0], url: url.replace(/[.,;]+$/, "") });
    else if (line.length < 160 && !r) sources.push({ title: line, url: "" });
  }
  return {
    title: one("TITLE"), line: one("LINE"), date: one("DATE"), year: isFinite(year) ? year : null,
    ref: rec && cands[+rec[1]] ? cands[+rec[1]].id : null, at: !rec && ll ? { lat: +ll[1], lon: +ll[2] } : null,
    spot: one("SPOT"), look: one("LOOK"), story: g("STORY"), trace: g("TRACE"), basis: g("BASIS"), sources,
  };
}
/** One story, researched and written for this spot. onStep reports what it is doing; onText gets the answer so far. */
export async function tale(state, { told = [], around = null, onStep, onText } = {}) {
  const cands = state.finds.filter(f => !HIDDEN.has(f.kind)).slice(0, 48);
  const user = `${dossier(state, 1100)}\n\n${taleAsk({ told, around })}`;
  let text = "", searches = 0, searchOff = false;
  const cited = new Map();
  const attempt = async tools => {
    const messages = [{ role: "user", content: user }];
    text = ""; searches = 0;
    for (let turn = 0; turn < 5; turn++) {
      const stream = client().beta.messages.stream({
        model: MODEL, max_tokens: 20000,
        betas: ["server-side-fallback-2026-07-01"], fallbacks: "default",
        system: TALE_VOICE, output_config: { effort: "medium" },
        ...(tools ? { tools } : {}), messages,
      });
      stream.on("text", d => { text += d; onText?.(text); });
      stream.on("contentBlock", b => {
        if (b.type !== "server_tool_use") return;
        if (b.input?.query) { searches++; onStep?.(`Searching: ${b.input.query}`); } else onStep?.("Reading what it found");
      });
      const msg = await stream.finalMessage();
      for (const b of msg.content) for (const c of (b.type === "text" && b.citations) || []) if (c.url && !cited.has(c.url)) cited.set(c.url, { title: c.title || "", url: c.url });
      if (msg.stop_reason === "pause_turn") { messages.push({ role: "assistant", content: msg.content }); continue; } // a long search: send it back to carry on
      if (msg.stop_reason === "refusal") throw new Error("The model declined this request.");
      if (msg.stop_reason === "max_tokens") throw new Error("The answer was cut off. Try again.");
      return;
    }
  };
  try { await attempt(SEARCH); }
  catch (e) {
    // a key or organisation without web search answers 400 or 403: write from the records alone
    if (!(e instanceof Anthropic.BadRequestError || e instanceof Anthropic.PermissionDeniedError)) throw e;
    console.warn("tale: search refused, writing from the records", e);
    onStep?.("Web search is not available with this key. Writing from the records.");
    searchOff = true;
    await attempt(null);
  }
  const t = parseTale(text, cands);
  if (!t.story || !t.title) throw new Error("No story came back. Try again.");
  for (const c of cited.values()) if (!t.sources.some(x => x.url === c.url)) t.sources.push(c);
  return { ...t, searches, searchOff, written: true };
}

// without a key: the record that most looks like a story, quoted as it stands
const EVENTFUL = /\b(battle|skirmish|massacre|murder|killed|hanged|executed|lynch|wreck|sank|sunk|explo|burned|fire\b|flood|riot|duel|escape|kidnap|spy|spies|treason|crash|collision|disaster|buried|skeleton|mastodon|mammoth|meteor|siege|ambush|shot\b|assassin|epidemic|plague|witch|pirate|smuggl|treasure|tunnel|underground railroad|fugitive|enslaved|mutiny|strike\b|surrender|invent|discover|excavat|unearthed|captured|prisoner|drowned|collapse|earthquake|hurricane|tornado)\w*/gi;
export function plainTale({ finds }, { told = [], around = null } = {}) {
  const pool = finds.filter(f => !HIDDEN.has(f.kind) && f.extract && f.extract.length > 200 && !told.includes(f.title));
  const score = f => {
    const hits = new Set(((f.title + " " + f.extract).match(EVENTFUL) || []).map(x => x.toLowerCase().slice(0, 5))).size;
    const near = 0.3 + 0.7 / (1 + (f.dist / 1200) ** 1.3);
    const when = around && f.born != null ? 1 / (1 + Math.abs(Math.log((f.born + 20) / (around.ya + 20))) * 2) : 1;
    return (0.6 + hits) * near * when * (f.kind === "event" ? 1.5 : 1) * (f.born != null ? 1.15 : 1);
  };
  const f = pool.sort((a, b) => score(b) - score(a))[0];
  if (!f) return null;
  const sent = f.extract.replace(/\s*\n\s*/g, " ").split(/(?<=[.!?])\s+(?=[A-Z"“])/), parts = [];
  for (let i = 0; i < Math.min(sent.length, 12); i += 3) parts.push(sent.slice(i, i + 3).join(" "));
  return {
    title: f.title, line: f.hook || "", date: f.born != null ? fmtWhen(f.born) : "Undated", year: null, ya: f.born, ref: f.id, at: null,
    spot: f.dist < 25 ? "Where you are standing" : `${fmtDist(f.dist)} ${compass(f.bearing)} of you`, look: "", story: parts.join("\n\n"), trace: "", basis: "",
    sources: [{ title: `${f.title} (${f.source || "Wikipedia"})`, url: f.url || "" }], plain: true,
  };
}

const TOUR_SCHEMA = obj({ intro: S, stops: { type: "array", items: obj({ ref: I, title: S, text: S }) }, arrival: S });

/** Narration for a walk: an opening, something to say near each thing the route passes, and the arrival. */
export function tour({ place, dest, total, near }, onText) {
  const user = `The reader is about to walk ${fmtDist(total)} ${place?.town ? "in " + place.town : ""} to ${dest.title}. The current year is ${NOW}. Their phone will read each part aloud as they reach it.

DESTINATION
${dest.title} (${dest.born != null ? fmtWhen(dest.born) : "undated"}): ${dest.hook || ""}
${(dest.extract || "").slice(0, 1200)}

PASSED ON THE WAY (in walking order; distance is how far into the walk)
${near.map((n, i) => `[${i}] at ${fmtDist(n.at)}, ${Math.round(n.off * 3.28 / 10) * 10} ft from the path: ${n.find.title} (${n.find.born != null ? fmtWhen(n.find.born) : "undated"}). ${n.find.hook || ""} ${(n.find.extract || "").replace(/\s+/g, " ").slice(0, 500)}`).join("\n") || "(nothing on record along the path)"}

intro: 50 to 80 words, spoken as they set off. Say where they are going and one fact about the ground they are leaving.
stops: one entry for each passed place worth a mention (ref is its number), 60 to 110 words each, in walking order. Say which side or how near it is only if the record makes that clear.
arrival: 90 to 140 words, spoken when they reach ${dest.title}.`;
  return run({ system: VOICE, user, schema: TOUR_SCHEMA, onText });
}

/** Claude's reading of the prehistoric land replaces the automatic one where it is usable. */
export function applyScenes(res, scenes) {
  const mine = (res.landscapes || []).filter(o => SETTINGS[o.setting] && o.from_years_ago > o.to_years_ago && o.from_years_ago > 11700)
    .map(o => ({ from: o.from_years_ago, to: Math.max(o.to_years_ago, 11700), key: o.setting, line: o.line, source: o.basis === "record" ? "Macrostrat rock column, read by Claude" : "Regional geology, from Claude's general knowledge", background: o.basis !== "record" }))
    .sort((a, b) => a.to - b.to);
  for (let i = 1; i < mine.length; i++) if (mine[i].to < mine[i - 1].from) mine[i].to = mine[i - 1].from; // no overlaps
  const ok = mine.filter(o => o.from > o.to);
  return ok.length >= 2 ? ok : scenes;
}

// ---------- without a key: the same story, assembled from the records as they stand ----------
const firstSentence = t => ((t || "").replace(/\s+/g, " ").match(/^.{20,260}?[.!?](?=\s|$)/) || [""])[0];
const lc = t => t ? t[0].toLowerCase() + t.slice(1) : t;
export function plainResearch({ place, finds, bedrock, counts, scenes, article }) {
  const sites = finds.filter(f => !HIDDEN.has(f.kind));
  const living = finds.filter(f => f.kind === "life").sort((a, b) => a.born - b.born);
  const dated = sites.filter(f => f.born != null).sort((a, b) => a.born - b.born);
  const near = [...sites].sort((a, b) => a.dist - b.dist);
  const fossils = finds.filter(f => f.kind === "fossil");
  const title = place?.local || place?.town || "Where you stand";
  const DIR = { N: "north", NE: "north-east", E: "east", SE: "south-east", S: "south", SW: "south-west", W: "west", NW: "north-west" };
  const whereIs = f => f.dist < 25 ? "where you are standing" : `${fmtDist(f.dist)} to your ${DIR[compass(f.bearing)]}`;
  const cap = t => t[0].toUpperCase() + t.slice(1), age = ya => fmtTime(ya).replace(/ ago$/, "");
  const tell = f => { const x = firstSentence(f.extract); return x ? ` ${x}` : ""; };

  // where you stand
  const here = [];
  if (place?.town) here.push(`You are ${place.local ? `on ${place.local} in` : "in"} ${place.town}${place.state ? ", " + place.state : ""}.`);
  if (near[0]) here.push(`The nearest thing on record is ${near[0].title}, ${whereIs(near[0])}${near[0].born != null ? `, which dates from ${fmtWhen(near[0].born)}` : ""}.${tell(near[0])}`);
  if (near[1]) here.push(near[1].dist < 25 && near[0].dist < 25 ? `${near[1].title}${near[1].born != null ? ` (${fmtWhen(near[1].born)})` : ""} is on record at the same spot.` : `${near[1].title} is ${whereIs(near[1])}${near[1].born != null ? ` (${fmtWhen(near[1].born)})` : ""}.`);
  here.push(`In all, ${counts.records} located records lie within five miles of you.`);

  // the story, walking backwards: one find from each stretch of time, the nearest that is on record
  const pick = (lo, hi) => dated.filter(f => f.born >= lo && f.born < hi).sort((a, b) => a.dist - b.dist)[0];
  const spans = [[0, 75], [75, 150], [150, 225], [225, 320], [320, 1e4]];
  const say = [
    (f, y) => `Step back to ${y}, and ${f.title} is ${whereIs(f)}.`,
    (f, y) => `Keep going, to ${y}: ${f.title}, ${whereIs(f)}.`,
    (f, y) => `By ${y} you have reached ${f.title}, ${whereIs(f)}.`,
    (f, y) => `Older still is ${f.title}, from ${y}, ${whereIs(f)}.`,
    (f, y) => `And the oldest thing with a date on it near you is ${f.title}, ${y}, ${whereIs(f)}.`,
  ];
  const story = [], used = [];
  if (place?.town) story.push(`This is ${place.local ? place.local + ", " : ""}${place.town}, as it stands today.`);
  for (const [lo, hi] of spans) {
    const f = pick(lo, hi); if (!f) continue;
    story.push(say[Math.min(used.length, say.length - 1)](f, fmtWhen(f.born)) + tell(f)); used.push(f);
  }
  const prehistory = (scenes || []).filter(o => o.key !== "unknown");
  const cold = prehistory.find(o => o.background), rocks = prehistory.filter(o => !o.background);
  if (used.length && prehistory.length) story.push("Earlier than the written record, the trail runs through the ground itself.");
  if (cold) story.push(`Twenty thousand years ago, in the last glacial period, this was ${SETTINGS[cold.key].name.toLowerCase()}.`);
  // three stops down the rock column: the youngest, one from the middle, the oldest
  const stops = [...new Set([rocks[0], rocks[Math.floor(rocks.length / 2)], rocks[rocks.length - 1]])].filter(Boolean);
  stops.forEach((o, i) => story.push(`${i ? "Deeper, " + age(o.from) + " back" : cap(age(o.from)) + " back"}, the rock recorded for this region is the ${o.unit || "local bedrock"}, left by ${/^[aeiou]/i.test(SETTINGS[o.key].name) ? "an" : "a"} ${SETTINGS[o.key].name.toLowerCase()}.`));
  if (fossils[0]) story.push(`${fossils[0].title.replace(/^Fossils: /, "")} ${fossils.length > 1 ? "and other fossils have" : "has"} been collected ${fmtDist(fossils[0].dist)} from here, in rock ${age(fossils[0].born)} old.`);
  if (bedrock) story.push(`And under all of it, under your feet now, is the ${bedrock.name}${bedrock.lith ? ": " + bedrock.lith.split(/[;,]/)[0].trim().toLowerCase() : ""}, laid down ${fmtTime(bedrock.baseMa * 1e6)}.`);

  // the long read: the same walk backwards, with everything that is on record
  const sect = (heading, list) => list.length ? { heading, body: list.map(f => `${f.title}${f.born != null ? ` (${fmtWhen(f.born)})` : ""}, ${whereIs(f)}.${tell(f) || (f.hook ? " " + f.hook + "." : "")}`).join("\n\n") } : null;
  // the place's own article supplies what no list of records can: where it came from. It is quoted, not rewritten.
  const quoted = (heading, text) => text ? { heading, body: text, quote: `Quoted from Wikipedia, “${article.title}”`, url: article.url } : null;
  const under = [];
  for (const o of prehistory.filter(o => !o.background)) under.push({ title: o.unit ? cap(o.unit) : SETTINGS[o.key].name, depth: "", line: `${cap(age(o.to))} to ${age(o.from)} old. ${o.line}`, basis: "record" });
  if (bedrock && !under.some(u => u.title.toLowerCase() === bedrock.name.toLowerCase())) under.push({ title: bedrock.name, depth: "", line: `The bedrock mapped at this point: ${[bedrock.interval, bedrock.lith].filter(Boolean).join("; ").toLowerCase()}, ${bedrock.baseMa} to ${bedrock.topMa} million years old.`, basis: "record" });
  const report = [
    quoted("Where this place came from", article?.history),
    quoted("The name", article?.name),
    quoted("The setting", article?.geography),
    sect("The last hundred years", dated.filter(f => f.born < 100).slice(0, 5)),
    sect("The nineteenth century and after", dated.filter(f => f.born >= 100 && f.born < NOW - 1800).slice(0, 6)),
    sect("Before 1800", dated.filter(f => f.born >= NOW - 1800).slice(0, 6)),
    prehistory.length ? { heading: "Before the map", body: prehistory.slice(0, 10).map(o => `${fmtTime(o.to)} to ${fmtTime(o.from)}: ${SETTINGS[o.key].name}. ${o.line}`).join("\n\n") } : null,
    living.length ? { heading: "What lived here", body: "No animal or plant older than the written record has been found inside your five miles and logged in the open databases. These come from the same rocks farther out. The map sets them down around you, to be found as you go back.", life: living.slice(0, 18).map(f => ({ id: f.id, title: f.title, icon: f.icon, when: fmtTime(f.born), line: f.hook })) } : null,
  ].filter(Boolean);
  if (article?.intro) here.unshift(article.intro.split(/(?<=\.)\s/).slice(0, 2).join(" "));
  return {
    place_title: title, place_line: place?.town ? `${place.town}${place.state ? ", " + place.state : ""}` : "",
    here: here.join(" "), overview_script: story.join(" "), report, under, eras: [], plain: true,
  };
}
export function plainTour({ dest, total, near }) {
  return {
    intro: `This walk is ${fmtDist(total)} to ${dest.title}.`,
    stops: near.map((n, i) => ({ ref: i, title: n.find.title, text: `${n.find.title}${n.find.born != null ? ", " + fmtWhen(n.find.born) : ""}. ${n.find.hook || ""} ${(n.find.extract || "").split(/(?<=\.)\s/).slice(0, 3).join(" ")}`.trim() })),
    arrival: `${dest.title}${dest.born != null ? ", " + fmtWhen(dest.born) : ""}. ${(dest.extract || dest.hook || "").split(/(?<=\.)\s/).slice(0, 5).join(" ")}`.trim(),
  };
}

// ---------- the phone's voice ----------
const synth = typeof speechSynthesis !== "undefined" ? speechSynthesis : null;
let voices = [];
const loadVoices = () => { voices = synth ? synth.getVoices() : []; };
if (synth) { loadVoices(); synth.addEventListener?.("voiceschanged", loadVoices); }
function pickVoice() {
  const en = voices.filter(v => /^en[-_]/i.test(v.lang));
  const want = [/premium/i, /enhanced/i, /siri/i, /^(Daniel|Oliver|Arthur|Serena|Ava|Evan|Nathan|Jamie|Tom)\b/, /Google UK English Male/, /^Samantha/];
  for (const re of want) { const v = en.find(v => re.test(v.name)); if (v) return v; }
  return en.find(v => v.default) || en[0] || null;
}

export const Voice = {
  speaking: false, paused: false, _q: [], _i: 0, _cb: null,
  available: !!synth,
  sentences: text => (text.match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) || [text]).map(s => s.trim()).filter(Boolean),
  /** Speak text sentence by sentence. cb(index, total) fires as each begins; cb(-1) at the end. */
  say(text, cb) {
    if (!synth) { cb?.(-1); return; }
    this.stop();
    this._q = this.sentences(text); this._i = 0; this._cb = cb; this.speaking = true; this.paused = false;
    this._next();
  },
  _next() {
    if (!this.speaking) return;
    if (this._i >= this._q.length) { this.speaking = false; this._cb?.(-1); return; }
    const u = new SpeechSynthesisUtterance(this._q[this._i]);
    const v = pickVoice(); if (v) { u.voice = v; u.lang = v.lang; }
    u.rate = 0.94; u.pitch = 0.98;
    const mine = this._token = {};
    u.onstart = () => this._cb?.(this._i, this._q.length);
    u.onend = u.onerror = () => { if (this._token !== mine || !this.speaking) return; this._i++; this._next(); };
    this._u = u; // keep a reference so Safari does not drop the callbacks
    synth.speak(u);
  },
  /** Call from a tap, so that speech started later (after the tour is written, or as you walk) is allowed. */
  prime() { if (!synth || this.speaking) return; try { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; synth.speak(u); } catch { /* ignore */ } },
  pause() { if (synth && this.speaking) { synth.pause(); this.paused = true; } },
  resume() { if (synth && this.paused) { synth.resume(); this.paused = false; } },
  stop() { this._token = null; this.speaking = false; this.paused = false; synth?.cancel(); },
};
