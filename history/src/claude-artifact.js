// The Claude artifact build: Claude is reached through the artifact's
// `sample` capability, on the viewer's own Claude account. No API key.
import { ERAS, HUNT_SYSTEM, WRITE_SYSTEM, huntPrompt, writePrompt, parseHunt } from "./prompts.js";
export { ERAS };

let samplerP = null;
function sampler() {
  samplerP ||= (window.claude?.use?.("sample") ?? Promise.resolve(null)).then((s) => {
    if (!s) throw { code: "not_granted" };
    return s;
  });
  return samplerP;
}

export async function hunt({ point, address, wiki, era, exclude = [], onProgress }) {
  const sample = await sampler();
  onProgress?.("Reading the ground here…");
  const slow = [
    "Searching archives, museums and historical societies…",
    "Checking the sources against each other…",
    "Looking further back in time…",
    "Weighing which story is the most powerful…",
  ];
  let i = 0;
  const timer = setInterval(() => i < slow.length && onProgress?.(slow[i++]), 9000);
  try {
    const { text } = await sample(`${HUNT_SYSTEM}\n\n---\n\n${huntPrompt({ point, address, wiki, era, exclude })}`, {
      webSearch: true,
      cache: false,
    });
    onProgress?.("Choosing the most powerful story…");
    return parseHunt(text);
  } finally {
    clearInterval(timer);
  }
}

export async function write({ story, placeLabel, length = "standard", onText }) {
  const sample = await sampler();
  const { text } = await sample(`${WRITE_SYSTEM}\n\n---\n\n${writePrompt({ story, placeLabel, length })}`, {
    cache: false,
    onText: ({ delta }) => onText?.(delta),
  });
  return text.trim();
}

// Turn a typed place into approximate coordinates, so distances and
// "Your world" still work. Claude answers from what it knows; no web call.
export async function geocode(place) {
  const sample = await sampler();
  const r = await sample.json(
    `Give the approximate coordinates of this place: "${place.replace(/"/g, "'")}".
Reply with only JSON: {"lat": number, "lon": number, "label": "short name, e.g. 'Queen Street, Old Town Alexandria'", "found": true}.
If you cannot tell where it is, reply {"found": false}.`,
    { modelTier: "quick", cache: { gcTime: 86400000 } },
  );
  if (!r?.found || !Number.isFinite(r.lat) || !Number.isFinite(r.lon)) return null;
  return { lat: r.lat, lon: r.lon, label: String(r.label || place).slice(0, 80) };
}

export function describeError(err) {
  switch (err?.code) {
    case "not_granted":
    case "sampling_disabled":
    case "capability_disabled":
      return "This page needs permission to use Claude. Reload and choose Allow when asked.";
    case "rate_limited":
      return err.reason === "usage_limit" ? "You've reached your Claude usage limit for now. Try again later." : "Too many requests just now. Try again in a minute.";
    case "session_expired":
      return "Your Claude sign-in expired. Sign in again and reload.";
    case "refused":
      return "Claude declined this one. Try another era or place.";
    case "upstream_error":
      return "Couldn't reach Claude just then. Try again.";
  }
  if (err instanceof SyntaxError) return "The research came back in a form the app couldn't read. Try again.";
  return err?.message || "Something went wrong.";
}
