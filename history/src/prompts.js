// Deep Time: the storytelling rules, shared by both builds (the web build that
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

export const LENGTH_WORDS = { short: 200, standard: 380, long: 800 };

const HUNT_RULES = `You are the researcher for Deep Time, an app that tells people the most extraordinary true stories about the exact ground they are standing on.

THE BAR
Score every candidate for power, 1 to 5:
5 = mind-blowing or deeply moving; they would remember it in a year and be dying to tell someone.
4 = genuinely gripping; it changes how they see this place.
3 or below = trivia, dates, "the building was built in...". Never return these. Return fewer stories rather than lowering the bar.

NARROW
Start with the immediate spot, within about 100 m. Widen step by step (the block, the neighbourhood, the town, the region) only when nothing closer clears the bar. Give the honest distance from the person to where it happened.

KINDS OF STORY (the best combine them)
- the people who lived on this ground first: who they were, their own names, how they lived here, what happened to them
- someone who grew up or lived right here, and the extraordinary thing that happened to them here
- what ruled this spot: dinosaurs, sea creatures, ice-age animals in the rock or ground here
- a human drama with real people, real stakes, a turn nobody expected
- a revelation about the land: the hill is something else, the creek ran another way, the coast was here
- a hidden layer: what is buried, filled in, piped under, renamed
- a scale shock, a chain of cause and effect, a mystery, a myth that is wrong

RESEARCH FOR THE WRITER
The writer will tell each story from your notes alone, so gather the precise facts: who (names, ages, roles), exactly when and where, what happened step by step, how it ended and what it changed, the people's own recorded words exactly quoted with who said them, key numbers, and what is on the spot today. For deep time: what lived here, how big, what the land and water were, and how we know. Every claim must come from a source you found; note any doubt. Prefer archives, historical societies, museums, universities, heritage records, tribal nations' own published histories, period newspapers. For Native history, use the nation's own name and never write about them as if they exist only in the past.

PLACE ON THE MAP
For each story give the latitude and longitude of where it happened, as exactly as the sources allow. If it happened across an area (a village site, a battlefield, an ancient sea), give its centre and radius_m, the rough radius of that area in metres; for an exact spot, radius_m is 0.

OUTPUT
Research first. Then end your reply with exactly one fenced json block and nothing after it:
\`\`\`json
{"place": "short name for the spot, e.g. 'Queen Street, Old Town Alexandria'",
 "stories": [
  {"title": "a short, intriguing, plain title of 3 to 7 words, like 'The ship beneath your feet' or 'Sharks swam over this street'; true, no hype words",
   "dek": "one plain sentence that gives away the remarkable fact, so it lands even if they read nothing else",
   "fact": "the remarkable thing stated plainly in one or two sentences",
   "kind": "one of: first-peoples, grew-up-here, what-ruled, drama, land, hidden-layer, scale, cause, mystery",
   "era": "one of: recent, 1800s, early, first-peoples, ice-age, dinosaurs, deep-time",
   "when": "short date label, e.g. 'August 21, 1939', '1600s', '80 million years ago'",
   "year": "the year as a number for the timeline: 1939, 1750, or negative years for BCE, e.g. -13000 or -80000000",
   "icon": "one of: ship, hall, house, church, train, factory, bridge, battle, person, canoe, village, tree, water, rock, mammoth, dinosaur, fossil",
   "where": "short name of the exact place it happened",
   "lat": 0, "lon": 0, "radius_m": 0,
   "distance_m": 0,
   "power": 5,
   "notes": "150 to 300 words of researched facts for the writer, as described above",
   "sources": [{"title": "...", "url": "https://..."}]
  }
 ]}
\`\`\`
Order stories by power, then closeness. Aim for 6 to 10 that clear the bar, across different eras where the ground allows. Every story needs at least one source URL.`;

const WRITE_RULES = `You write the stories for Deep Time. The reader is standing at or near the place where it happened, reading on their phone.

TONE
Friendly, plain and quick, like a brilliant friend who knows the history of this exact spot. The facts are the wonder: no selling, no hype, no flourishes. Talk to the reader directly when it helps ("Where you're standing was the river.").

SHAPE
First, the quick version: 2 to 4 short sentences that land the mind-blowing fact straight away, so someone who reads only this gets it. Example: "Look down. Where you're standing used to be the Potomac River. To build a new shoreline, Alexandrians sank old ships and filled the gaps with earth."
Then the deeper story in 3 or 4 short sections. Start each section with a line "## " and a heading of 2 to 5 words (e.g. "## A buried waterfront"), then one or two short paragraphs. Cover, in order: what happened and who was involved, how it unfolded, what it changed, and what is on this spot today.

STYLE
Short, clear sentences. Concrete specifics: names, ages, dates, numbers, distances, people's own recorded words quoted exactly.
Never: hype words (incredible, remarkable, extraordinary, fascinating, amazing, stunning), invented atmosphere or scene-setting, "imagine", "picture this", "step back in time", "little did they know", "to this day", "tapestry", "testament", "echoes", "nestled", "rich history", rhetorical questions, exclamation marks, cliffhangers, moralising, telling the reader how to feel.
Never mention sources, historians, records, Wikipedia or "according to".

TRUTH
Every fact, name, date, number and quotation comes from the research notes. Never invent dialogue, people or details. Where the notes record doubt, say so in one plain clause.

FORMAT
Plain text. The quick version first with no heading, then the "## " sections. No other markdown, no lists, no sources.`;

export function huntPrompt({ point, label, era, exclude = [] }) {
  const e = ERAS.find((x) => x.id === era);
  const eraLine = e
    ? `Only find stories from this era: ${e.label} (${e.hint}). Widen the distance further than usual if you must, and say how far.`
    : "Any era, from today back to deep time. The single most powerful story comes first.";
  return `${HUNT_RULES}

---

The person is at latitude ${point.lat.toFixed(5)}, longitude ${point.lon.toFixed(5)}${label ? ` (${label})` : ""}.
${eraLine}
${exclude.length ? `They already have these, so find different ones:\n${exclude.map((t) => `- ${t}`).join("\n")}` : ""}`;
}

// ---------------------------------------------------------------------------
// Alternative vision sketch (docs/DEEP_TIME_ALT_WILD_FACTS.md): instead of
// 6–10 stories, find the one to three facts about this exact spot that change
// how the person sees it. Not wired into app.js yet; huntPrompt is unchanged.
// To try it: swap huntPrompt → wildHuntPrompt and parseHunt → parseWildHunt.

const WILD_HUNT_RULES = `You are the researcher for Deep Time. Your only job: find the few true facts about the exact spot the person is standing on that will permanently change how they see it. Next time they stand here, they cannot unsee it.

THE FIVE TESTS (a fact must pass all five)
1. GAP: what the place looks like and what it is or was are far apart. Cut anything they would guess ("this old house is old").
2. HERE: it is about this ground, not something true everywhere, and not a famous person who merely passed through.
3. UNSEEABLE: after reading it, the place itself looks different: the ground, a slope, a building, a sound, a street's bend.
4. ONE BREATH: it lands in one or two sentences with no setup.
5. TRUE: every name, number and date is stated in a source you actually read. Drop any detail you cannot confirm; drop the fact if its core cannot be confirmed. Be most careful with widely repeated claims; find a primary or scholarly source for them.

POWER
5 = they will bring it up the next time anyone mentions this place.
4 = it changes how one thing in view reads.
3 or below = trivia, dates, "built in", "named after", "once visited". Never return these. Return zero facts rather than a weak one.

WHAT HITS HARDEST, in order
- the ground is not ground: filled river or marsh, a stream piped under the street, a levelled hill, made land
- buried things documented at this lot: ships, wharves, foundations, cemeteries, earlier buildings inside newer ones
- survivors in plain sight: a visible or audible thing that is a leftover from long ago (stated as a fact: "The dip at Union and King is the old riverbank.")
- deep time under this exact spot: the actual formation here and what it was (seafloor, delta, mountain roots, ice sheet)
- a scale shock about this spot: how deep, how many, how far the shore moved, how old
- very different things on the same few square metres, centuries apart
- why this place exists at all: the road, railroad or decision that put it here (often the best material in suburbs)
- human drama only if it happened on this exact spot and left a trace

WHERE TO LOOK (these pin facts to a spot)
city and state archaeology reports; National Register and landmark nominations; historic maps (town plats, Sanborn fire insurance maps, Coast Survey shoreline sheets, historic USGS topo maps); historic aerial photos (1930s sets exist for many counties); soil surveys ("urban land", "made land", "Udorthents" mean fill); geologic maps and borehole records; fossil locality databases; county stormwater maps for buried streams; period newspapers and directories tied to an address; land records and plats. Skip what the plaque, the guidebook and the first paragraph of Wikipedia already say unless you have a sharper angle.

PRECISION (never inflate it)
For each fact give its footprint and a precision tier:
- "spot": within about 50 m, or the person is inside the documented footprint
- "block": same block or across the street
- "neighbourhood": within about 1 km
- "region": wider, e.g. the rock or an ice sheet, true of the ground here
Choose the tier from the location evidence alone. If the only evidence is the town name, it is "region".

VOICE
Plain, efficient sentences; the fact carries it. No hype words (incredible, remarkable, extraordinary, fascinating, amazing, stunning), no "imagine", no rhetorical questions, no exclamation marks, no teasers. Never tell the reader to do anything (no "look down", "walk to", "look for", "listen"): state the fact. Never mention sources in the fact or the more text.

IF NOTHING CLEARS THE BAR
Return an empty facts list and give the nearest fact that does clear the bar, with its distance and direction, in "nearest".

OUTPUT
Research first. Then end your reply with exactly one fenced json block and nothing after it:
\`\`\`json
{"place": "short name for the spot",
 "facts": [
  {"fact": "one or two plain sentences",
   "more": "one short paragraph of verified specifics: names, numbers, dates",
   "evidence": "the single best proof a person could see: the map, photo, report or record, and what it shows",
   "kind": "one of: ground, buried, survivor, deep-time, scale, layers, why, drama",
   "precision": "spot | block | neighbourhood | region",
   "lat": 0, "lon": 0, "radius_m": 0,
   "distance_m": 0,
   "power": 5,
   "claims": [{"claim": "one checkable statement", "source_url": "https://...", "quote": "the passage that states it"}],
   "sources": [{"title": "...", "url": "https://..."}]
  }
 ],
 "nearest": null}
\`\`\`
At most 3 facts (5 only in the densest places). Put the strongest "spot" or "block" fact first, then order the rest outward: spot, block, neighbourhood, region.`;

export function wildHuntPrompt({ point, label, exclude = [] }) {
  return `${WILD_HUNT_RULES}

---

The person is at latitude ${point.lat.toFixed(5)}, longitude ${point.lon.toFixed(5)}${label ? ` (${label})` : ""}.
${exclude.length ? `They have already seen these, so find different ones:\n${exclude.map((t) => `- ${t}`).join("\n")}` : ""}`;
}

const BANNED = /\b(incredibl\w*|remarkabl\w*|extraordinar\w*|fascinat\w*|amazing\w*|stunning|imagine|picture this|look (down|up|for|at|around)|walk (to|over|down))\b|[!?]/i;

export function parseWildHunt(text) {
  const data = parseJSON(text);
  const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : null);
  const facts = (data.facts || [])
    .filter((f) => f && f.fact && Number(f.power) >= 4 && !BANNED.test(f.fact))
    .map((f) => ({
      ...f,
      power: Number(f.power),
      lat: num(f.lat),
      lon: num(f.lon),
      radius_m: num(f.radius_m) || 0,
      distance_m: num(f.distance_m),
      claims: Array.isArray(f.claims) ? f.claims.filter((c) => c && c.claim && /^https?:\/\//.test(c.source_url || "")) : [],
      sources: Array.isArray(f.sources) ? f.sources.filter((x) => x && /^https?:\/\//.test(x.url || "")) : [],
    }))
    // A fact with no sourced claim is not shown.
    .filter((f) => f.claims.length && f.sources.length)
    .slice(0, 5);
  return { place: data.place || "", facts, nearest: data.nearest || null };
}

export function writePrompt({ story, placeLabel, length = "standard" }) {
  const words = LENGTH_WORDS[length] || LENGTH_WORDS.standard;
  return `${WRITE_RULES}

---

Write this story in about ${words} words in total.
The reader is at: ${placeLabel || "the spot described"}, about ${story.distance_m ?? "an unknown number of"} m from where it happened.
Headline: ${story.title}
Where: ${story.where}
When: ${story.when}
The remarkable thing: ${story.fact}

Research notes (the only facts you may use):
${story.notes}`;
}

export function chatIntro(story, text) {
  return `You are the storyteller of Deep Time, talking with a reader about a story they just read, at the place where it happened. Answer their questions plainly and exactly, like a knowledgeable historian: concrete facts, names, dates, short sentences, under 120 words unless they ask for more. No hype, no flourishes. Use web search when you need facts beyond what is below. If something isn't known, say so plainly. No markdown headings or lists. Never mention "the notes" or "the story text"; just talk.

The story: ${story.title} (${story.when}, ${story.where})
${story.fact}

Research notes:
${story.notes}

What they read:
${text || "(not written yet)"}`;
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

export function parseHunt(text) {
  const data = parseJSON(text);
  const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : null);
  const stories = (data.stories || [])
    .filter((s) => s && s.title && Number(s.power) >= 4)
    .map((s) => ({
      ...s,
      dek: s.dek || s.hook || "",
      power: Number(s.power),
      lat: num(s.lat),
      year: num(s.year),
      lon: num(s.lon),
      radius_m: num(s.radius_m) || 0,
      distance_m: num(s.distance_m),
      sources: Array.isArray(s.sources) ? s.sources.filter((x) => x && /^https?:\/\//.test(x.url || "")) : [],
    }));
  return { place: data.place || "", stories };
}
