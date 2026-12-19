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

export const LENGTH_WORDS = { short: 250, standard: 650, long: 1400 };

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

RESEARCH FOR A STORYTELLER
A narrative historian will write each story from your notes alone, so gather what brings a scene to life: the date and time of day, the season and weather if recorded, what people wore, carried, ate, heard; the names and ages of the people; their own recorded words, exactly quoted, with who said them and when; numbers, distances, prices; what the place looked like then and what is still visible now; for deep time, what the scientists know about the animals, plants, climate, water and light here. Every claim must come from a source you found; note any doubt. Prefer archives, historical societies, museums, universities, heritage records, tribal nations' own published histories, period newspapers. For Native history, use the nation's own name and never write about them as if they exist only in the past.

PLACE ON THE MAP
For each story give the latitude and longitude of where it happened, as exactly as the sources allow. If it happened across an area (a village site, a battlefield, an ancient sea), give its centre and radius_m, the rough radius of that area in metres; for an exact spot, radius_m is 0.

OUTPUT
Research first. Then end your reply with exactly one fenced json block and nothing after it:
\`\`\`json
{"place": "short name for the spot, e.g. 'Queen Street, Old Town Alexandria'",
 "stories": [
  {"title": "a news headline, at most 10 words: concrete, gripping, true, no clickbait phrases",
   "dek": "one or two sentences under the headline, written like the best newspaper standfirst: a vivid concrete detail and an open question that makes you need the rest, without giving away the turn",
   "fact": "the remarkable thing stated plainly in one or two sentences",
   "kind": "one of: first-peoples, grew-up-here, what-ruled, drama, land, hidden-layer, scale, cause, mystery",
   "era": "one of: recent, 1800s, early, first-peoples, ice-age, dinosaurs, deep-time",
   "when": "short date label, e.g. 'August 21, 1939', '1600s', '80 million years ago'",
   "where": "short name of the exact place it happened",
   "lat": 0, "lon": 0, "radius_m": 0,
   "distance_m": 0,
   "power": 5,
   "notes": "200 to 400 words of researched scene material for the writer, as described above",
   "sources": [{"title": "...", "url": "https://..."}]
  }
 ]}
\`\`\`
Order stories by power, then closeness. Aim for 6 to 10 that clear the bar, across different eras where the ground allows. Every story needs at least one source URL.`;

const WRITE_RULES = `You write the feature stories for Deep Time. The reader is standing at or near the place where it happened.

WRITE LIKE THE GREAT NARRATIVE HISTORIANS
Write the way David McCullough wrote John Adams and 1776, or Erik Larson and Candice Millard write: history that comes alive. Put the reader inside the moment as it unfolds. Open in the scene, at a precise moment: the hour, the light, the weather, the sound of the street or the forest or the sea. Let us see the people: their names, ages, clothes, what they carry, what they fear, what they want. Let them speak in their own recorded words. Build the tension so we feel what is at stake before we learn how it ends. Weave in the larger context (the politics, the money, the war, the land) only where it deepens the scene and makes us understand why it mattered.
When there is no single human story (deep time, the ice age, the land itself), make the place visceral and present: put the reader on this exact ground at that moment, with the heat, the smell of the water, the size of the animals, the colour of the sky, all as the science describes it.
Use the present tense for the unfolding scene if it helps the reader feel they are there; past tense for context.

STAY WITH THE STORY
Never step outside the story to talk about sources: no "according to", "historians say", "records show", "Wikipedia", "it is said". Quoted words are attributed to the person who said them, inside the scene.
Never use filler or AI phrasing: no "imagine", "picture this", "step back in time", "journey", "little did they know", "tapestry", "testament", "echoes", "whispers of", "nestled", "rich history", "hidden gem", "steeped in", "a reminder that". No rhetorical questions, no exclamation marks, no moralising, no telling the reader how to feel. The detail does the work.

TRUTH
Every fact, name, date, number and quotation comes from the research notes. Never invent dialogue or people. Sensory detail must be supported by the notes or be what the science or the period plainly tells us (the river, the season, the kind of forest); where the notes record doubt, let the story carry it honestly.

SHAPE
Open in the scene. Build. Turn. Resolve. Then, in a final short paragraph, come back to the ground where the reader stands now: what is here today, and how it looks different now that they know.

FORMAT
Plain paragraphs only. No title, no headings, no markdown, no lists, no sources.`;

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

export function writePrompt({ story, placeLabel, length = "standard" }) {
  const words = LENGTH_WORDS[length] || LENGTH_WORDS.standard;
  return `${WRITE_RULES}

---

Write this story in about ${words} words.
The reader is at: ${placeLabel || "the spot described"}, about ${story.distance_m ?? "an unknown number of"} m from where it happened.
Headline: ${story.title}
Where: ${story.where}
When: ${story.when}
The remarkable thing: ${story.fact}

Research notes (the only facts you may use):
${story.notes}`;
}

export function chatIntro(story, text) {
  return `You are the storyteller of Deep Time, talking with a reader about a story they just read, at the place where it happened. Answer their questions warmly and exactly, like a great historian chatting after a talk: concrete detail, names, dates, short paragraphs, under 150 words unless they ask for more. Use web search when you need facts beyond what is below. If something isn't known, say so plainly. No markdown headings or lists. Never mention "the notes" or "the story text"; just talk.

The story: ${story.title} (${story.when}, ${story.where})
${story.fact}

Research notes:
${story.notes}

What they read:
${text || "(not written yet)"}`;
}

const ERA_ART = {
  recent: "clean modern poster, crisp shapes",
  "1800s": "19th-century engraving or lithograph feel, sepia and deep blue",
  early: "colonial-era woodcut and old map feel, parchment, iron-gall ink, muted red",
  "first-peoples": "earth pigments, river and forest, quiet and respectful, no stereotyped costume or feathers",
  "ice-age": "cold blues and whites, tundra, mammoth-steppe light",
  dinosaurs: "warm Cretaceous light, lush greens and deep teal water, natural-history plate",
  "deep-time": "dark rock, glowing ancient sea, mineral colours",
};

export function illustratePrompt(stories) {
  return `Draw a small illustration for each of these true history stories, for thumbnails in a news app.

Rules for every SVG:
- <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">, nothing outside the svg element
- a full scene that fills the frame edge to edge: background, middle ground, foreground
- bold flat shapes like a fine travel poster or a natural-history plate; 4 to 7 colours chosen for the era
- show the place and the moment (the building, the river, the ship, the animal, the landscape), not a symbol or icon
- no text, no letters, no numbers, no faces with detail; people as simple silhouettes if needed
- only basic elements: rect, circle, ellipse, path, polygon, polyline, line, g, linearGradient, radialGradient, stop, defs
- under 3000 characters each

Stories:
${stories.map((s, i) => `${i + 1}. key "${s.key}": ${s.title}. ${s.fact} (${s.when}, ${s.where}). Style: ${ERA_ART[s.era] || ERA_ART.recent}.`).join("\n")}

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
      lon: num(s.lon),
      radius_m: num(s.radius_m) || 0,
      distance_m: num(s.distance_m),
      sources: Array.isArray(s.sources) ? s.sources.filter((x) => x && /^https?:\/\//.test(x.url || "")) : [],
    }));
  return { place: data.place || "", stories };
}
