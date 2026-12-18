// Writing and voice. With a Claude API key (kept on this phone only) the stories are written live
// from the located records. Without one, the app shows the records as they are.
import Anthropic from "../vendor/anthropic-sdk.js";
import { NOW, fmtWhen, fmtTime } from "./time.js";
import { fmtDist, compass, RADIUS_M, distance } from "./sources.js";
import { apiKey } from "./auth.js";

const MODEL = "claude-opus-5-5";
export const hasKey = () => !!apiKey();

const VOICE = `You write for Layr, a phone app that shows people the history of the exact ground they are standing on, from today back to bedrock.

Voice: the plain narration of a Ken Burns film or a David Attenborough documentary. Say what happened, where, when and to whom, with names, dates, numbers, distances and, when a source supplies one, a short verbatim quotation. The interest comes from the precision of a fact and how near it is to the reader. It never comes from adjectives. Do not use "imagine", superlatives, rhetorical questions or teasers, and do not tell the reader how to feel or why something matters. Place things relative to the reader when you can ("400 feet north of you", "under this street"). Write in full sentences a narrator could read aloud. Use plain punctuation: no em dashes, no bullet points, no headings, no markdown.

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

const RESEARCH_SCHEMA = obj({
  place_title: S,
  place_line: S,
  here: S,
  overview_script: S,
  report: { type: "array", items: obj({ heading: S, body: S }) },
  eras: { type: "array", items: obj({ from_year: I, to_year: I, title: S, line: S }) },
  finds: { type: "array", items: obj({ ref: I, start_year: I, end_year: I, kind: KINDS, hook: S }) },
  extra_finds: { type: "array", items: obj({ title: S, lat: N, lon: N, start_year: I, end_year: I, kind: KINDS, hook: S, basis: S }) },
});

const where = f => f.dist < 25 ? "at your position" : `${fmtDist(f.dist)} ${compass(f.bearing)}`;

/** One pass over everything found: the overview, the report, local era names, and a dated, curated list of finds. */
export async function research({ loc, place, finds, context, bedrock }, onText) {
  const cands = finds.filter(f => f.kind !== "rock" && f.kind !== "fossil").slice(0, 48);
  const fossils = finds.filter(f => f.kind === "fossil");
  const lines = cands.map((f, i) =>
    `[${i}] ${f.title} | ${where(f)} | ${f.born != null ? (f.dateGuess ? "year mentioned: " : "dated: ") + fmtWhen(f.born) : "undated"}${f.gone != null ? " to " + fmtWhen(f.gone) : ""}${f.heritage ? " | listed: " + f.heritage : ""} | ${f.hook || ""}\n    ${(f.extract || "").replace(/\s+/g, " ").slice(0, 620)}`).join("\n");
  const user = `The reader is standing at ${loc.lat.toFixed(5)}, ${loc.lon.toFixed(5)}${place ? `: ${[place.local, place.neighbourhood, place.town, place.county, place.state, place.country].filter(Boolean).join(", ")}` : ""}. The current year is ${NOW}. Everything below was found within five miles (${(RADIUS_M / 1000).toFixed(1)} km) of them. Nearer records matter more.

LOCATED RECORDS (Wikipedia and Wikidata; distance and compass direction are from the reader)
${lines || "(none)"}

NEARBY PLACES (context, not pinned)
${context.map(c => `- ${c.title}: ${c.desc || ""}${c.year ? ` (${c.year})` : ""}, ${fmtDist(c.dist)}`).join("\n") || "(none)"}

BEDROCK MAPPED AT THIS POINT (Macrostrat)
${bedrock ? `${bedrock.name}; ${bedrock.interval}; ${bedrock.baseMa} to ${bedrock.topMa} million years old; ${bedrock.lith}. ${bedrock.descrip} ${bedrock.comments}`.trim() : "(no record)"}

FOSSIL COLLECTIONS IN THE RADIUS (Paleobiology Database)
${fossils.map(f => `- ${where(f)}: ${f.hook}. ${f.extract}`).join("\n") || "(none recorded)"}

Write the following.

place_title: the name a local would give this exact spot (street, green, neighbourhood or town). Two to four words.
place_line: one sentence of at most 16 words that says what this ground is, as a fact.

here: 110 to 150 words about the exact spot and the few hundred yards around it, nearest things first. This is the first thing the reader sees.

overview_script: a narration of 150 to 170 words, read aloud in about one minute. Start with the ground at the reader's position today and step back in time: the last century, the centuries before it, the people who lived here before written records and what is known of them, the last ice age or the equivalent for this region, and finally the bedrock under their feet and what the world was when it formed. Choose the six or seven most concrete facts. End on the oldest fact, stated plainly.

report: four to six sections that together survey the five-mile radius, ordered from the nearest and most recent to the oldest. Each has a short heading (a period or a subject, no colon) and a body of 60 to 110 words.

eras: eight to eleven consecutive spans that cover this place from ${NOW} back to the age of the bedrock. from_year is the older end, to_year the newer end, as calendar years (negative for BCE; for deep time use minus the number of years ago, for example -12000 or -200000000). title: at most five words naming what this place was in that span (for example "Lenape homeland", "Under the Laurentide ice", "Canal and railroad town"). line: one factual sentence of at most 22 words.

finds: choose up to 30 of the located records that a curious person would walk to. Prefer the nearest, the oldest and the most specific; leave out the ordinary. ref is the number in square brackets. start_year is when it came into being or happened; end_year is when it ceased, was demolished or ended, or 0 if it is still there. For a battle or other event give the same year for both. Use the record's own date when it has one; otherwise take it from the text; if you cannot tell, use 0 for start_year. hook: one sentence of at most 24 words with the single most concrete fact about it.

extra_finds: up to eight places within five miles that are missing from the records above and that you can locate to within about 200 yards with confidence: a named river crossing, a documented village or portage of the people who lived here, a glacial feature, a shoreline, a quarry, a vanished building whose site is known. Give coordinates, years as above, a hook, and in basis a few words on how the location is known. If you are not confident of the location, leave it out. An empty list is fine.`;
  return run({ system: VOICE, user, schema: RESEARCH_SCHEMA, onText });
}

/** Fold the research back into the find list. */
export function applyResearch(res, state) {
  const cands = state.finds.filter(f => f.kind !== "rock" && f.kind !== "fossil").slice(0, 48);
  const keep = new Map();
  const ya = y => y === 0 ? null : Math.max(0, NOW - y);
  for (const r of res.finds || []) {
    const f = cands[r.ref];
    if (!f) continue;
    const born = ya(r.start_year);
    if (born != null) { f.born = born; f.dateGuess = false; }
    f.gone = r.end_year !== 0 && r.end_year < NOW - 1 ? ya(r.end_year) : null;
    if (f.gone != null && f.born != null && f.gone > f.born) f.gone = f.born;
    f.kind = r.kind; f.hook = r.hook; f.curated = true; f.win = null;
    keep.set(f.id, f);
  }
  const others = state.finds.filter(f => f.kind === "rock" || f.kind === "fossil");
  const extras = [];
  (res.extra_finds || []).forEach((x, i) => {
    if (!isFinite(x.lat) || !isFinite(x.lon)) return;
    const d = distance(state.loc, x);
    if (d > RADIUS_M) return;
    extras.push({
      id: "x" + i, title: x.title, lat: x.lat, lon: x.lon, dist: d, kind: x.kind, born: ya(x.start_year), gone: x.end_year !== 0 && x.end_year < NOW - 1 ? ya(x.end_year) : null,
      hook: x.hook, extract: "", basis: x.basis, approx: true, source: "Claude, from general knowledge", curated: true,
    });
  });
  // Keep Claude's picks first; if it kept very few, top up with the best remaining records.
  const rest = cands.filter(f => !keep.has(f.id)).slice(0, Math.max(0, 12 - keep.size));
  return [...keep.values(), ...rest, ...extras, ...others];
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

// ---------- without a key: plain statements built from the records ----------
export function plainResearch({ place, finds, bedrock, counts }) {
  const dated = finds.filter(f => f.born != null && f.kind !== "rock" && f.kind !== "fossil");
  const near = [...finds].filter(f => f.kind !== "rock").sort((a, b) => a.dist - b.dist);
  const oldest = [...dated].sort((a, b) => b.born - a.born)[0];
  const n = near[0], fossils = finds.filter(f => f.kind === "fossil");
  const title = place?.local || place?.town || "Where you stand";
  const s = [];
  if (place?.town) s.push(`You are ${place.local ? `on ${place.local} in` : "in"} ${place.town}${place.state ? ", " + place.state : ""}.`);
  s.push(`${counts.records} located records lie within five miles of this spot.`);
  if (n) s.push(`The nearest is ${n.title}, ${fmtDist(n.dist)} to the ${compass(n.bearing)}${n.born != null ? `, dated ${fmtWhen(n.born)}` : ""}.`);
  if (oldest && oldest !== n) s.push(`The oldest dated record is ${oldest.title}, from ${fmtWhen(oldest.born)}, ${fmtDist(oldest.dist)} to the ${compass(oldest.bearing)}.`);
  if (fossils.length) s.push(`${fossils.length} fossil ${fossils.length === 1 ? "collection is" : "collections are"} recorded in the radius.`);
  if (bedrock) s.push(`The bedrock mapped under you is ${bedrock.name}${bedrock.lith ? ", " + bedrock.lith.split(/[;,]/)[0].trim().toLowerCase() : ""}, laid down ${fmtTime(bedrock.baseMa * 1e6)}.`);
  const text = s.join(" ");
  return {
    place_title: title, place_line: place?.town ? `${place.town}${place.state ? ", " + place.state : ""}` : "",
    here: text, overview_script: text, report: [], eras: [], plain: true,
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
