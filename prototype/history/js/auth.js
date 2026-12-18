// Sign-in for this device. There is no server: the account lives in this browser.
// The password never leaves the phone and is never stored. It derives the key that
// encrypts the Claude API key at rest, so the stored key is unreadable without it.
const ACCT = "layr.history.account", SESSION = "layr.history.session";
const enc = new TextEncoder(), dec = new TextDecoder();
const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const read = () => { try { return JSON.parse(localStorage.getItem(ACCT) || "null"); } catch { return null; } };
const write = a => localStorage.setItem(ACCT, JSON.stringify(a));

let aes = null, apiKeyPlain = "";

async function derive(password, salt) {
  const base = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: 310000, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, true, ["encrypt", "decrypt"]);
}
async function seal(key, text) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  return { iv: b64(iv), ct: b64(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, enc.encode(text))) };
}
async function open(key, box) {
  return dec.decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(box.iv) }, key, unb64(box.ct)));
}
async function unlockWith(key, acct) {
  if (await open(key, acct.check) !== "layr") throw new Error("bad");
  aes = key;
  apiKeyPlain = acct.apiKey ? await open(key, acct.apiKey) : "";
  try { sessionStorage.setItem(SESSION, b64(await crypto.subtle.exportKey("raw", key))); } catch { /* private mode */ }
}

export const hasAccount = () => !!read();
export const username = () => read()?.user || "";
export const unlocked = () => !!aes;
export const apiKey = () => apiKeyPlain;

export async function createAccount(user, password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await derive(password, salt);
  const acct = { user: user.trim(), salt: b64(salt), check: await seal(key, "layr") };
  write(acct);
  await unlockWith(key, acct);
}

/** True when the username and password match the account on this device. */
export async function signIn(user, password) {
  const acct = read();
  if (!acct || acct.user.toLowerCase() !== user.trim().toLowerCase()) return false;
  try { await unlockWith(await derive(password, unb64(acct.salt)), acct); return true; } catch { return false; }
}

/** Reloading the page in the same tab keeps you signed in; closing the tab signs you out. */
export async function resume() {
  const acct = read(), raw = (() => { try { return sessionStorage.getItem(SESSION); } catch { return null; } })();
  if (!acct || !raw) return false;
  try { await unlockWith(await crypto.subtle.importKey("raw", unb64(raw), "AES-GCM", true, ["encrypt", "decrypt"]), acct); return true; } catch { return false; }
}

export function signOut() {
  aes = null; apiKeyPlain = "";
  try { sessionStorage.removeItem(SESSION); } catch { /* ignore */ }
}

export async function saveApiKey(k) {
  if (!aes) throw new Error("Sign in first.");
  const acct = read();
  k = (k || "").trim();
  if (k) acct.apiKey = await seal(aes, k); else delete acct.apiKey;
  write(acct); apiKeyPlain = k;
}

/** Forgot the password: wipes the account and the stored API key from this device. */
export function eraseAccount() {
  signOut();
  try { localStorage.removeItem(ACCT); } catch { /* ignore */ }
}
