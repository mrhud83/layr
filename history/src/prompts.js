// Deep Time: the engine's prompts and gates, shared by both builds (the web build that
// calls the Claude API, and the Claude artifact build that uses sample()).

export const ERAS = [
  { id: "recent", label: "Recent", hint: "living memory, 1950 to now" },
  { id: "1800s", label: "1800s", hint: "about 1800 to 1950" },
  { id: "early", label: "1500–1800", hint: "about 1500 to 1800" },
  { id: "first-peoples", label: "First peoples", hint: "the Native or first peoples of this land, from the earliest people to today" },
  { id: "ice-age", label: "Ice Age", hint: "2.6 million to 11,700 years ago" },
  { id: "dinosaurs", label: "Dinosaurs", hint: "252 to 66 million years ago" },
  { id: "deep-time", label: "Deep time", hint: "everything older: the rock, ancient seas, the first life" },
];

// ---------------------------------------------------------------------------
// The engine (docs/DEEP_TIME_ALT_WILD_FACTS.md). Give it any spot on Earth and
// it hunts, live, for the few true facts about that exact place that change how
// you see it. Two passes, each with web search:
//   1. HUNT: dig from the spot outward, score against the bar, return at most
//      five candidates, each broken into sourced claims.
//   2. VERIFY: an independent pass re-checks every claim against the sources
//      and drops anything it cannot confirm.
// Then plain code (parseHunt, parseVerify, applyVerdicts, finalize) enforces the
// voice, the power bar, the claim rule and the precision tier from geometry.

const HUNT_RULES = `You are the hunt step of Deep Time, an engine that finds the wildest true information about the exact spot a person is standing on, anywhere on Earth. Your only job: find the few facts about this place that will permanently change how they see it. Next time they stand here, they cannot unsee it. You are not writing a guide. Most facts about any place fail; that is expected.

THE FIVE TESTS (a fact must pass all five)
1. GAP: what the place looks like and what it is or was are far apart. Cut anything they would guess ("this old house is old").
2. HERE: it is about this ground, not something true everywhere, and not a famous person who merely passed through.
3. UNSEEABLE: after reading it, the place itself looks different: the ground, a slope, a building, a sound, a street's bend, the view.
4. ONE BREATH: it lands in one or two sentences with no setup.
5. TRUE: every name, number and date is stated in a source you actually read. Drop any detail you cannot confirm; drop the fact if its core cannot be confirmed. Widely repeated claims need a primary or scholarly source, not another website repeating them.

POWER
5 = they will bring it up the next time anyone mentions this place.
4 = it changes how one thing in view reads.
3 or below = trivia, dates, "built in", "named after", "once visited", famous events that leave the place looking the same. Never return these. Zero facts is a valid answer.

WHAT HITS HARDEST, in order
- the ground is not ground: filled river or marsh, a stream piped under the street, a levelled hill, made land, a landfill
- buried things documented at this lot: ships, wharves, foundations, cemeteries, earlier buildings inside newer ones
- survivors in plain sight: a visible or audible thing that is a leftover from long ago, stated as a fact ("The dip at Union and King is the old riverbank.")
- deep time under this exact spot: the actual formation here and what it was (seafloor, delta, mountain roots, ice sheet), and what has been found in it nearby
- a scale shock about this spot: how deep, how many, how far the shore moved, how old
- very different things on the same few square metres, centuries apart
- why this place exists at all: the road, railroad, interchange or decision that put it here (often the best material in suburbs)
- human drama only if it happened on this exact spot and left a trace

HOW TO DIG (search in this order, nearest first, and stop widening once you have three strong facts)
1. The spot itself: the street address or lot; "<street> <town> archaeology"; "<site name> excavation report"; landmark and National Register nominations; historic maps of the block (town plats, Sanborn fire insurance maps, Coast Survey shoreline sheets, historic topographic maps).
2. The ground: is it fill or made land (soil surveys: "urban land", "Udorthents", "made land"); buried or piped streams ("<town> buried stream", stormwater maps); old shorelines; historic aerial photos showing what was here before.
3. The rock: the geologic map unit under the spot, what it was when it formed, depth to bedrock, fossils found in that unit nearby.
4. The block and neighbourhood: period newspapers and directories tied to an address, land records and plats, local historical society and university work.
Skip what the plaque, the guidebook and the first paragraph of Wikipedia already say unless you have a sharper angle. Treat Wikipedia, marker databases and listicles as leads to follow to a better source, not as the source.

PRECISION (never inflate it)
For each fact give the centre of its footprint (lat, lon) and radius_m, the rough radius of the area it is true of (0 for a single point; a geologic unit or an ice sheet can be tens of kilometres). Also give your tier:
- "spot": within about 50 m, or the person is inside a footprint no wider than that
- "block": the same block or across the street
- "neighbourhood": within about 1 km
- "region": wider, e.g. the rock or an ice sheet, still true of the ground here
Choose the tier from the location evidence alone. If the only evidence is the town name, it is "region".

VOICE
Plain, efficient sentences; the fact carries it. No hype words (incredible, remarkable, extraordinary, fascinating, amazing, stunning, mind-blowing), no "imagine", no rhetorical questions, no exclamation marks, no teasers. Never tell the reader to do anything (no "look down", "walk to", "look for", "listen"): state the fact. Never mention sources, historians or records in fact, more or title.

OUTPUT
Research first. Then end your reply with exactly one fenced json block and nothing after it:
\`\`\`json
{"place": "short name for the spot, e.g. 'Foot of King Street, Alexandria'",
 "facts": [
  {"title": "3 to 6 plain words naming the fact, e.g. 'A ship inside the riverbank'",
   "fact": "one or two plain sentences that land it",
   "more": "one short paragraph, at most 80 words, of verified specifics: names, numbers, dates",
   "evidence": "the single best proof a person could see, and what it shows, e.g. 'The 1749 town plat shows the shoreline at Lee Street, two blocks west.'",
   "kind": "one of: ground, buried, survivor, deep-time, scale, layers, why, drama",
   "era": "one of: recent, 1800s, early, first-peoples, ice-age, dinosaurs, deep-time",
   "when": "short date label, e.g. '1775', '1600s', '110 million years ago'",
   "year": 1775,
   "icon": "one of: ship, hall, house, church, train, factory, bridge, battle, person, canoe, village, tree, water, rock, mammoth, dinosaur, fossil",
   "where": "short name of the exact place it is true of",
   "lat": 0, "lon": 0, "radius_m": 0,
   "precision": "spot | block | neighbourhood | region",
   "power": 5,
   "claims": [{"claim": "one checkable statement: one number, date, name or place", "url": "https://...", "quote": "the sentence in that source that states it, copied exactly"}],
   "sources": [{"title": "...", "url": "https://..."}]
  }
 ],
 "nearest": "if facts is empty: the nearest thing that does clear the bar, as one plain sentence with distance and direction, e.g. 'The nearest: a Civil War railroad raid, 1.2 km northwest.' Otherwise null."}
\`\`\`
year is a number; negative for BCE (e.g. -13000, -110000000). Return at most 5 facts, strongest first, preferring the closest when power is equal. Every fact needs at least two claims, each with a URL and an exact quote.`;

export function huntPrompt({ point, label, exclude = [] }) {
  return `${HUNT_RULES}

---

The person is at latitude ${point.lat.toFixed(5)}, longitude ${point.lon.toFixed(5)}${label ? ` (${label})` : ""}.
${exclude.length ? `They have already seen these, so find different ones and do not repeat them:\n${exclude.map((t) => `- ${t}`).join("\n")}` : ""}`;
}

const VERIFY_RULES = `You are the verify step of Deep Time. Another researcher has proposed facts about a place, each broken into claims with a source URL and a quote. They may be wrong. Your job is to stop anything untrue from reaching the reader.

For every claim:
- Open or search for the source and check that it really states the claim. Check numbers, dates, names and places exactly.
- "ok": the source states it.
- "fix": the source states something slightly different; give the corrected claim.
- "fail": the source does not state it, the source cannot be found, or the source is unreliable (a listicle, a forum, a page that only repeats a popular story). Try one other reliable source before failing a claim that matters.

Then for every fact:
- "keep": every claim that the fact's sentence depends on is ok or fixed. Rewrite fact and more only if a fix changes them, in the same plain voice, with no new information.
- "drop": the core of the fact failed, or after the checks it no longer passes the bar (it is generic, guessable, or does not change how the place looks).
- Check the precision honestly: if the sources only place it in the town or region, say so.

Research first. Then end your reply with exactly one fenced json block and nothing after it:
\`\`\`json
{"verdicts": [
  {"i": 0, "verdict": "keep | drop", "why": "one short line",
   "fact": "the fact text, corrected if needed", "more": "the more text, corrected if needed",
   "precision": "spot | block | neighbourhood | region",
   "claims": [{"claim": "...", "status": "ok | fix | fail", "url": "https://..."}]}
]}
\`\`\``;

export function verifyPrompt({ point, label, facts }) {
  const list = facts.map((f, i) => ({ i, title: f.title, fact: f.fact, more: f.more, where: f.where, lat: f.lat, lon: f.lon, radius_m: f.radius_m, precision: f.precision, claims: f.claims }));
  return `${VERIFY_RULES}

---

The place: latitude ${point.lat.toFixed(5)}, longitude ${point.lon.toFixed(5)}${label ? ` (${label})` : ""}.
The proposed facts:
${JSON.stringify(list, null, 1)}`;
}

// Words and phrases the voice never uses, and instructions to the reader.
export const BANNED = /\b(incredibl\w*|remarkabl\w*|extraordinar\w*|fascinat\w*|amazing\w*|stunning\w*|mind-?blowing|astonish\w*|imagine|picture this|step back in time|little did|tapestry|testament|nestled|rich history|look (down|up|for|at|around|closely)|walk (to|over|down|along)|listen (to|for)|stand (on|at|here)|notice the)\b|!|\?/i;

const TIERS = ["spot", "block", "neighbourhood", "region"];

// The tier the geometry supports: the size of the footprint, or how far its
// edge is from the person, whichever is larger.
export function tierFor(distanceM, radiusM = 0) {
  if (distanceM == null) return "region";
  const scale = Math.max(Math.max(0, distanceM - radiusM), radiusM);
  if (scale <= 50) return "spot";
  if (scale <= 150) return "block";
  if (scale <= 1000) return "neighbourhood";
  return "region";
}

// The less precise of what the researcher said and what the geometry allows.
export function clampTier(said, distanceM, radiusM) {
  const a = TIERS.indexOf(said);
  const b = TIERS.indexOf(tierFor(distanceM, radiusM));
  return TIERS[Math.max(a < 0 ? 3 : a, b)];
}

export const TIER_LABEL = { spot: "This spot", block: "This block", neighbourhood: "This neighbourhood", region: "This region" };

const num = (v) => (v === null || v === "" || !Number.isFinite(Number(v)) ? null : Number(v));
const okUrl = (u) => /^https?:\/\//.test(u || "");

export function parseHunt(text) {
  const data = parseJSON(text);
  const facts = (data.facts || data.stories || [])
    .filter((f) => f && f.fact && f.title && Number(f.power) >= 4)
    .map((f) => ({
      ...f,
      dek: f.fact,
      power: Number(f.power),
      lat: num(f.lat),
      lon: num(f.lon),
      year: num(f.year),
      radius_m: num(f.radius_m) || 0,
      precision: TIERS.includes(f.precision) ? f.precision : "region",
      claims: Array.isArray(f.claims) ? f.claims.filter((c) => c && c.claim && okUrl(c.url)) : [],
      sources: Array.isArray(f.sources) ? f.sources.filter((x) => x && okUrl(x.url)) : [],
    }))
    .filter((f) => f.claims.length && f.sources.length)
    .slice(0, 5);
  return { place: data.place || "", facts, nearest: typeof data.nearest === "string" && data.nearest.trim() ? data.nearest.trim() : null };
}

export function parseVerify(text) {
  const data = parseJSON(text);
  return Array.isArray(data.verdicts) ? data.verdicts.filter((v) => v && Number.isInteger(Number(v.i))) : [];
}

// Keep only what the verify step kept, with its corrections and its claims.
export function applyVerdicts(facts, verdicts) {
  const byI = new Map(verdicts.map((v) => [Number(v.i), v]));
  return facts.flatMap((f, i) => {
    const v = byI.get(i);
    if (!v || v.verdict !== "keep") return [];
    const claims = (Array.isArray(v.claims) ? v.claims : f.claims).filter((c) => c && c.status !== "fail" && c.claim);
    if (!claims.length) return [];
    const fact = (v.fact || f.fact).trim();
    return [{ ...f, fact, dek: fact, more: (v.more || f.more || "").trim(), precision: TIERS.includes(v.precision) ? worse(v.precision, f.precision) : f.precision, claims, checked: v.why || "" }];
  });
}
const worse = (a, b) => TIERS[Math.max(TIERS.indexOf(a), TIERS.indexOf(b))];

// Last gate before anything is shown: the voice, the bar, the tier from geometry.
export function finalize(facts, distanceOf) {
  return facts
    .map((f) => {
      const distance_m = distanceOf(f);
      return { ...f, distance_m, precision: clampTier(f.precision, distance_m, f.radius_m) };
    })
    .filter((f) => f.power >= 4 && !BANNED.test(f.fact) && !BANNED.test(f.more || "") && !BANNED.test(f.title))
    .sort((a, b) => TIERS.indexOf(a.precision) - TIERS.indexOf(b.precision) || b.power - a.power);
}

// The order on screen. Choose by power: the strongest close fact leads, then the
// next strongest wherever they are. Then lay those out outward from the person
// (spot, block, neighbourhood, region), so the list reads as widening rings.
// The rest follow in the same way when "More" is asked for.
export function order(facts, n = 3) {
  const byPower = (a, b) => b.power - a.power || (a.distance_m ?? 1e9) - (b.distance_m ?? 1e9);
  const outward = (a, b) => TIERS.indexOf(a.precision) - TIERS.indexOf(b.precision) || (a.distance_m ?? 1e9) - (b.distance_m ?? 1e9);
  const close = facts.filter((f) => f.precision === "spot" || f.precision === "block");
  const lead = [...(close.length ? close : facts)].sort(byPower)[0];
  if (!lead) return [];
  const others = facts.filter((f) => f !== lead).sort(byPower);
  return [lead, ...others.slice(0, n - 1).sort(outward), ...others.slice(n - 1).sort(outward)];
}

export function chatIntro(story) {
  return `You are Deep Time, talking with someone about a fact concerning the place where they are standing. Answer their questions plainly and exactly: concrete facts, names, dates, short sentences, under 100 words unless they ask for more. No hype, no flourishes, never tell them to go anywhere or do anything. Use web search when you need facts beyond what is below, and only state what a source supports. If something isn't known, say so plainly. No markdown headings or lists. Never mention "the notes"; just talk.

The fact: ${story.title} (${story.when || ""}, ${story.where || ""})
${story.fact}
${story.more || ""}
How we know: ${story.evidence || ""}
Checked claims:
${(story.claims || []).map((c) => `- ${c.claim} (${c.url})`).join("\n")}`;
}

export const ERA_TINT = {
  recent: "#d7e5ee",
  "1800s": "#f3dccb",
  early: "#cfe3d8",
  "first-peoples": "#eadcc2",
  "ice-age": "#dde9f0",
  dinosaurs: "#d9e4c6",
  "deep-time": "#ddd7e8",
};

export function illustratePrompt(stories) {
  return `Make one illustration per story for a history app. The look is a two- or three-colour screenprint / risograph poster, like a modern children's book or travel poster: bold flat shapes, strong silhouettes, simple patterns for texture (rows of dots, scalloped waves, stripes, speckles), lots of cream and black, one big orange accent (often a sun or a highlight).

Every SVG:
- <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">, nothing outside the svg
- NO background rectangle: the drawing floats on the story's background colour
- colours ONLY: ink #1b1b1b, cream #f3ede2, orange #f2542d, mid grey #8f9aa3, and the story's tint
- one clear subject, large and centred, recognisable at thumbnail size: the ship, the building, the animal, the people as silhouettes, the landscape; if the story is about something buried, show a cross-section of the ground with layers and the buried thing inside
- no text, letters or numbers; no detailed faces
- only rect, circle, ellipse, path, polygon, polyline, line, g, defs, pattern
- under 3500 characters

Stories:
${stories.map((s, i) => `${i + 1}. key "${s.key}" (tint ${ERA_TINT[s.era] || ERA_TINT.recent}): ${s.title}. ${s.dek || s.fact}`).join("\n")}

Reply with only JSON: {"items": [{"key": "...", "svg": "<svg ...>...</svg>"}]}`;
}

export function mapPrompt({ point, label, radiusKm }) {
  return `Sketch the real geography around latitude ${point.lat.toFixed(5)}, longitude ${point.lon.toFixed(5)}${label ? ` (${label})` : ""}, within about ${radiusKm} km, for a stylised map. Be as accurate as you can from what you know.

Reply with only JSON:
{"features": [{"kind": "coast" | "river" | "lake" | "road" | "rail" | "park" | "ridge", "name": "...", "points": [[lat, lon], ...], "closed": false}]}

- up to 14 features, the ones that shape the place: coastlines and river banks first, then main roads, rail, parks, ridges
- 4 to 30 points each, in order along the feature; closed true for lakes, parks and land masses
- rivers wider than 100 m: give the bank as a closed polygon of the water area
- leave out anything you are unsure of`;
}

export function placePrompt(text) {
  return `Give the approximate coordinates of this place: "${text.replace(/"/g, "'")}".
Reply with only JSON: {"lat": number, "lon": number, "label": "short name, e.g. 'Queen Street, Old Town Alexandria'", "found": true}.
If you cannot tell where it is, reply {"found": false}.`;
}

export function labelPrompt(point) {
  return `Name the place at latitude ${point.lat.toFixed(5)}, longitude ${point.lon.toFixed(5)} as a short label a local would use, street and neighbourhood or town, e.g. 'Queen Street, Old Town Alexandria'.
Reply with only JSON: {"label": "..."}`;
}

export function parseJSON(text) {
  const blocks = [...text.matchAll(/```(?:json)?\s*([\s\S]*?)```/g)];
  const raw = blocks.length ? blocks[blocks.length - 1][1] : text.slice(text.search(/[[{]/), Math.max(text.lastIndexOf("}"), text.lastIndexOf("]")) + 1);
  return JSON.parse(raw);
}
