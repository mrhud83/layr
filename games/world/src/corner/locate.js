// Where Your Territory opens, and the field to move it somewhere else.
//
// On the hosted page, with no scene packed in and no place in the address, it asks the device
// where it is, fetches the real map for that spot (place.js, the same pipeline as the whole town)
// and builds the territory there. While it waits it shows a plain iron loading screen. If the
// location is refused or cannot be had, or the map cannot be fetched, it opens the bundled Old
// Town sample and shows the address field over it. The field is also in the panel: an address
// or a place name is looked up (Nominatim, through place.js) and the territory rebuilt there.
//
// The device's position stays on the device: it goes only into the map requests place.js makes
// (map and height tiles). It is not written to the address, kept, or logged; the live sky is
// given the place rounded to whole degrees (about 100 km), as packed pages are.
//
// Packed offline pages (window.TOWN_OFFLINE) never ask for the location or fetch anything: their
// field is one line saying that search needs the hosted page.
import { geocode, makePlace, parseLatLng } from "../place.js";
import { runCorner } from "./main.js";

const SAMPLE_NAME = "Old Town, Alexandria";

const CSS = (U) => `
@font-face { font-family: "CS Caps"; src: ${U("fonts/cinzel-600.woff2")} format("woff2"); font-weight: 600; font-display: swap; }
@font-face { font-family: "CS Book"; src: ${U("fonts/eb-garamond-500.woff2")} format("woff2"); font-weight: 500; font-display: swap; }
.yt-load { position: fixed; inset: 0; z-index: 40; display: grid; place-items: center; color: #ebe6da; text-align: center;
  background: radial-gradient(120% 80% at 50% 40%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.7)), ${U("metal.webp")} 0 0 / 192px, #121418;
  transition: opacity 0.35s ease-out, visibility 0s linear 0.35s; }
.yt-load.off { opacity: 0; visibility: hidden; pointer-events: none; }
.yt-load .yt-in { width: min(78vw, 320px); }
.yt-load h1 { margin: 0 0 18px; font: 600 15px/1 "CS Caps", Georgia, serif; letter-spacing: 0.38em; text-indent: 0.38em; text-transform: uppercase; color: #c9a964;
  text-shadow: 0 -1px 0 rgba(0,0,0,0.95), 0 1px 0 rgba(255,232,190,0.2); }
.yt-groove { position: relative; height: 8px; border-radius: 4px; overflow: hidden; background: #07080a;
  box-shadow: inset 0 2px 3px #000, 0 1px 0 rgba(255,232,190,0.18); }
.yt-groove i { position: absolute; top: 2px; bottom: 2px; left: 0; width: 34%; border-radius: 2px;
  background: linear-gradient(180deg, #8a6a2c, #e2c47e 45%, #a7843f); animation: yt-run 1.6s ease-in-out infinite alternate; }
@keyframes yt-run { from { transform: translateX(2px); } to { transform: translateX(calc(min(78vw, 320px) * 0.66 - 2px)); } }
.yt-load p { margin: 16px 0 0; min-height: 1.3em; font: 500 17px/1.3 "CS Book", "EB Garamond", Georgia, serif; color: #d8d0bf; text-shadow: 0 -1px 0 #000; }
.yt-card { position: fixed; left: 12px; right: 12px; top: calc(12px + env(safe-area-inset-top)); z-index: 29; max-width: 436px; margin: 0 auto;
  padding: 14px 16px 12px; color: #ebe6da; border-radius: 3px;
  background: linear-gradient(180deg, rgba(255,236,205,0.1), rgba(0,0,0,0.3)), ${U("metal.webp")} 0 0 / 192px, #1a1d22;
  box-shadow: inset 1px 1px 0 rgba(255,240,215,0.3), inset -1px -1px 0 rgba(0,0,0,0.85), 0 6px 18px rgba(0,0,0,0.55);
  font: 500 16px/1.3 "CS Book", "EB Garamond", Georgia, serif; }
.yt-card[hidden] { display: none; }
.yt-card .yt-why { margin: 0 34px 10px 0; color: #d8d0bf; text-shadow: 0 -1px 0 #000; }
.yt-card .yt-x { position: absolute; right: 4px; top: 4px; width: 40px; height: 40px; border: 0; background: none; color: #c9a964; cursor: pointer;
  font: 600 20px/1 Georgia, serif; -webkit-tap-highlight-color: transparent; }
.yt-field { display: flex; flex-direction: column; gap: 6px; }
.yt-field .cs-name, .yt-field .yt-lab { font: 600 12.5px/1 "CS Caps", Georgia, serif; letter-spacing: 0.24em; text-transform: uppercase; color: #c9a964;
  text-shadow: 0 -1px 0 rgba(0,0,0,0.95), 0 1px 0 rgba(255,232,190,0.2); }
.yt-field form { display: flex; gap: 8px; margin: 4px 0 0; }
.yt-field input { flex: 1; min-width: 0; height: 44px; padding: 0 12px; border: 0; border-radius: 3px; color: #ebe6da; background: #0b0c0f;
  font: 500 17px/1 "CS Book", "EB Garamond", Georgia, serif; box-shadow: inset 1px 2px 4px #000, 0 1px 0 rgba(255,232,190,0.16); -webkit-appearance: none; appearance: none; }
.yt-field input::placeholder { color: #807868; }
.yt-field input:focus { outline: 1px solid #c9a964; outline-offset: 0; }
.yt-field button { flex: none; min-width: 56px; height: 44px; padding: 0 14px; border: 0; border-radius: 3px; cursor: pointer; color: #f0d48e;
  font: 600 12px/1 "CS Caps", Georgia, serif; letter-spacing: 0.18em; text-indent: 0.18em; -webkit-tap-highlight-color: transparent;
  background: linear-gradient(180deg, rgba(255,236,205,0.1), rgba(0,0,0,0.25)), ${U("metal.webp")} 0 0 / 192px, #1a1d22;
  box-shadow: inset 1px 1px 0 rgba(255,240,215,0.26), inset -1px -1px 0 rgba(0,0,0,0.85), 0 2px 3px rgba(0,0,0,0.6); }
.yt-field button:active { box-shadow: inset 1px 2px 4px rgba(0,0,0,0.9); }
.yt-field button:disabled { color: #8d8574; }
.yt-msg { min-height: 1.2em; font-size: 15px; color: #bfb8a8; }
.yt-msg:empty { min-height: 0; }
.yt-off { font-size: 16px; color: #bfb8a8; }
.yt-credit { font-size: 12px; color: #8d8574; }
@media (prefers-reduced-motion: reduce) { .yt-groove i { animation: none; width: 100%; } }
`;

function addStyles(css) {
  try { const s = new CSSStyleSheet(); s.replaceSync(css); document.adoptedStyleSheets = [...document.adoptedStyleSheets, s]; }
  catch { const e = document.createElement("style"); e.textContent = css; document.head.appendChild(e); }
}
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

/// The device's position, or a reason it could not be had ("denied", "unavailable", "timeout").
/// Calls late(pos) if the answer comes after the wait was given up (a slow permission prompt).
function whereAmI(waitMs, late) {
  return new Promise((done) => {
    if (!navigator.geolocation) return done({ fail: "unavailable" });
    let over = false;
    const timer = setTimeout(() => { over = true; done({ fail: "timeout" }); }, waitMs);
    navigator.geolocation.getCurrentPosition(
      (p) => { const pos = { lat: p.coords.latitude, lng: p.coords.longitude }; if (over) return late(pos); over = true; clearTimeout(timer); done({ pos }); },
      (e) => { if (over) return; over = true; clearTimeout(timer); done({ fail: e.code === 1 ? "denied" : e.code === 3 ? "timeout" : "unavailable" }); },
      { enableHighAccuracy: false, timeout: 20000, maximumAge: 300000 });
  });
}
const WHY = {
  denied: "Location was not allowed.",
  unavailable: "Your location could not be found.",
  timeout: "Finding your location took too long.",
  map: "The map for where you are could not be fetched.",
};
/// The live sky needs only a rough place: whole degrees.
const rough = (p) => ({ lat: Math.round(p.lat), lng: Math.round(p.lng), name: p.name || "" });

export async function openTerritory({ q, base = "/art/real/", say = () => {}, phoneTier }) {
  const U = (f) => `url("${base}ui/${f}")`;
  addStyles(CSS(U));
  document.title = "Your Territory";
  const offline = !!window.TOWN_OFFLINE;
  const state = { source: "", busy: false, acted: false };
  let current = null;

  // ---- the loading screen ----
  const load = el("div", "yt-load off"), inner = el("div", "yt-in"), status = el("p");
  const groove = el("div", "yt-groove"); groove.append(el("i"));
  inner.append(el("h1", "", "Your Territory"), groove, status); load.append(inner);
  load.setAttribute("role", "status"); load.setAttribute("aria-live", "polite");
  document.body.append(load);
  const loading = (text) => { if (text == null) { load.classList.add("off"); return; } status.textContent = text; load.classList.remove("off"); say(""); };
  const tell = (t) => { if (!load.classList.contains("off")) { if (t) status.textContent = t; } else say(t); };

  // ---- the address field (one in the panel, one on the card when the location failed) ----
  function field(label) {
    const box = el("div", "yt-field");
    box.append(el("span", label ? "cs-name" : "yt-lab", label || "Go to an address"));
    if (offline) { box.append(el("div", "yt-off", "Search needs the hosted page.")); return { box, msg: () => {} }; }
    const form = el("form"), input = el("input"), go = el("button", "", "Go"), msg = el("div", "yt-msg");
    Object.assign(input, { type: "search", autocomplete: "off", placeholder: "An address or a place", enterKeyHint: "go" });
    input.setAttribute("aria-label", "Address or place");
    go.type = "submit";
    form.append(input, go);
    box.append(form, msg, el("div", "yt-credit", "Search © OpenStreetMap contributors (Nominatim)"));
    form.addEventListener("submit", (e) => { e.preventDefault(); input.blur(); search(input.value, (t) => { msg.textContent = t; }, go); });
    return { box, msg: (t) => { msg.textContent = t; } };
  }
  const panelField = field("Place");
  const card = el("div", "yt-card"), why = el("p", "yt-why"), x = el("button", "yt-x", "\u00d7");
  x.type = "button"; x.setAttribute("aria-label", "Close");
  const cardField = field("");
  card.append(why, x, cardField.box); card.hidden = true;
  x.addEventListener("click", () => { card.hidden = true; });
  document.body.append(card);
  const showCard = (reason) => {
    if (offline) return;
    why.textContent = `${WHY[reason] || WHY.unavailable} Showing ${SAMPLE_NAME}.`;
    card.hidden = false;
  };

  // ---- building ----
  async function build(scene, source, place) {
    const s = place ? { ...scene, place: rough(place) } : scene;
    if (current) { current.dispose(); current = null; }
    current = await runCorner({ scene: s, q, base, say: tell, phoneTier, placeField: panelField.box });
    state.source = source;
    loading(null);
  }
  async function fetchPlace(p, label) {
    const made = await makePlace(p, { stage: (t) => loading(`${label}: ${t.toLowerCase()}`) });
    return made.scene;
  }
  async function sample(reason) {
    loading(`Opening ${SAMPLE_NAME}`);
    const url = window.TOWN_SAMPLE || q.get("sample") || "/data/old-town.json";
    const scene = await (await fetch(url)).json();
    await build(scene, "sample");
    showCard(reason);
  }
  async function search(text, note, button) {
    text = (text || "").trim();
    if (!text || state.busy) return;
    state.busy = true; state.acted = true; if (button) button.disabled = true;
    note("Searching");
    try {
      const p = await geocode(text);
      if (!p) { note("Nothing found by that name."); return; }
      note("");
      loading(`Finding ${p.name}`);
      let scene;
      try { scene = await fetchPlace(p, p.name); }
      catch { loading(null); note("The map for that place could not be fetched."); return; }
      card.hidden = true;
      await build(scene, "search", p);
    } catch {
      loading(null); note("Search could not reach the map service.");
      if (!current) sample("map").catch(() => {});
    } finally { state.busy = false; if (button) button.disabled = false; }
  }

  window.__territory = { source: () => state.source, search: (t) => search(t, () => {}), card: () => !card.hidden };

  // ---- where to open ----
  if (window.TOWN_SCENE) return build(window.TOWN_SCENE, "packed");
  if (q.get("data")) return build(await (await fetch(q.get("data"))).json(), "data");
  const asked = q.get("place") && parseLatLng(q.get("place"));
  if (asked && !offline) {
    const p = { ...asked, name: q.get("name") || asked.name };
    loading(`Finding ${p.name}`);
    try { return await build(await fetchPlace(p, p.name), "place", p); } catch { return sample("map"); }
  }
  if (offline || q.has("shot")) return sample("unavailable");

  loading("Finding where you are");
  const here = await whereAmI(30000, async (pos) => {
    // the permission came after the wait was given up: go there, unless the visitor has moved on
    if (state.acted || state.busy || state.source !== "sample") return;
    state.busy = true;
    try { const scene = await fetchPlace({ ...pos, name: "Where you are" }, "Where you are"); card.hidden = true; await build(scene, "here", pos); }
    catch { loading(null); }
    finally { state.busy = false; }
  });
  if (here.pos) {
    try {
      loading("Fetching the map for where you are");
      const scene = await fetchPlace({ ...here.pos, name: "Where you are" }, "Where you are");
      return await build(scene, "here", here.pos);
    } catch { return sample("map"); }
  }
  return sample(here.fail);
}
