import Anthropic from "@anthropic-ai/sdk";
import { ERAS, HUNT_SYSTEM, WRITE_SYSTEM, huntPrompt, writePrompt, parseHunt } from "./prompts.js";
export { ERAS };

// Sonnet 5.5 does both jobs in this prototype: it hunts (with web search) and
// it writes. Mike asked for a cheaper model than Opus.
const MODEL = "claude-sonnet-5-5";
// If a request is declined by a safety classifier, the API re-runs it on a
// suitable fallback model automatically.
const FALLBACK = { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" };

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

// Find the most powerful stories for a spot. onProgress gets short, plain
// status lines ("Searching: …") so the wait is part of the experience.
export async function hunt({ point, address, wiki, era, exclude = [], onProgress }) {
  const c = client();
  const user = huntPrompt({ point, address, wiki, era, exclude });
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
  const user = writePrompt({ story, placeLabel, length });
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
