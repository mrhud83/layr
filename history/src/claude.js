import Anthropic from "@anthropic-ai/sdk";

// Sonnet 5.5 does both jobs in this prototype: it hunts (with web search) and
// it writes. Mike asked for a cheaper model than Opus.
const MODEL = "claude-sonnet-5-5";
// If a request is declined by a safety classifier, the API re-runs it on a
// suitable fallback model automatically.
const FALLBACK = { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" };

export const ERAS = [
  { id: "recent", label: "Recent", hint: "living memory, 1950 to now" },
  { id: "1800s", label: "1800s", hint: "about 1800 to 1950" },
  { id: "early", label: "1500–1800", hint: "about 1500 to 1800" },
  { id: "first-peoples", label: "First peoples", hint: "the Native or first peoples of this land, from the earliest people to today" },
  { id: "ice-age", label: "Ice Age", hint: "2.6 million to 11,700 years ago" },
  { id: "dinosaurs", label: "Dinosaurs", hint: "252 to 66 million years ago" },
  { id: "deep-time", label: "Deep time", hint: "everything older: the rock, ancient seas, the first life" },
];

// The real API key never reaches the phone. Calls go to this site's own /api,
// where the server checks the sign-in cookie, adds the key and forwards them.
// "via-server" is a placeholder the server throws away.
function client() {
  return new Anthropic({
    apiKey: "via-server",
    baseURL: new URL("api", location.href).href.replace(/\/$/, ""),
    dangerouslyAllowBrowser: true,
    maxRetries: 2,
  });
}

const HUNT_SYSTEM = `You are the researcher for Layr, an app that tells people the most incredible true story about the exact spot where they are standing.

THE BAR
Score every candidate for power, 1 to 5:
5 = mind-blowing or deeply moving; they would remember it in a year and be dying to tell someone.
4 = genuinely fascinating; it changes how they see this place.
3 or below = merely interesting, trivia, dates, "the building was built in...". These do not belong. Never return them.
Return fewer stories rather than lowering the bar.

NARROW
Start with the immediate spot: within about 100 m. Widen step by step (the block, the neighbourhood, the town) only when nothing closer clears the bar. Always give the honest distance from the person to where it happened.

KINDS OF STORY (any of these; the best combine them)
- the people who lived on this ground first: who they were, their own name for themselves and the place, how they lived here, what happened to them
- someone who grew up or lived right here, and the incredible thing that happened to them here
- what ruled this spot: dinosaurs, sea creatures, ice-age animals in the rock or ground here (say honestly how close the actual fossils were found)
- a human drama: real people, something at stake, a turn nobody expected
- a revelation about the land: the hill is something else, the creek ran another way, the coast was here
- a hidden layer: what is buried, filled in, piped under, or renamed
- a scale shock, a strange chain of cause and effect, a mystery, a myth that is wrong

TRUTH
Use web search to research. Every claim must come from a source you found. If sources disagree or are thin, say so in the notes. Prefer primary and authoritative sources (archives, historical societies, museums, universities, government heritage records, tribal nations' own sites, newspapers). Do not use legends as fact. For Native history, use the nation's own name and its own published history where it exists, and never write about them as if they exist only in the past.

OUTPUT
Research first. Then end your reply with exactly one fenced json block and nothing after it:
\`\`\`json
{"place": "short name for the spot, e.g. 'Queen Street, Old Town Alexandria'",
 "stories": [
  {"title": "at most 8 words, no clickbait",
   "hook": "one plain sentence that makes you want the rest without giving away the turn",
   "fact": "the remarkable thing stated plainly in one or two sentences, as a standalone wild fact",
   "kind": "one of: first-peoples, grew-up-here, what-ruled, drama, land, hidden-layer, scale, cause, mystery",
   "era": "one of: recent, 1800s, early, first-peoples, ice-age, dinosaurs, deep-time",
   "when": "short date label, e.g. '1939', '1600s', '80 million years ago'",
   "where": "short name of the exact place it happened",
   "distance_m": 0,
   "power": 5,
   "notes": "120 to 250 words of researched detail for the writer: names, dates, numbers, quotes with who said them, what is still visible today, and any doubts",
   "sources": [{"title": "...", "url": "https://..."}]
  }
 ]}
\`\`\`
Order stories by power, then closeness. Aim for 6 to 10 that clear the bar. Every story needs at least one source URL.`;

const WRITE_SYSTEM = `You write the stories for Layr, told aloud to someone standing at the place where it happened.

VOICE
Like a Ken Burns documentary or a great nature documentary: plain, exact, unhurried. The power comes from what happened, never from adjectives. Use names, dates, numbers, measurements and real quotes (marked as quotes, with who said them).
Never: "imagine", "picture this", "step back in time", "journey", "little did they know", "what if I told you", rhetorical questions, exclamation marks, jokes. Never tell the listener how to feel: no "amazing", "incredible", "fascinating", "remarkable", "breathtaking", "tapestry", "testament", "echoes", "whispers", "nestled", "rich history", "hidden gem", "steeped in". No moralising: for hard history, state what happened, to whom, and let it stand.

SHAPE
Choose the shape that suits the story:
- a human drama: open in the moment, then who and what they wanted, the stakes, the turn, the outcome, and why it matters here.
- a revelation or hidden layer: start from something the listener can see or stand on, then the evidence piece by piece, then what it really is.
- a scale shock or deep time: make the scale concrete against things in front of them, then how we know.
Point at the place plainly when it helps ("the corner you're standing on", "under this street"). State distances honestly.
End on what this changes about how they see this place, said plainly in one or two sentences.

TRUTH
Use only the facts in the research notes. Do not add names, dates, numbers or events that are not in them. Where the notes record doubt, say so in the story.

FORMAT
Plain paragraphs only. No title, no headings, no markdown, no lists, no source list.`;

const LENGTH_WORDS = { short: 150, standard: 450, long: 1100 };

async function streamWithPauses(c, params, onEvent) {
  const messages = [...params.messages];
  let final;
  for (let i = 0; i < 5; i++) {
    const stream = c.beta.messages.stream({ ...params, messages, ...FALLBACK });
    stream.on("contentBlock", (block) => onEvent?.({ type: "block", block }));
    stream.on("text", (delta) => onEvent?.({ type: "text", delta }));
    final = await stream.finalMessage();
    if (final.stop_reason !== "pause_turn") break;
    messages.push({ role: "assistant", content: final.content });
  }
  if (final.stop_reason === "refusal") throw new Error("Claude declined this request.");
  return final;
}

function textOf(message) {
  return message.content
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("");
}

export function parseHunt(text) {
  const blocks = [...text.matchAll(/```json\s*([\s\S]*?)```/g)];
  const raw = blocks.length ? blocks[blocks.length - 1][1] : text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1);
  const data = JSON.parse(raw);
  const stories = (data.stories || [])
    .filter((s) => s && s.title && Number(s.power) >= 4)
    .map((s) => ({
      ...s,
      power: Number(s.power),
      distance_m: Number.isFinite(Number(s.distance_m)) ? Number(s.distance_m) : null,
      sources: Array.isArray(s.sources) ? s.sources.filter((x) => x && x.url) : [],
    }));
  return { place: data.place || "", stories };
}

// Find the most powerful stories for a spot. onProgress gets short, plain
// status lines ("Searching: …") so the wait is part of the experience.
export async function hunt({ point, address, wiki, era, exclude = [], onProgress }) {
  const c = client();
  const eraLine = era
    ? `Only find stories from this era: ${ERAS.find((e) => e.id === era)?.label} (${ERAS.find((e) => e.id === era)?.hint}). Widen the distance further than usual if you must, and say how far.`
    : "Any era, from today back to deep time. The single most powerful story comes first.";
  const wikiLines = wiki.length
    ? wiki.map((w) => `- ${w.title} (${w.distance_m} m away, ${w.url}): ${w.extract.replace(/\s+/g, " ")}`).join("\n")
    : "(none found)";
  const user = `The person is standing at latitude ${point.lat.toFixed(5)}, longitude ${point.lon.toFixed(5)}.
Address: ${address.full || address.label || "unknown"}.

${eraLine}
${exclude.length ? `They have already heard these, so find different ones:\n${exclude.map((t) => `- ${t}`).join("\n")}\n` : ""}
Wikipedia articles tagged near this point (leads only; most are not stories, and the best story may not be among them):
${wikiLines}`;

  onProgress?.("Reading the ground here…");
  const final = await streamWithPauses(
    c,
    {
      model: MODEL,
      max_tokens: 32000,
      output_config: { effort: "medium" },
      system: [{ type: "text", text: HUNT_SYSTEM, cache_control: { type: "ephemeral" } }],
      tools: [{ type: "web_search_20260318", name: "web_search", max_uses: 8 }],
      messages: [{ role: "user", content: user }],
    },
    (ev) => {
      if (ev.type === "block" && ev.block.type === "server_tool_use" && ev.block.name === "web_search") {
        const q = ev.block.input?.query;
        if (q) onProgress?.(`Searching: ${q}`);
      } else if (ev.type === "block" && ev.block.type === "web_search_tool_result" && Array.isArray(ev.block.content)) {
        const first = ev.block.content.find((r) => r.title);
        if (first) onProgress?.(`Reading: ${first.title}`);
      }
    },
  );
  onProgress?.("Choosing the most powerful story…");
  return parseHunt(textOf(final));
}

// Write one story as narration, streamed so reading and speaking start early.
export async function write({ story, placeLabel, length = "standard", onText }) {
  const c = client();
  const words = LENGTH_WORDS[length] || LENGTH_WORDS.standard;
  const user = `Write this story in about ${words} words.

The listener is at: ${placeLabel || "the spot described"}.
Title: ${story.title}
Where it happened: ${story.where} (${story.distance_m ?? "unknown"} m from the listener)
When: ${story.when}
The remarkable thing: ${story.fact}

Research notes (the only facts you may use):
${story.notes}`;
  const final = await streamWithPauses(
    c,
    {
      model: MODEL,
      max_tokens: 8000,
      output_config: { effort: "medium" },
      system: [{ type: "text", text: WRITE_SYSTEM, cache_control: { type: "ephemeral" } }],
      messages: [{ role: "user", content: user }],
    },
    (ev) => {
      if (ev.type === "text") onText?.(ev.delta);
    },
  );
  return textOf(final).trim();
}

export function describeError(err) {
  if (err instanceof Anthropic.AuthenticationError) return "You've been signed out. Reload the page to sign in again.";
  if (err instanceof Anthropic.PermissionDeniedError) return "The server refused that request.";
  if (err instanceof Anthropic.RateLimitError) return "Too many requests just now. Try again in a minute.";
  if (err instanceof Anthropic.APIConnectionError) return "Couldn't reach Claude. Check your connection.";
  if (err instanceof Anthropic.APIError) return `Claude returned an error (${err.status}).`;
  if (err instanceof SyntaxError) return "The research came back in a form the app couldn't read. Try again.";
  return err?.message || "Something went wrong.";
}
