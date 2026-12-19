// Deep Time: the most mind-blowing true stories about the ground under your feet.
import { store, storyKey } from "./store.js";
import * as llm from "./llm.js";
import { getGPS, labelFor, geocode, distanceM, formatDistance, directionsUrl } from "./place.js";
import { ERAS, ERA_TINT, LENGTH_WORDS, huntPrompt, writePrompt, chatIntro, illustratePrompt, mapPrompt, parseHunt } from "./prompts.js";
import { ICONS, iconFor, iconSVG, cleanSVG, riso, svgSrc, INK } from "./art.js";
import { drawMap } from "./map.js";
import { speaker } from "./speech.js";

// ---------- DOM helpers ----------

const $ = (s, r = document) => r.querySelector(s);
const safeUrl = (v) => {
  try {
    const u = new URL(v);
    return u.protocol === "https:" || u.protocol === "http:" ? u.href : null;
  } catch {
    return null;
  }
};
function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === "class") n.className = v;
    else if (k === "style") n.setAttribute("style", v);
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else if (k === "href") {
      const u = safeUrl(v);
      if (u) n.setAttribute("href", u);
    } else n.setAttribute(k, v === true ? "" : v);
  }
  for (const k of kids.flat()) if (k != null && k !== false) n.append(k.nodeType ? k : document.createTextNode(String(k)));
  return n;
}
// Fixed icon markup from this file only.
const UI = {
  arrow: '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  save: '<svg viewBox="0 0 24 24"><path d="M6.5 3.5h11v17L12 16.5l-5.5 4v-17Z"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21Z"/><circle cx="12" cy="10" r="2.2"/></svg>',
  nav: '<svg viewBox="0 0 24 24"><path d="M20 4 4 11l7 2 2 7 7-16Z"/></svg>',
  map: '<svg viewBox="0 0 24 24"><path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4Zm0 0v14m6-12v14"/></svg>',
  target: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="6.5"/><circle cx="12" cy="12" r="2" fill="currentColor"/><path d="M12 2v3.5M12 18.5V22M2 12h3.5M18.5 12H22"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M9 6.5v11l9-5.5-9-5.5Z" fill="currentColor" stroke="none"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><path d="M8 6h3v12H8zM13 6h3v12h-3z" fill="currentColor" stroke="none"/></svg>',
  walk: '<svg viewBox="0 0 24 24"><circle cx="13" cy="4.5" r="1.8"/><path d="M10 21l2.5-6.5L15 17v4M9 12l2-4.5 3.5 1L16 12l2.5 1M11 7.5 8.5 9 7 12.5"/></svg>',
  share: '<svg viewBox="0 0 24 24"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 12v7.5h14V12"/></svg>',
  chev: '<svg viewBox="0 0 24 24"><path d="m7 10 5 5 5-5"/></svg>',
};
const ui = (name) => {
  const s = document.createElement("span");
  s.className = "ico";
  s.innerHTML = UI[name];
  return s;
};
const LOGO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2h16v2.5c0 3.4-2.9 5.6-5.2 7.5 2.3 1.9 5.2 4.1 5.2 7.5V22H4v-2.5C4 16.1 6.9 13.9 9.2 12 6.9 10.1 4 7.9 4 4.5V2Z"/></svg>';

// ---------- state ----------

const state = {
  place: null,
  cellId: null,
  cell: null, // {place, lat, lon, stories, art, map}
  era: null,
  tab: "nearby",
  busy: false,
  progress: "",
  error: "",
  index: 0, // card showing in Nearby
  open: null,
  enriching: false,
};
let bigMap = null;

// ---------- boot ----------

function boot() {
  $("#logo").innerHTML = LOGO;
  document.querySelectorAll(".tabs button").forEach((b) => b.addEventListener("click", () => setTab(b.dataset.tab)));
  $("#placeBtn").addEventListener("click", openPlaceSheet);
  $("#eraBtn").addEventListener("click", openEraSheet);
  $("#topAction").addEventListener("click", topAction);
  wireSheets();
  const known = store.place;
  if (known) return setPlace(known);
  render();
  locate(true); // GPS first; inside a Claude artifact this fails and the start screen stays
}

async function locate(loud) {
  try {
    const point = await getGPS();
    closeSheets();
    const label = await labelFor(point);
    setPlace({ ...point, label: label || "Where you are" });
  } catch {
    if (loud) showErr($("#placeErr"), "Location isn't available here. Type an address instead.");
  }
}

function setPlace(place) {
  store.place = place;
  state.place = place;
  state.cellId = store.cellId(place.lat, place.lon);
  state.cell = store.getCell(state.cellId) || { place: place.label, lat: place.lat, lon: place.lon, stories: [], art: {}, map: null };
  state.cell.art ||= {};
  state.index = 0;
  bigMap = null;
  render();
  if (!state.cell.stories.length) hunt();
  else enrich();
}

// ---------- stories ----------

function stories(era = state.era) {
  return (state.cell?.stories || [])
    .filter((s) => !era || s.era === era)
    .sort((a, b) => b.power - a.power || (a.distance_m ?? 1e9) - (b.distance_m ?? 1e9));
}

async function hunt(era = state.era) {
  if (state.busy || !state.place) return;
  state.busy = true;
  state.error = "";
  const steps = ["Looking under your feet…", "Searching old maps and archives…", "Digging further back…", "Checking the facts…", "Picking the best ones…"];
  let i = 0;
  state.progress = steps[0];
  render();
  const timer = setInterval(() => setProgress(steps[Math.min(++i, steps.length - 1)]), 11000);
  try {
    const text = await llm.text(huntPrompt({ point: state.place, label: state.place.label, era, exclude: state.cell.stories.map((s) => s.title) }), { webSearch: true });
    const found = parseHunt(text);
    const known = new Set(state.cell.stories.map((s) => s.key));
    const fresh = found.stories
      .map((s) => ({ ...s, key: storyKey(s), distance_m: s.lat != null ? Math.round(distanceM(state.place, s)) : s.distance_m }))
      .filter((s) => s.key && !known.has(s.key));
    state.cell = { ...state.cell, place: state.cell.place || found.place || state.place.label, stories: [...state.cell.stories, ...fresh], ts: Date.now() };
    store.putCell(state.cellId, state.cell);
    if (!fresh.length) state.error = era ? "Nothing from this era cleared the bar here." : "No new stories cleared the bar this time.";
  } catch (err) {
    state.error = llm.describeError(err);
  } finally {
    clearInterval(timer);
    state.busy = false;
    render();
    enrich();
  }
}

function setProgress(t) {
  state.progress = t;
  document.querySelectorAll("[data-progress]").forEach((n) => (n.textContent = t));
}

// Illustrations and the map sketch, in the background.
async function enrich() {
  if (state.enriching || !state.cell?.stories.length) return;
  state.enriching = true;
  const cellId = state.cellId;
  const jobs = [];
  if (!state.cell.map) {
    const far = Math.max(...state.cell.stories.map((s) => (s.distance_m || 0) + Math.min(s.radius_m || 0, 3000)), 1200);
    const radiusKm = Math.min(Math.max(Math.round(far / 1000) + 1, 2), 30);
    jobs.push(
      llm
        .json(mapPrompt({ point: state.place, label: state.place.label, radiusKm }), { cacheHours: 24 })
        .then((m) => {
          if (state.cellId !== cellId) return;
          state.cell.map = { features: Array.isArray(m?.features) ? m.features.slice(0, 24) : [] };
          store.putCell(cellId, state.cell);
          if (state.tab === "map") renderMap();
          if (state.open) drawMini(state.open);
        })
        .catch(() => {}),
    );
  }
  const need = state.cell.stories.filter((s) => !state.cell.art[s.key]);
  // The first card's picture matters most: draw it on its own so it arrives first.
  const batches = need.length ? [need.slice(0, 1), ...chunk(need.slice(1), 3)] : [];
  for (const batch of batches) {
    jobs.push(
      llm
        .json(illustratePrompt(batch), {})
        .then((r) => {
          if (state.cellId !== cellId) return;
          for (const it of r?.items || []) {
            const svg = cleanSVG(it?.svg);
            if (svg && batch.some((s) => s.key === it.key)) state.cell.art[it.key] = svg;
          }
          store.putCell(cellId, state.cell);
          refreshArt();
        })
        .catch(() => {}),
    );
  }
  await Promise.all(jobs);
  state.enriching = false;
}
const chunk = (a, n) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));

function artFor(s) {
  return state.cell?.art?.[s.key] || store.entry(s.key)?.art || null;
}
// An illustration, or the story's icon large while it's being drawn.
function picture(s, cls) {
  const d = el("div", { class: `pic ${cls || ""}`, "data-art": s.key });
  fillPicture(d, s);
  return d;
}
function fillPicture(d, s) {
  const a = artFor(s);
  const seed = [...s.key].reduce((n, c) => n + c.charCodeAt(0), 0) % 50;
  d.classList.toggle("pending", !a);
  d.replaceChildren(el("img", { src: svgSrc(a ? riso(a, seed) : iconSVG(iconFor(s), INK)), alt: "" }));
}
function refreshArt() {
  document.querySelectorAll("[data-art]").forEach((d) => {
    const s = findStory(d.dataset.art);
    if (s) fillPicture(d, s);
  });
}
function findStory(key) {
  return state.cell?.stories.find((s) => s.key === key) || store.entry(key);
}
const tint = (s) => ERA_TINT[s?.era] || "#f4eee4";
function readMins() {
  return Math.max(1, Math.round((LENGTH_WORDS[store.settings.length] || 380) / 200));
}

// ---------- timeline ----------

function fmtYear(y) {
  if (y <= -1e6) return `${+(-y / 1e6).toFixed(-y >= 1e7 ? 0 : 1)}M YA`;
  if (y <= -10000) return `${Math.round(-y / 1000)}K YA`;
  if (y < 0) return `${-y} BC`;
  return String(y);
}
function timeline(year) {
  if (year == null) return null;
  let span;
  if (year >= 1000) span = 100;
  else {
    const age = 2026 - year;
    span = 10 ** Math.floor(Math.log10(Math.max(age, 10)));
  }
  const start = Math.floor(year / span) * span;
  const end = start + span;
  const pos = Math.min(Math.max((year - start) / span, 0), 1);
  const ticks = [];
  for (let i = 0; i <= 40; i++) ticks.push(el("i", { class: i % 20 === 0 ? "major" : i % 4 === 0 ? "mid" : null, style: `left:${(i / 40) * 100}%` }));
  return el(
    "div",
    { class: "timeline", "aria-label": `Timeline: ${fmtYear(year)}` },
    el("div", { class: "ticks" }, ticks, el("b", { style: `left:${pos * 100}%` })),
    el("div", { class: "years" }, el("span", {}, fmtYear(start)), el("span", {}, fmtYear(start + span / 2)), el("span", {}, fmtYear(end))),
  );
}

// ---------- rendering ----------

function render() {
  $("#placeName").textContent = state.cell?.place || state.place?.label || "Where are you?";
  $("#eraName").textContent = state.era ? ERAS.find((e) => e.id === state.era)?.label : "All of time";
  for (const id of ["nearby", "map", "saved"]) $("#" + id).hidden = id !== state.tab;
  document.querySelectorAll(".tabs button").forEach((b) => (b.dataset.tab === state.tab ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current")));
  document.body.dataset.tab = state.tab;
  $("#topAction").replaceChildren(ui(state.tab === "map" ? "target" : "save"));
  $("#topAction").setAttribute("aria-label", state.tab === "map" ? "Centre on me" : "Save this story");
  if (state.tab === "nearby") renderNearby();
  if (state.tab === "map") renderMap();
  if (state.tab === "saved") renderSaved();
}

function setBg(color) {
  document.body.style.setProperty("--page", color);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", color);
}

function renderNearby() {
  const v = $("#nearby");
  if (!state.place) {
    setBg("#cfe3d8");
    v.replaceChildren(
      el(
        "div",
        { class: "start" },
        picture({ key: "start", era: "early", icon: "ship" }, "start-pic"),
        el("h1", { class: "display" }, "Discover the history under your feet."),
        startControls(),
      ),
    );
    return;
  }
  const list = stories();
  const cards = list.map((s, i) => storyCard(s, i));
  if (state.busy) cards.push(loadingCard());
  else cards.push(moreCard(list.length));
  const strip = el("div", { class: "strip" }, cards);
  v.replaceChildren(strip);
  if (state.error && !state.busy) v.append(el("p", { class: "err floaterr" }, state.error));

  // Track which card is showing; tint the page to match.
  const sync = () => {
    const i = Math.round(strip.scrollLeft / strip.clientWidth);
    state.index = Math.min(i, list.length);
    const s = list[state.index];
    setBg(s ? tint(s) : "#f4eee4");
    syncSave();
  };
  strip.addEventListener("scroll", () => requestAnimationFrame(sync), { passive: true });
  requestAnimationFrame(() => {
    strip.scrollLeft = Math.min(state.index, cards.length - 1) * strip.clientWidth;
    sync();
  });
}

function storyCard(s) {
  const open = () => openStory(s);
  const go = el("button", { class: "go", "aria-label": "Read the story", onclick: open });
  go.append(ui("arrow"));
  return el(
    "article",
    { class: "card", style: `--tint:${tint(s)}` },
    el("button", { class: "card-pic", onclick: open, "aria-label": s.title }, picture(s)),
    timeline(s.year),
    el("button", { class: "card-title display", onclick: open }, s.title),
    el(
      "div",
      { class: "card-meta" },
      el("span", { class: "m" }, ui("pin"), formatDistance(s.distance_m) + (s.distance_m >= 20 ? " away" : "")),
      el("span", { class: "sep" }),
      el("span", { class: "m" }, `${readMins()} min read`),
      go,
    ),
  );
}

function loadingCard() {
  return el(
    "article",
    { class: "card loading", style: "--tint:#f4eee4" },
    el("div", { class: "card-pic" }, el("div", { class: "dig" }, [0, 1, 2, 3].map((i) => el("i", { style: `animation-delay:${i * 0.25}s` })))),
    el("p", { class: "card-title display" }, state.cell.stories.length ? "Finding more…" : "Reading the ground…"),
    el("p", { class: "progress", "data-progress": "" }, state.progress),
  );
}

function moreCard(n) {
  return el(
    "article",
    { class: "card more", style: "--tint:#f4eee4" },
    el("div", { class: "card-pic" }, el("img", { src: svgSrc(iconSVG("rock", INK)), alt: "", class: "moreicon" })),
    el("p", { class: "card-title display" }, n ? "There's more down there." : "Nothing yet."),
    el("button", { class: "pill dark", onclick: () => hunt() }, n ? "Dig deeper" : "Find stories here"),
  );
}

function startControls() {
  const gps = el("button", { class: "pill dark wide", type: "button", onclick: () => locate(true) });
  gps.append(ui("nav"), document.createTextNode("Use my location"));
  const input = el("input", { type: "text", placeholder: "Or type an address", autocomplete: "street-address", "aria-label": "Address" });
  const err = el("p", { class: "err", hidden: true, id: "startErr" });
  const btn = el("button", { type: "submit", class: "pill" }, "Go");
  const form = el("form", { class: "addr" }, input, btn);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    goTo(input.value, err, btn);
  });
  return el("div", { class: "startctl" }, gps, form, err);
}

async function goTo(text, errEl, btn) {
  const v = String(text || "").trim();
  if (!v) return;
  const label = btn.textContent;
  btn.disabled = true;
  btn.textContent = "…";
  errEl.hidden = true;
  try {
    const p = await geocode(v);
    if (!p) throw new Error("Couldn't find that place. Try adding the town.");
    closeSheets();
    setPlace(p);
  } catch (x) {
    showErr(errEl, x?.code ? llm.describeError(x) : x.message);
  } finally {
    btn.disabled = false;
    btn.textContent = label;
  }
}
function showErr(n, msg) {
  n.textContent = msg;
  n.hidden = false;
}

// ---------- top bar ----------

function currentStory() {
  if (state.open) return state.open;
  if (state.tab === "nearby") return stories()[state.index];
  return null;
}
function syncSave() {
  const s = currentStory();
  const b = $("#topAction");
  if (state.tab === "map") return;
  b.classList.toggle("on", !!s && store.isSaved(s.key));
  b.disabled = !s;
}
function topAction() {
  if (state.tab === "map") return renderMap();
  const s = currentStory();
  if (!s) return;
  const on = store.toggleSaved({ ...pick(s), art: artFor(s) });
  toast(on ? "Saved" : "Removed from Saved");
  syncSave();
}

// ---------- tabs ----------

function setTab(tab) {
  state.tab = tab;
  render();
  window.scrollTo(0, 0);
}

// ---------- map ----------

function renderMap() {
  setBg("#f4eee4");
  const host = $("#bigMap");
  if (!state.place) {
    host.replaceChildren(el("p", { class: "muted pad" }, "Choose a place first."));
    $("#mapSheet").hidden = true;
    return;
  }
  bigMap?.destroy();
  const list = stories();
  bigMap = drawMap(host, { here: state.place, stories: list, features: state.cell.map?.features || [], era: state.era || "recent", onPick: (s) => showSheet(s || list[0]) });
  showSheet(list[0]);
}

function showSheet(s) {
  const sh = $("#mapSheet");
  if (!s) return (sh.hidden = true);
  bigMap?.select(s);
  const go = el("button", { class: "go", "aria-label": "Read the story", onclick: () => openStory(s) });
  go.append(ui("arrow"));
  const icon = el("img", { class: "sheet-icon", src: svgSrc(iconSVG(iconFor(s), INK)), alt: "" });
  sh.replaceChildren(
    el("div", { class: "handle" }),
    el("p", { class: "kicker" }, [s.when ? String(s.year && s.year > 0 ? s.year : s.when) : null, formatDistance(s.distance_m) + (s.distance_m >= 20 ? " away" : "")].filter(Boolean).join("  •  ")),
    el("div", { class: "sheet-row" }, icon, el("button", { class: "sheet-title display", onclick: () => openStory(s) }, s.title), go),
  );
  sh.hidden = false;
}

// ---------- reader ----------

function pick(s) {
  const { key, title, dek, fact, kind, era, when, year, icon, where, lat, lon, radius_m, distance_m, power, notes, sources } = s;
  return { key, title, dek, fact, kind, era, when, year, icon, where, lat, lon, radius_m, distance_m, power, notes, sources, place: state.cell?.place || s.place };
}

let writeCtl = null;
let chatCtl = null;
let miniMap = null;
let currentText = "";
let spokenUpTo = 0;
let listening = false;

function openStory(s) {
  speaker.stop();
  writeCtl?.abort();
  chatCtl?.abort();
  setListening(false);
  state.open = s;
  const prev = store.entry(s.key);
  store.record({ ...pick(s), art: artFor(s), place: prev?.place || state.cell?.place, openedAt: Date.now() });

  const r = $("#reader");
  const back = el("button", { class: "iconbtn", "aria-label": "Back", onclick: closeReader });
  back.append(ui("back"));
  const save = el("button", { class: `iconbtn${store.isSaved(s.key) ? " on" : ""}`, "aria-label": "Save" });
  save.append(ui("save"));
  save.addEventListener("click", () => {
    const on = store.toggleSaved({ ...pick(s), art: artFor(s) });
    save.classList.toggle("on", on);
    toast(on ? "Saved" : "Removed from Saved");
  });
  const play = el("button", { class: "play", id: "playBtn", "aria-label": "Listen", onclick: () => toggleListen(s) });
  play.append(ui("play"));
  const words = (prev?.text || "").split(/\s+/).length || LENGTH_WORDS[store.settings.length];
  const secs = Math.round((words / 155) * 60);

  r.replaceChildren(
    el("header", { class: "top" }, back, el("p", { class: "wordmark display" }, "Deep Time"), save),
    el(
      "div",
      { class: "read" },
      el("div", { class: "hero", style: `--tint:${tint(s)}` }, picture(s)),
      el(
        "div",
        { class: "inner" },
        el("p", { class: "kicker" }, [s.year && s.year > 0 ? s.year : s.when, s.where].filter(Boolean).map(String).join("  •  ").toUpperCase()),
        el("h1", { class: "display" }, s.title),
        el("div", { class: "listen" }, play, el("span", { class: "lbl" }, "Listen"), el("span", { class: "dur", id: "dur" }, `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`), wave(s.key)),
        el("div", { class: "body", id: "body" }),
        el(
          "div",
          { class: "there" },
          el("div", { class: "minimap", id: "minimap" }),
          el(
            "div",
            { class: "row" },
            s.lat != null ? el("a", { class: "pill dark", href: directionsUrl(s), target: "_blank", rel: "noopener" }, ui("walk"), `Walk there · ${formatDistance(s.distance_m)}`) : null,
            el("button", { class: "pill", onclick: () => share(s) }, ui("share"), "Share"),
          ),
        ),
        el("section", { class: "chat", id: "chat" }),
        s.sources?.length ? el("details", { class: "sources" }, el("summary", {}, "Sources"), el("ul", {}, s.sources.map((x) => el("li", {}, el("a", { href: x.url, target: "_blank", rel: "noopener" }, x.title || x.url))))) : null,
      ),
    ),
  );
  r.hidden = false;
  r.scrollTop = 0;
  document.body.classList.add("reading");
  drawMini(s);
  renderChat(s);
  if (prev?.text) renderBody(prev.text, false);
  else writeStory(s);
}

function closeReader() {
  speaker.stop();
  setListening(false);
  writeCtl?.abort();
  chatCtl?.abort();
  miniMap?.destroy();
  state.open = null;
  $("#reader").hidden = true;
  document.body.classList.remove("reading");
  render();
}

function wave(key) {
  let h = [...key].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);
  const bars = [];
  for (let i = 0; i < 34; i++) {
    h = (h * 1103515245 + 12345) >>> 0;
    const v = 0.2 + ((h >>> 16) % 100) / 125;
    bars.push(el("i", { style: `height:${Math.round(v * 100)}%;animation-delay:${(i % 7) * 0.09}s` }));
  }
  return el("span", { class: "wave", id: "wave" }, bars);
}

function drawMini(s) {
  const host = $("#minimap");
  if (!host) return;
  if (s.lat == null) return (host.hidden = true);
  miniMap?.destroy();
  miniMap = drawMap(host, { here: state.place, stories: [s], features: state.cell?.map?.features || [], era: "recent", focus: s, compact: true });
}

// Quick version first, then "## " sections.
function renderBody(text, writing) {
  const body = $("#body");
  if (!body) return;
  const parts = text.split(/\n(?=##\s)/);
  const kids = [];
  const paras = (t) => t.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  paras(parts[0]).forEach((p) => kids.push(el("p", { class: "quick" }, p)));
  for (const sec of parts.slice(1)) {
    const [head, ...rest] = sec.split("\n");
    kids.push(el("h2", { class: "display" }, head.replace(/^##\s*/, "")));
    paras(rest.join("\n")).forEach((p) => kids.push(el("p", {}, p)));
  }
  if (writing) kids.push(el("span", { class: "writing" }));
  body.replaceChildren(...kids);
}
const plain = (t) => t.replace(/^##\s*/gm, "");

async function writeStory(s) {
  writeCtl = new AbortController();
  const ctl = writeCtl;
  currentText = "";
  spokenUpTo = 0;
  renderBody("", true);
  try {
    const text = await llm.text(writePrompt({ story: s, placeLabel: state.cell?.place || state.place?.label, length: store.settings.length }), {
      signal: ctl.signal,
      onText: (t) => {
        if (ctl.signal.aborted || state.open !== s) return;
        currentText = t;
        renderBody(t, true);
        if (listening) speakNew(false);
      },
    });
    if (state.open !== s) return;
    currentText = text.trim();
    renderBody(currentText, false);
    store.record({ ...pick(s), text: currentText });
    const secs = Math.round((currentText.split(/\s+/).length / 155) * 60);
    const d = $("#dur");
    if (d) d.textContent = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;
    if (listening) speakNew(true);
  } catch (err) {
    if (err?.code === "cancelled" || ctl.signal.aborted) return;
    $("#body")?.append(el("p", { class: "err" }, llm.describeError(err)), el("button", { class: "pill", onclick: () => writeStory(s) }, "Try again"));
  }
}

function speakNew(final) {
  const t = plain(currentText);
  const cut = final ? t.length : Math.max(t.lastIndexOf(". "), t.lastIndexOf(".\n"), t.lastIndexOf("” "));
  if (cut > spokenUpTo) {
    speaker.queue(t.slice(spokenUpTo, cut + 1));
    spokenUpTo = cut + 1;
  }
  if (final) speaker.onDone(() => setListening(false));
}
function setListening(on) {
  listening = on;
  const b = $("#playBtn");
  if (b) b.replaceChildren(ui(on ? "pause" : "play"));
  $("#wave")?.classList.toggle("on", on);
}
function toggleListen(s) {
  if (listening) {
    speaker.stop();
    return setListening(false);
  }
  speaker.unlock();
  setListening(true);
  const done = store.entry(s.key)?.text;
  if (done) {
    currentText = done;
    spokenUpTo = 0;
    speakNew(true);
  } else speakNew(false);
}

// ---------- chat ----------

const SUGGEST = ["What happened next?", "Who were they?", "What can I still see here?"];

function renderChat(s) {
  const box = $("#chat");
  const turns = store.entry(s.key)?.chat || [];
  const log = el("div", { id: "chatlog" }, turns.map((t) => el("p", { class: `msg ${t.role === "user" ? "me" : "ai"}` }, t.content)));
  const input = el("input", { type: "text", placeholder: "Ask anything about this", "aria-label": "Ask a question" });
  const send = el("button", { type: "submit", class: "go", "aria-label": "Ask" });
  send.append(ui("arrow"));
  const form = el("form", { class: "addr ask" }, input, send);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    ask(s, input.value, input, send);
  });
  const chips = el("div", { class: "chips" }, SUGGEST.map((q) => el("button", { type: "button", onclick: () => ask(s, q, input, send) }, q)));
  box.replaceChildren(el("h2", { class: "display" }, "Curious?"), log, turns.length ? null : chips, form);
}

async function ask(s, q, input, send) {
  q = String(q || "").trim();
  if (!q) return;
  const prev = store.entry(s.key)?.chat || [];
  $("#chat .chips")?.remove();
  const log = $("#chatlog");
  log.append(el("p", { class: "msg me" }, q));
  const out = el("p", { class: "msg ai muted" }, "Thinking…");
  log.append(out);
  input.value = "";
  send.disabled = true;
  chatCtl = new AbortController();
  const turns = [{ role: "user", content: chatIntro(s, store.entry(s.key)?.text || currentText) }, { role: "assistant", content: "Ask me anything about it." }, ...prev.slice(-10), { role: "user", content: q }];
  try {
    const a = await llm.chat(turns, {
      signal: chatCtl.signal,
      onText: (t) => {
        out.classList.remove("muted");
        out.textContent = t;
      },
    });
    out.textContent = a;
    store.record({ ...pick(s), chat: [...prev, { role: "user", content: q }, { role: "assistant", content: a }] });
  } catch (err) {
    if (err?.code === "cancelled") return;
    out.textContent = llm.describeError(err);
  } finally {
    send.disabled = false;
  }
}

// ---------- saved ----------

function renderSaved() {
  setBg("#f4eee4");
  const v = $("#saved");
  const j = store.journal;
  const saved = j.filter((e) => e.saved).sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
  const read = j.filter((e) => e.text && !e.saved).slice(0, 12);
  const s = store.settings;
  const item = (e) =>
    el(
      "button",
      { class: "item", onclick: () => openStory(e) },
      el("div", { class: "thumb", style: `--tint:${tint(e)}` }, picture(e)),
      el("div", {}, el("p", { class: "kicker" }, [e.year && e.year > 0 ? e.year : e.when, formatDistance(e.distance_m)].filter(Boolean).map(String).join("  •  ").toUpperCase()), el("p", { class: "item-title display" }, e.title)),
    );
  const seg = el(
    "div",
    { class: "seg" },
    [["short", "Short"], ["standard", "Medium"], ["long", "Long"]].map(([k, label]) =>
      el("button", { "aria-pressed": String(k === s.length), onclick: (e) => {
        store.saveSettings({ length: k });
        [...seg.children].forEach((b) => b.setAttribute("aria-pressed", String(b === e.currentTarget)));
      } }, label),
    ),
  );
  v.replaceChildren(...[
    el("h2", { class: "display sec" }, "Saved"),
    saved.length ? el("div", { class: "items" }, saved.map(item)) : el("p", { class: "muted" }, "Tap the bookmark on any story to keep it here."),
    read.length ? el("h2", { class: "display sec" }, "Recently read") : null,
    read.length ? el("div", { class: "items" }, read.map(item)) : null,
    el("div", { class: "setting" }, el("span", {}, "Story length"), seg),
  ].filter(Boolean));
}

// ---------- sheets ----------

function openPlaceSheet() {
  $("#placeErr").hidden = true;
  $("#placeInput").value = "";
  const cells = Object.values(store.allCells());
  $("#recentPlaces").replaceChildren(
    ...(cells.length
      ? [el("div", { class: "recent" }, cells.slice(-6).reverse().map((c) => el("button", { onclick: () => {
          closeSheets();
          setPlace({ lat: c.lat, lon: c.lon, label: c.place });
        } }, ui("pin"), c.place)))]
      : []),
  );
  $("#placeSheet").hidden = false;
}

function openEraSheet() {
  const list = $("#eraList");
  const all = [{ id: null, label: "All of time", hint: "the best stories, from any era" }, ...ERAS];
  list.replaceChildren(
    ...all.map((e) =>
      el("button", { class: `era${state.era === e.id ? " on" : ""}`, style: `--tint:${ERA_TINT[e.id] || "#f4eee4"}`, onclick: () => {
        closeSheets();
        chooseEra(e.id);
      } }, el("span", { class: "dot" }), el("span", {}, el("b", {}, e.label), el("small", {}, e.hint))),
    ),
  );
  $("#eraSheet").hidden = false;
}

function chooseEra(id) {
  state.era = id;
  state.index = 0;
  state.error = "";
  render();
  if (state.place && id && !stories(id).length && !state.busy) hunt(id);
}

function closeSheets() {
  document.querySelectorAll(".sheet").forEach((s) => (s.hidden = true));
}
function wireSheets() {
  document.querySelectorAll(".sheet").forEach((sh) => sh.addEventListener("click", (e) => e.target === sh && closeSheets()));
  document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", closeSheets));
  $("#useGps").addEventListener("click", () => locate(true));
  $("#placeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    goTo($("#placeInput").value, $("#placeErr"), $("#placeForm button"));
  });
}

// ---------- share, toast ----------

async function share(s) {
  const entry = store.entry(s.key);
  const text = [s.title, "", s.dek, "", [s.when, s.where].filter(Boolean).join(" · "), "", "Found with Deep Time"].join("\n");
  if (navigator.share) {
    try {
      return await navigator.share({ title: s.title, text });
    } catch (e) {
      if (e?.name === "AbortError") return;
    }
  }
  try {
    await navigator.clipboard.writeText(entry?.text ? `${text}\n\n${plain(entry.text)}` : text);
    toast("Copied. Paste it anywhere.");
  } catch {
    toast("Couldn't copy here");
  }
}

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (t.hidden = true), 2000);
}

boot();
