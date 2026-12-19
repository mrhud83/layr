// Claude for the artifact build: the artifact's `sample` capability, on the
// viewer's own Claude account. No API key exists anywhere in this build.

let samplerP = null;
function sampler() {
  samplerP ||= (window.claude?.use?.("sample") ?? Promise.resolve(null)).then((s) => {
    if (!s) throw { code: "not_granted" };
    return s;
  });
  return samplerP;
}

// Free text, optionally streamed and with web search.
export async function text(prompt, { webSearch = false, onText, signal, tier } = {}) {
  const sample = await sampler();
  const r = await sample(prompt, {
    webSearch,
    cache: false,
    signal,
    ...(tier ? { modelTier: tier } : {}),
    ...(onText ? { onText: ({ text }) => onText(text) } : {}),
  });
  return r.text;
}

// One JSON value.
export async function json(prompt, { tier, cacheHours } = {}) {
  const sample = await sampler();
  return sample.json(prompt, {
    ...(tier ? { modelTier: tier } : {}),
    cache: cacheHours ? { gcTime: cacheHours * 3600e3 } : false,
  });
}

// A conversation: turns = [{role, content}], starting and ending with "user".
export async function chat(turns, { onText, signal, webSearch = true } = {}) {
  const sample = await sampler();
  const r = await sample(turns, { webSearch, cache: false, signal, ...(onText ? { onText: ({ text }) => onText(text) } : {}) });
  return r.text;
}

export function describeError(err) {
  switch (err?.code) {
    case "not_granted":
    case "sampling_disabled":
    case "capability_disabled":
      return "Deep Time needs permission to use Claude. Reload and choose Allow.";
    case "rate_limited":
      return err.reason === "usage_limit" ? "You've reached your Claude usage limit for now. Try again later." : "Too many requests at once. Try again in a minute.";
    case "session_expired":
      return "Your Claude sign-in expired. Sign in again and reload.";
    case "refused":
      return "Claude declined this one. Try another era or place.";
    case "cancelled":
      return "Stopped.";
    case "upstream_error":
      return "Couldn't reach Claude just then. Try again.";
  }
  if (err instanceof SyntaxError) return "The research came back in a form Deep Time couldn't read. Try again.";
  return err?.message || "Something went wrong.";
}
