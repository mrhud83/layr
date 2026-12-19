// Claude for the web build: the Claude API through this site's own /api, where
// the Cloudflare Worker adds the key. The key never reaches the phone.
import Anthropic from "@anthropic-ai/sdk";

const MODEL = "claude-sonnet-5-5";
const FALLBACK = { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" };
const SEARCH = [{ type: "web_search_20260318", name: "web_search", max_uses: 8 }];

let c;
function client() {
  // "via-server" is a placeholder the server throws away.
  c ||= new Anthropic({
    apiKey: "via-server",
    baseURL: new URL("api", location.href).href.replace(/\/$/, ""),
    dangerouslyAllowBrowser: true,
    maxRetries: 2,
  });
  return c;
}

async function run(messages, { webSearch, onText, signal, maxTokens = 16000 }) {
  let acc = "";
  let final;
  const msgs = [...messages];
  for (let i = 0; i < 5; i++) {
    const stream = client().beta.messages.stream(
      { model: MODEL, max_tokens: maxTokens, output_config: { effort: "medium" }, messages: msgs, ...(webSearch ? { tools: SEARCH } : {}), ...FALLBACK },
      { signal },
    );
    stream.on("text", (d) => {
      acc += d;
      onText?.(acc);
    });
    final = await stream.finalMessage();
    if (final.stop_reason !== "pause_turn") break;
    msgs.push({ role: "assistant", content: final.content });
  }
  if (final.stop_reason === "refusal") throw { code: "refused" };
  return acc;
}

export const text = (prompt, opts = {}) => run([{ role: "user", content: prompt }], { maxTokens: 32000, ...opts });

export async function json(prompt) {
  const { parseJSON } = await import("./prompts.js");
  return parseJSON(await run([{ role: "user", content: prompt + "\n\nReply with only the JSON." }], {}));
}

export const chat = (turns, opts = {}) => run(turns, { webSearch: true, ...opts });

export function describeError(err) {
  if (err?.code === "refused") return "Claude declined this one. Try another era or place.";
  if (err instanceof Anthropic.AuthenticationError) return "You've been signed out. Reload to sign in again.";
  if (err instanceof Anthropic.RateLimitError) return "Too many requests just now. Try again in a minute.";
  if (err instanceof Anthropic.APIConnectionError) return "Couldn't reach Claude. Check your connection.";
  if (err instanceof Anthropic.APIError) return `Claude returned an error (${err.status}).`;
  if (err instanceof SyntaxError) return "The research came back in a form Deep Time couldn't read. Try again.";
  return err?.message || "Something went wrong.";
}
