// Deep Time: the history under your feet, told like the best narrative history.
import { store, storyKey } from "./store.js";
import * as llm from "./llm.js";
import { getGPS, labelFor, geocode, distanceM, formatDistance, directionsUrl } from "./place.js";
import { ERAS, huntPrompt, writePrompt, chatIntro, mapPrompt, parseHunt } from "./prompts.js";
import { drawMap } from "./map.js";
import { speaker } from "./speech.js";

// ---------- tiny DOM helpers ----------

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
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else if (k === "href") {
      const u = safeUrl(v);
      if (u) n.setAttribute("href", u);
    } else n.setAttribute(k, v === true ? "" : v);
  }
  for (const k of kids.flat()) if (k != null && k !== false) n.append(k.nodeType ? k : document.createTextNode(String(k)));
  return n;
}
const ICON = {
  save: '<svg viewBox="0 0 24 24"><path d="M6.5 3.5h11v17L12 16.5l-5.5 4v-17Z"/></svg>',
  share: '<svg viewBox="0 0 24 24"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 12v7.5h14V12"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10-6.5-10-6.5Z" fill="currentColor"/></svg>',
  stop: '<svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1.5" fill="currentColor"/></svg>',
  walk: '<svg viewBox="0 0 24 24"><circle cx="13" cy="4.5" r="1.8"/><path d="M10 21l2.5-6.5L15 17v4M9 12l2-4.5 3.5 1L16 12l2.5 1M11 7.5 8.5 9 7 12.5"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21Z"/><circle cx="12" cy="10" r="2.3"/></svg>',
  send: '<svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg>',
};
const icon = (name) => {
  const s = document.createElement("span");
  s.innerHTML = ICON[name]; // fixed markup from this file only
  return s.firstChild;
};

// ---------- state ----------

const state = {
  place: null, // {lat, lon, label}
  cellId: null,
  cell: null, // {place, stories, art, map, ts}
  era: null, // null = all eras
  tab: "today",
  busy: false,
  progress: "",
  error: "",
  open: null, // story in the reader
  enriching: false,
};
let bigMap = null;

// ---------- boot ----------

function boot() {
  renderEras();
  document.querySelectorAll(".tabbar button").forEach((b) => b.addEventListener("click", () => setTab(b.dataset.tab)));
  $("#placeBtn").addEventListener("click", openPlaceSheet);
  // Tab bar shrinks while scrolling down and expands again on the way up.
  let lastY = 0;
  addEventListener("scroll", () => {
    const y = scrollY;
    document.body.classList.toggle("scrolled", y > 24);
    document.body.classList.toggle("shrink", y > lastY && y > 80);
    lastY = y;
  }, { passive: true });
  wirePlaceSheet();

  const known = store.place;
  if (known) return setPlace(known);
  renderToday();
  // Try GPS straight away; if it isn't available (as inside a Claude
  // artifact) the start screen with the address field is already showing.
  locate(true);
}

async function locate(quiet) {
  if (!quiet) toast("Finding you…");
  try {
    const point = await getGPS();
    closeSheet();
    const label = await labelFor(point);
    setPlace({ ...point, label: label || "Where you are" });
  } catch {
    if (!quiet) {
      $("#placeErr").textContent = "Location isn't available here. Type an address instead.";
      $("#placeErr").hidden = false;
      $("#placeInput").focus();
    }
  }
}

function setPlace(place) {
  store.place = place;
  state.place = place;
  state.cellId = store.cellId(place.lat, place.lon);
  state.cell = store.getCell(state.cellId) || { place: place.label, lat: place.lat, lon: place.lon, stories: [], art: {}, map: null };
  state.open = null;
  bigMap = null;
  render();
  if (!state.cell.stories.length) hunt();
  else enrich();
}

// ---------- finding stories ----------

function stories(era = state.era) {
  return (state.cell?.stories || [])
    .filter((s) => !era || s.era === era)
    .sort((a, b) => b.power - a.power || (a.distance_m ?? 1e9) - (b.distance_m ?? 1e9));
}

async function hunt(era = state.era) {
  if (state.busy || !state.place) return;
  state.busy = true;
  state.error = "";
  const steps = [
    "Reading the ground under your feet…",
    "Searching archives and old newspapers…",
    "Following the trail further back…",
    "Checking the sources against each other…",
    "Choosing the stories worth telling…",
  ];
  let i = 0;
  setProgress(steps[0]);
  const timer = setInterval(() => setProgress(steps[Math.min(++i, steps.length - 1)]), 11000);
  try {
    const text = await llm.text(
      huntPrompt({ point: state.place, label: state.place.label, era, exclude: (state.cell.stories || []).map((s) => s.title) }),
      { webSearch: true },
    );
    const found = parseHunt(text);
    const known = new Set(state.cell.stories.map((s) => s.key));
    const fresh = found.stories
      .map((s) => ({
        ...s,
        key: storyKey(s),
        distance_m: s.lat != null ? Math.round(distanceM(state.place, s)) : s.distance_m,
      }))
      .filter((s) => s.key && !known.has(s.key));
    state.cell = { ...state.cell, place: state.cell.place || found.place || state.place.label, stories: [...state.cell.stories, ...fresh], ts: Date.now() };
    store.putCell(state.cellId, state.cell);
    if (!fresh.length) state.error = era ? "Nothing in this era cleared the bar here. Try another era." : "No new stories cleared the bar this time.";
  } catch (err) {
    state.error = llm.describeError(err);
  } finally {
    clearInterval(timer);
    state.busy = false;
    setProgress("");
    render();
    enrich();
  }
}

// Thumbnails and the map sketch, in the background.
async function enrich() {
  if (state.enriching || !state.cell?.stories.length) return;
  state.enriching = true;
  const cellId = state.cellId;
  const jobs = [];
  if (!state.cell.map) {
    const far = Math.max(...state.cell.stories.map((s) => (s.distance_m || 0) + (s.radius_m || 0)), 1500);
    const radiusKm = Math.min(Math.max(Math.round(far / 1000) + 1, 2), 40);
    jobs.push(
      llm
        .json(mapPrompt({ point: state.place, label: state.place.label, radiusKm }), { cacheHours: 24 })
        .then((m) => {
          if (state.cellId !== cellId) return;
          state.cell.map = { features: Array.isArray(m?.features) ? m.features.slice(0, 20) : [] };
          store.putCell(cellId, state.cell);
          refreshMaps();
          refreshThumbs();
        })
        .catch(() => {}),
    );
  }
  await Promise.all(jobs);
  state.enriching = false;
}

// Thumbnails are small locator maps of where each story happened (photos
// can't be loaded inside an artifact).
function thumb(s, cls = "thumb") {
  const d = el("div", { class: cls, "data-thumb": s.key });
  requestAnimationFrame(() => drawThumb(d, s));
  return d;
}
function drawThumb(d, s) {
  if (!d.isConnected) return;
  if (s.lat == null) return d.classList.add("nomap");
  drawMap(d, { here: null, stories: [s], features: state.cell?.map?.features || [], era: s.era, focus: s, compact: true, thumb: true });
}
function refreshThumbs() {
  document.querySelectorAll("[data-thumb]").forEach((d) => {
    const s = findStory(d.dataset.thumb);
    if (s) drawThumb(d, s);
  });
}
function findStory(key) {
  return state.cell?.stories.find((s) => s.key === key) || store.entry(key);
}

// ---------- rendering ----------

function render() {
  renderToday();
  if (state.tab === "mapView") renderMap();
  if (state.tab === "saved") renderSaved();
}

function setProgress(text) {
  state.progress = text;
  const p = $("#progress");
  if (p) p.lastChild.textContent = text;
  else if (state.tab === "today") renderToday();
}

function kicker(s) {
  const era = ERAS.find((e) => e.id === s.era)?.label;
  return s.when || era || "";
}
function metaLine(s) {
  return [formatDistance(s.distance_m), s.where].filter(Boolean).join(" · ");
}

// The ••• button: a small glass menu with Save and Share, as in Apple News.
function moreBtn(s) {
  const b = el("button", { class: "more-btn", "aria-label": "More", "aria-haspopup": "menu" }, "•••");
  b.addEventListener("click", (e) => {
    e.stopPropagation();
    openMenu(b, s);
  });
  return b;
}

function openMenu(anchor, s) {
  closeMenu();
  const saved = store.isSaved(s.key);
  const item = (label, iconName, fn) => {
    const b = el("button", { role: "menuitem", onclick: () => {
      closeMenu();
      fn();
    } }, el("span", {}, label));
    b.append(icon(iconName));
    return b;
  };
  const menu = el(
    "div",
    { class: "menu glass", role: "menu", id: "menu" },
    item(saved ? "Remove from Saved" : "Save Story", "save", () => {
      const on = store.toggleSaved(pick(s));
      toast(on ? "Saved" : "Removed from Saved");
      if (state.tab === "saved") renderSaved();
    }),
    item("Share Story", "share", () => share(s)),
    s.lat != null ? item("Directions", "walk", () => window.open(directionsUrl(s), "_blank", "noopener")) : null,
  );
  document.body.append(menu);
  const r = anchor.getBoundingClientRect();
  const mw = menu.offsetWidth;
  const mh = menu.offsetHeight;
  const below = r.bottom + 8 + mh < innerHeight - 90;
  menu.style.left = Math.max(12, Math.min(innerWidth - mw - 12, r.right - mw)) + "px";
  menu.style.top = (below ? r.bottom + 6 : r.top - mh - 6) + "px";
  setTimeout(() => document.addEventListener("click", closeMenu, { once: true }), 0);
}
function closeMenu() {
  document.getElementById("menu")?.remove();
}

function renderToday() {
  const v = $("#today");
  if (!state.place) {
    v.replaceChildren(el("div", { class: "start" }, el("h1", {}, "Discover the history under your feet."), startControls()));
    return;
  }
  const list = stories();
  const kids = [
    el("div", { class: "sechead" }, el("h2", {}, state.era ? ERAS.find((e) => e.id === state.era)?.label : "Right Here"), el("p", {}, state.cell?.place || state.place.label)),
  ];
  if (state.busy) kids.push(el("div", { class: "progress", id: "progress" }, el("span", { class: "spin" }), el("span", {}, state.progress)));
  if (state.error && !state.busy) kids.push(el("p", { class: "err" }, state.error));

  if (!list.length && state.busy) {
    kids.push(el("div", { class: "card" }, el("div", { class: "skel hero" }), el("div", { class: "pad" }, el("div", { class: "skel line s" }), el("div", { class: "skel line" }), el("div", { class: "skel line" }))));
    kids.push(el("div", { class: "card" }, [0, 1, 2].map(() => el("div", { class: "pad", style: "display:grid;grid-template-columns:1fr 84px;gap:12px" }, el("div", {}, el("div", { class: "skel line s" }), el("div", { class: "skel line" })), el("div", { class: "skel", style: "height:84px" })))));
  }
  if (!list.length && !state.busy) {
    kids.push(el("button", { class: "primary wide", style: "margin-top:12px", onclick: () => hunt() }, state.era ? `Find stories from ${ERAS.find((e) => e.id === state.era)?.label}` : "Find stories here"));
  }
  if (list.length) {
    const [top, ...rest] = list;
    kids.push(
      el(
        "div",
        { class: "card feature" },
        el("button", { class: "open", onclick: () => openStory(top) }, thumb(top, "hero"), el("div", { class: "pad" }, el("p", { class: "kicker" }, kicker(top)), el("h3", {}, top.title), top.dek ? el("p", { class: "dek" }, top.dek) : null)),
        el("div", { class: "foot" }, el("span", {}, metaLine(top)), moreBtn(top)),
      ),
    );
    if (rest.length) kids.push(el("div", { class: "card" }, rest.map(row)));
    if (!state.busy) kids.push(el("button", { class: "secondary wide", style: "margin-top:16px", onclick: () => hunt() }, "More Stories"));
  }
  v.replaceChildren(...kids);
}

function row(s) {
  return el(
    "div",
    { class: `row${store.isRead(s.key) ? " read" : ""}` },
    el("button", { class: "open", onclick: () => openStory(s) }, el("div", {}, el("p", { class: "kicker" }, kicker(s)), el("h3", {}, s.title)), thumb(s)),
    el("div", { class: "foot" }, el("span", {}, metaLine(s)), moreBtn(s)),
  );
}

function startControls() {
  const wrap = el("div", {});
  const gps = el("button", { class: "primary wide", type: "button", onclick: () => locate(false) });
  gps.append(icon("pin"), document.createTextNode("Use my location"));
  const input = el("input", { type: "text", placeholder: "Or type an address", autocomplete: "street-address", "aria-label": "Address" });
  const err = el("p", { class: "err", hidden: true });
  const form = el("form", { class: "placeform" }, input, el("button", { type: "submit" }, "Go"));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    goTo(input.value, err, form.querySelector("button"));
  });
  wrap.append(gps, form, err);
  return wrap;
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
    closeSheet();
    setPlace(p);
  } catch (x) {
    errEl.textContent = x?.code ? llm.describeError(x) : x.message;
    errEl.hidden = false;
  } finally {
    btn.disabled = false;
    btn.textContent = label;
  }
}

// ---------- eras ----------

function renderEras() {
  const nav = $("#eras");
  const all = [{ id: null, label: "All eras" }, ...ERAS];
  nav.replaceChildren(
    ...all.map((e) =>
      el("button", { "aria-pressed": String(state.era === e.id), onclick: () => chooseEra(e.id) }, e.label),
    ),
  );
}

function chooseEra(id) {
  state.era = id;
  state.error = "";
  [...$("#eras").children].forEach((b, i) => b.setAttribute("aria-pressed", String((i === 0 ? null : ERAS[i - 1].id) === id)));
  if (bigMap) bigMap.setEra(id || "recent");
  render();
  if (state.place && id && !stories(id).length && !state.busy) hunt(id);
}

// ---------- tabs ----------

function setTab(tab) {
  state.tab = tab;
  document.querySelectorAll(".tabbar button").forEach((b) => (b.dataset.tab === tab ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current")));
  for (const id of ["today", "mapView", "saved"]) $("#" + id).hidden = id !== tab;
  if (tab === "today") renderToday();
  if (tab === "mapView") renderMap();
  if (tab === "saved") renderSaved();
  window.scrollTo(0, 0);
}

// ---------- map ----------

function renderMap() {
  const host = $("#bigMap");
  $("#mapCard").hidden = true;
  if (!state.place) {
    host.replaceChildren(el("p", { class: "muted", style: "padding:20px" }, "Choose a place first."));
    return;
  }
  bigMap?.destroy();
  bigMap = drawMap(host, {
    here: state.place,
    stories: stories(),
    features: state.cell.map?.features || [],
    era: state.era || "recent",
    onPick: showMapCard,
  });
  // The map runs full-bleed under the glass era bar; keep its label clear of it.
  const hud = host.querySelector(".map-hud");
  if (hud) hud.style.top = Math.round($("#eras").getBoundingClientRect().bottom + 6) + "px";
}

function refreshMaps() {
  if (state.tab === "mapView") renderMap();
  if (state.tab === "today") renderToday();
  if (state.open) drawMini(state.open);
}

function showMapCard(s) {
  const card = $("#mapCard");
  bigMap?.select(s);
  if (!s) return (card.hidden = true);
  const dir = el("a", { class: "secondary", href: directionsUrl(s), target: "_blank", rel: "noopener" });
  dir.append(icon("walk"), document.createTextNode("Directions"));
  card.replaceChildren(
    thumb(s),
    el(
      "div",
      {},
      el("p", { class: "kicker" }, kicker(s)),
      el("h3", {}, s.title),
      el("div", { class: "btns" }, el("button", { class: "primary", onclick: () => openStory(s) }, "Read"), s.lat != null ? dir : null),
    ),
  );
  card.hidden = false;
}

// ---------- reader ----------

function pick(s) {
  const { key, title, dek, fact, kind, era, when, where, lat, lon, radius_m, distance_m, power, notes, sources } = s;
  return { key, title, dek, fact, kind, era, when, where, lat, lon, radius_m, distance_m, power, notes, sources, place: state.cell?.place || s.place };
}

let writeCtl = null;
let chatCtl = null;
let miniMap = null;

function openStory(s) {
  speaker.stop();
  writeCtl?.abort();
  chatCtl?.abort();
  state.open = s;
  const prev = store.entry(s.key);
  store.record({ ...pick(s), place: prev?.place || state.cell?.place, openedAt: Date.now() });

  const r = $("#reader");
  const back = el("button", { class: "circle glass", "aria-label": "Back", onclick: closeReader });
  back.append(icon("back"));
  const shareB = el("button", { class: "circle glass", "aria-label": "Share", onclick: () => share(s) });
  shareB.append(icon("share"));
  const saveB = el("button", { class: "circle glass", "aria-label": "Save", "aria-pressed": String(store.isSaved(s.key)) });
  saveB.append(icon("save"));
  saveB.addEventListener("click", () => {
    const on = store.toggleSaved(pick(s));
    saveB.setAttribute("aria-pressed", String(on));
    toast(on ? "Saved" : "Removed from Saved");
  });
  const listen = el("button", { class: "primary", id: "listenBtn" });
  listen.append(icon("play"), document.createTextNode("Listen"));
  listen.addEventListener("click", () => toggleListen(s));
  const dir = s.lat != null ? el("a", { class: "secondary", href: directionsUrl(s), target: "_blank", rel: "noopener" }) : null;
  dir?.append(icon("walk"), document.createTextNode("Take me there"));

  const body = el("div", { class: "body", id: "body" });
  const chatBox = el("section", { class: "chat", id: "chat" });
  r.replaceChildren(
    el("div", { class: "bar" }, back, el("div", { class: "barright" }, saveB, shareB)),
    el(
      "div",
      { class: "inner" },
      el("div", { class: "minimap", id: "minimap" }),
      el("p", { class: "kicker" }, [kicker(s), metaLine(s)].filter(Boolean).join(" · ")),
      el("h1", {}, s.title),
      el("p", { class: "dek" }, s.dek),
      el("div", { class: "actions" }, listen, dir),
      body,
      s.sources?.length
        ? el("details", { class: "sources" }, el("summary", {}, `Sources (${s.sources.length})`), el("ul", {}, s.sources.map((x) => el("li", {}, el("a", { href: x.url, target: "_blank", rel: "noopener" }, x.title || x.url)))))
        : null,
      chatBox,
    ),
  );
  r.hidden = false;
  r.scrollTop = 0;
  document.body.style.overflow = "hidden";
  drawMini(s);
  renderChat(s);

  const text = prev?.text;
  if (text) renderBody(text, false);
  else writeStory(s);
}

function closeReader() {
  speaker.stop();
  writeCtl?.abort();
  chatCtl?.abort();
  miniMap?.destroy();
  state.open = null;
  $("#reader").hidden = true;
  document.body.style.overflow = "";
  render();
}

function drawMini(s) {
  const host = $("#minimap");
  if (!host || s.lat == null) return host && (host.hidden = true);
  miniMap?.destroy();
  miniMap = drawMap(host, { here: state.place, stories: [s], features: state.cell?.map?.features || [], era: s.era, focus: s, compact: true });
}

function renderBody(text, writing) {
  const body = $("#body");
  if (!body) return;
  const paras = text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  body.replaceChildren(...paras.map((p, i) => el("p", { class: writing && i === paras.length - 1 ? "writing" : null }, p)));
  if (writing && !paras.length) body.replaceChildren(el("p", { class: "writing muted" }, ""));
}

let spokenUpTo = 0;
let listening = false;
let currentText = "";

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
    if (listening) speakNew(true);
  } catch (err) {
    if (err?.code === "cancelled" || ctl.signal.aborted) return;
    const body = $("#body");
    body?.append(el("p", { class: "err" }, llm.describeError(err)), el("button", { class: "secondary", onclick: () => writeStory(s) }, "Try again"));
  }
}

function speakNew(final) {
  const t = currentText;
  const cut = final ? t.length : Math.max(t.lastIndexOf(". ", t.length), t.lastIndexOf(".\n"), t.lastIndexOf("” "));
  if (cut > spokenUpTo) {
    speaker.queue(t.slice(spokenUpTo, cut + 1));
    spokenUpTo = cut + 1;
  }
  if (final) speaker.onDone(() => setListening(false));
}

function setListening(on) {
  listening = on;
  const b = $("#listenBtn");
  if (!b) return;
  b.replaceChildren(icon(on ? "stop" : "play"), document.createTextNode(on ? "Stop" : "Listen"));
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

const SUGGEST = ["What happened next?", "Who were these people?", "What can I still see here?", "Why did it matter?"];

function renderChat(s) {
  const box = $("#chat");
  const turns = store.entry(s.key)?.chat || [];
  const log = el("div", { id: "chatlog" }, turns.map((t) => el("div", { class: `msg ${t.role === "user" ? "me" : "ai"}` }, t.content)));
  const input = el("input", { type: "text", placeholder: "Ask anything about this story", "aria-label": "Ask a question" });
  const send = el("button", { type: "submit", "aria-label": "Send" }, "Ask");
  const form = el("form", { class: "placeform" }, input, send);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    ask(s, input.value, input, send);
  });
  const chips = el("div", { class: "chips" }, SUGGEST.map((q) => el("button", { type: "button", onclick: () => ask(s, q, input, send) }, q)));
  box.replaceChildren(el("h2", {}, "Ask about this story"), log, turns.length ? null : chips, form);
}

async function ask(s, q, input, send) {
  q = String(q || "").trim();
  if (!q) return;
  const prev = store.entry(s.key)?.chat || [];
  const log = $("#chatlog");
  $("#chat .chips")?.remove();
  log.append(el("div", { class: "msg me" }, q));
  const out = el("div", { class: "msg ai muted" }, "Thinking…");
  log.append(out);
  input.value = "";
  send.disabled = true;
  chatCtl = new AbortController();
  const turns = [
    { role: "user", content: chatIntro(s, store.entry(s.key)?.text || currentText) },
    { role: "assistant", content: "Ask me anything about it." },
    ...prev.slice(-10),
    { role: "user", content: q },
  ];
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
  const v = $("#saved");
  const j = store.journal;
  const saved = j.filter((e) => e.saved).sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
  const read = j.filter((e) => e.text && !e.saved).slice(0, 20);
  const places = new Set(j.map((e) => e.place).filter(Boolean));
  const s = store.settings;

  const seg = (opts, val, onPick) =>
    el("div", { class: "seg" }, opts.map(([v2, label]) => el("button", { "aria-pressed": String(v2 === val), onclick: (e) => {
      onPick(v2);
      [...e.currentTarget.parentNode.children].forEach((b) => b.setAttribute("aria-pressed", String(b === e.currentTarget)));
    } }, label)));
  v.replaceChildren(
    el("div", { class: "sechead" }, el("h2", {}, "Saved Stories"), el("p", {}, j.length ? `${j.length} stories discovered in ${places.size || 1} place${places.size === 1 ? "" : "s"}` : "Stories you save appear here.")),
    saved.length ? el("div", { class: "card" }, saved.map(row)) : el("p", { class: "muted" }, "Tap ••• on any story and choose Save Story."),
    read.length ? el("div", { class: "sechead" }, el("h2", {}, "Recently Read")) : null,
    read.length ? el("div", { class: "card" }, read.map(row)) : null,
    el(
      "div",
      { class: "settings" },
      el("label", {}, "Story length", seg([["short", "Short"], ["standard", "Medium"], ["long", "Long"]], s.length, (x) => store.saveSettings({ length: x }))),
    ),
  );
}

// ---------- place sheet ----------

function openPlaceSheet() {
  $("#placeErr").hidden = true;
  $("#placeInput").value = "";
  const cells = Object.values(JSON.parse(localStorage.getItem("deeptime.v2.cells") || "{}"));
  const recent = $("#recentPlaces");
  recent.replaceChildren(
    ...(cells.length
      ? [el("div", { class: "recent" }, cells.slice(-6).reverse().map((c) => el("button", { onclick: () => {
          closeSheet();
          setPlace({ lat: c.lat, lon: c.lon, label: c.place });
        } }, c.place)))]
      : []),
  );
  $("#sheet").hidden = false;
}
function closeSheet() {
  $("#sheet").hidden = true;
}
function wirePlaceSheet() {
  $("#sheet").addEventListener("click", (e) => e.target.id === "sheet" && closeSheet());
  $("[data-close-sheet]").addEventListener("click", closeSheet);
  $("#useGps").addEventListener("click", () => locate(false));
  $("#placeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    goTo($("#placeInput").value, $("#placeErr"), $("#placeForm button"));
  });
}

// ---------- share, toast ----------

async function share(s) {
  const entry = store.entry(s.key);
  const lines = [s.title, "", s.dek, "", [s.when, s.where].filter(Boolean).join(" · "), "", "Found with Deep Time"];
  const text = lines.join("\n");
  if (navigator.share) {
    try {
      return await navigator.share({ title: s.title, text });
    } catch (e) {
      if (e?.name === "AbortError") return;
    }
  }
  try {
    await navigator.clipboard.writeText(entry?.text ? `${text}\n\n${entry.text}` : text);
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
  toastTimer = setTimeout(() => (t.hidden = true), 2200);
}

boot();
