// Layr History server: a Cloudflare Worker that
//   1. keeps the whole site behind a password,
//   2. serves the app's files to signed-in phones,
//   3. forwards the app's Claude calls with the API key added here.
// The key and password are Worker secrets (ANTHROPIC_API_KEY, APP_PASSWORD).
// They are never sent to the phone and never stored in the repository.

const COOKIE = "layr_session";
const SESSION_DAYS = 90;
const PUBLIC_FILES = new Set(["/icon.svg", "/manifest.webmanifest"]);

// What the app is allowed to ask Claude for. Anything else is refused, so a
// leaked password can't turn the key into a general-purpose Claude account.
const ALLOWED_MODELS = new Set(["claude-sonnet-5-5"]);
const ALLOWED_BETAS = new Set(["server-side-fallback-2026-07-01"]);
const MAX_TOKENS = 32000;
const MAX_SEARCHES = 10;
const MAX_BODY = 256 * 1024;

const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "connect-src 'self' https://nominatim.openstreetmap.org https://en.wikipedia.org",
  "frame-ancestors 'none'",
  "base-uri 'none'",
  "form-action 'self'",
].join("; ");

export default {
  async fetch(request, env) {
    if (!env.ANTHROPIC_API_KEY || !env.APP_PASSWORD) {
      return text("The server isn't set up yet: ANTHROPIC_API_KEY and APP_PASSWORD secrets are missing.", 503);
    }
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === "/login" && request.method === "POST") return login(request, env, url);
    if (path === "/login") return loginPage();
    if (path === "/logout" && request.method === "POST") return logout();
    if (PUBLIC_FILES.has(path)) return secure(await env.ASSETS.fetch(request));

    const signedIn = await hasSession(request, env);

    if (path.startsWith("/api/")) {
      if (!signedIn) return apiError(401, "authentication_error", "Not signed in.");
      return proxy(request, env, url);
    }
    if (!signedIn) return redirect("/login");
    return secure(await env.ASSETS.fetch(request));
  },
};

// ---------- sign-in ----------

async function login(request, env, url) {
  const form = await request.formData().catch(() => null);
  const given = String(form?.get("password") || "");
  if (!(await sameSecret(given, env.APP_PASSWORD))) {
    // Slow down guessing.
    await new Promise((r) => setTimeout(r, 1500));
    return loginPage("That password isn't right.", 401);
  }
  const exp = Date.now() + SESSION_DAYS * 864e5;
  const value = `${exp}.${await sign(String(exp), env)}`;
  return new Response(null, {
    status: 303,
    headers: {
      Location: "/",
      "Set-Cookie": `${COOKIE}=${value}; Path=/; Max-Age=${SESSION_DAYS * 86400}; HttpOnly; Secure; SameSite=Strict`,
      "Cache-Control": "no-store",
    },
  });
}

function logout() {
  return new Response(null, {
    status: 303,
    headers: {
      Location: "/login",
      "Set-Cookie": `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Strict`,
      "Cache-Control": "no-store",
    },
  });
}

async function hasSession(request, env) {
  const raw = (request.headers.get("Cookie") || "")
    .split(/;\s*/)
    .find((c) => c.startsWith(COOKIE + "="))
    ?.slice(COOKIE.length + 1);
  if (!raw) return false;
  const [exp, mac] = raw.split(".");
  if (!exp || !mac || !(Number(exp) > Date.now())) return false;
  return sameSecret(mac, await sign(exp, env));
}

// The signing key depends on both secrets, so changing the password signs
// everyone out, and knowing the password alone isn't enough to forge a cookie.
async function sign(data, env) {
  const material = await crypto.subtle.digest("SHA-256", enc(`layr-session|${env.APP_PASSWORD}|${env.ANTHROPIC_API_KEY}`));
  const key = await crypto.subtle.importKey("raw", material, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = await crypto.subtle.sign("HMAC", key, enc(data));
  return btoa(String.fromCharCode(...new Uint8Array(mac))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

// Constant-time comparison of two strings (compares their hashes).
async function sameSecret(a, b) {
  const [x, y] = await Promise.all([crypto.subtle.digest("SHA-256", enc(a)), crypto.subtle.digest("SHA-256", enc(b))]);
  const p = new Uint8Array(x);
  const q = new Uint8Array(y);
  let diff = 0;
  for (let i = 0; i < p.length; i++) diff |= p[i] ^ q[i];
  return diff === 0;
}

// ---------- Claude proxy ----------

async function proxy(request, env, url) {
  if (request.method !== "POST" || url.pathname !== "/api/v1/messages") {
    return apiError(404, "not_found_error", "Not found.");
  }
  const origin = request.headers.get("Origin");
  if (origin && origin !== url.origin) return apiError(403, "permission_error", "Wrong origin.");

  const raw = await request.text();
  if (raw.length > MAX_BODY) return apiError(413, "request_too_large", "Request too large.");
  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return apiError(400, "invalid_request_error", "Bad JSON.");
  }
  const problem = check(body);
  if (problem) return apiError(403, "permission_error", problem);

  const betas = (request.headers.get("anthropic-beta") || "")
    .split(",")
    .map((s) => s.trim())
    .filter((s) => ALLOWED_BETAS.has(s));

  const headers = {
    "content-type": "application/json",
    "anthropic-version": request.headers.get("anthropic-version") || "2023-06-01",
    "x-api-key": env.ANTHROPIC_API_KEY,
  };
  if (betas.length) headers["anthropic-beta"] = betas.join(",");

  const upstream = await fetch(`${env.UPSTREAM || "https://api.anthropic.com"}/v1/messages${url.search}`, {
    method: "POST",
    headers,
    body: raw,
  });
  const out = new Headers({ "Cache-Control": "no-store" });
  for (const h of ["content-type", "request-id", "retry-after"]) {
    const v = upstream.headers.get(h);
    if (v) out.set(h, v);
  }
  return new Response(upstream.body, { status: upstream.status, headers: out });
}

function check(body) {
  if (!body || typeof body !== "object") return "Bad request.";
  if (!ALLOWED_MODELS.has(body.model)) return "That model isn't allowed.";
  if (!(Number(body.max_tokens) > 0 && Number(body.max_tokens) <= MAX_TOKENS)) return "max_tokens is too high.";
  if (body.fallbacks !== undefined && body.fallbacks !== "default") return "Only default fallbacks are allowed.";
  for (const t of body.tools || []) {
    if (!/^web_search_\d+$/.test(String(t?.type))) return "Only web search is allowed.";
    if (t.max_uses !== undefined && !(t.max_uses <= MAX_SEARCHES)) return "Too many searches.";
  }
  return null;
}

// ---------- helpers ----------

function secure(res) {
  const r = new Response(res.body, res);
  r.headers.set("Content-Security-Policy", CSP);
  r.headers.set("X-Content-Type-Options", "nosniff");
  r.headers.set("Referrer-Policy", "no-referrer");
  r.headers.set("Cache-Control", "no-store");
  return r;
}

function apiError(status, type, message) {
  return new Response(JSON.stringify({ type: "error", error: { type, message } }), {
    status,
    headers: { "content-type": "application/json", "Cache-Control": "no-store" },
  });
}

function redirect(to) {
  return new Response(null, { status: 303, headers: { Location: to, "Cache-Control": "no-store" } });
}

function text(msg, status) {
  return new Response(msg, { status, headers: { "content-type": "text/plain; charset=utf-8" } });
}

const enc = (s) => new TextEncoder().encode(s);

function loginPage(error = "", status = 200) {
  const html = `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#f5f1ea"><meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Layr"><link rel="apple-touch-icon" href="/icon.svg"><link rel="icon" href="/icon.svg">
<title>Layr</title>
<style>
:root{--paper:#f5f1ea;--ink:#1c1a17;--soft:#6f6a62;--faint:#d9d3c8;--accent:#a8652a;color-scheme:light dark}
@media (prefers-color-scheme:dark){:root{--paper:#151412;--ink:#ece6dc;--soft:#9a938a;--faint:#34312c;--accent:#d08a4b}}
*{box-sizing:border-box}html,body{margin:0;background:var(--paper);color:var(--ink)}
body{font:17px/1.5 -apple-system,system-ui,sans-serif;min-height:100dvh;display:grid;place-items:center;padding:24px}
main{width:100%;max-width:420px}
.mark{font-size:13px;letter-spacing:.3em;text-transform:uppercase;color:var(--accent);margin:0}
h1{font-family:"New York",ui-serif,Georgia,serif;font-weight:500;font-size:34px;line-height:1.12;margin:14px 0 28px}
input{width:100%;font:inherit;font-size:17px;padding:13px 15px;border-radius:12px;border:1px solid var(--faint);background:transparent;color:inherit}
input:focus{outline:2px solid var(--accent);outline-offset:1px}
button{margin-top:14px;width:100%;font:inherit;padding:13px;border-radius:12px;border:0;background:var(--ink);color:var(--paper)}
.err{color:var(--accent);font-size:15px;margin:10px 0 0}
</style></head>
<body><main>
<p class="mark">Layr</p>
<h1>The ground under your feet has a story.</h1>
<form method="post" action="/login">
<input name="password" type="password" autocomplete="current-password" placeholder="Password" required autofocus>
${error ? `<p class="err">${error}</p>` : ""}
<button type="submit">Enter</button>
</form>
</main></body></html>`;
  return new Response(html, {
    status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; form-action 'self'; frame-ancestors 'none'",
    },
  });
}
