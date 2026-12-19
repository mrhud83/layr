import { store, storyKey } from "./store.js";
import { getPosition, reverseGeocode, nearbyWikipedia, formatDistance, distanceM, forgetPlace } from "./place.js";
import { hunt, write, ERAS, describeError } from "./claude.js";
import { speaker } from "./speech.js";

// Links come from model output: only allow plain web links, never javascript: or data:.
const safeUrl = (v) => { try { const u = new URL(v); return u.protocol === "https:" || u.protocol === "http:" ? u.href : null; } catch { return null; } };
const $ = (s) => document.querySelector(s);
const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") n.className = v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else if (k === "href") { const u = safeUrl(v); if (u) n.setAttribute("href", u); }
    else if (v != null) n.setAttribute(k, v);
  }
  for (const k of kids.flat()) if (k != null) n.append(k.nodeType ? k : document.createTextNode(k));
  return n;
};

const SAMPLE = { lat: 38.8077, lon: -77.0469, label: "Old Town, Alexandria (sample)" };

const state = {
  point: null,
  address: null,
  wiki: [],
  cellId: null,
  cell: null,
  era: null, // null = surprise me
  current: null, // story being shown
  busy: false,
};

// ---------- boot ----------

function boot() {
  renderEras();
  $("#settingsBtn").addEventListener("click", openSettings);
  $("#worldBtn").addEventListener("click", openWorld);
  if (forgetPlace) {
    // Artifact build: the place is typed, so let the person change it.
    const change = () => {
      closeSheets();
      forgetPlace();
      state.cell = null;
      state.current = null;
      start();
    };
    $("#placeLabel").classList.add("tappable");
    $("#placeLabel").addEventListener("click", change);
    $("#changePlace").hidden = false;
    $("#changePlace").addEventListener("click", change);
  }
  document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => closeSheets()));
  $("#welcomeBegin").addEventListener("click", () => {
    store.welcomed = true;
    $("#welcome").hidden = true;
    start();
  });
  $("#welcomeSample").addEventListener("click", () => {
    store.welcomed = true;
    $("#welcome").hidden = true;
    start(SAMPLE);
  });
  if (!store.welcomed) {
    $("#welcome").hidden = false;
    return;
  }
  start();
}

async function start(fixed) {
  status(["Finding where you are…"]);
  try {
    state.point = fixed ? { lat: fixed.lat, lon: fixed.lon } : await getPosition();
  } catch (err) {
    return showProblem(err.message, [
      ["Try again", () => start()],
      ["Use a sample place", () => start(SAMPLE)],
    ]);
  }
  state.cellId = store.cellId(state.point.lat, state.point.lon);
  state.cell = store.getCell(state.cellId);
  const [address, wiki] = await Promise.all([
    reverseGeocode(state.point.lat, state.point.lon),
    state.cell ? Promise.resolve([]) : nearbyWikipedia(state.point.lat, state.point.lon),
  ]);
  state.address = fixed?.label ? { ...address, label: fixed.label } : address;
  state.wiki = wiki;
  setPlace(state.cell?.place || state.address.label);
  if (!nextStory()) await dig();
  else show(nextStory());
}

// ---------- finding stories ----------

function candidates() {
  const all = state.cell?.stories || [];
  return all
    .filter((s) => !state.era || s.era === state.era)
    .sort((a, b) => b.power - a.power || (a.distance_m ?? 1e9) - (b.distance_m ?? 1e9));
}

function nextStory() {
  return candidates().find((s) => storyKey(s) !== (state.current && storyKey(state.current)) && !store.isHeard(storyKey(s))) || null;
}

async function dig() {
  if (state.busy) return;
  state.busy = true;
  const lines = [];
  const push = (line) => {
    lines.push(line);
    status(lines.slice(-4), true);
  };
  try {
    const exclude = (state.cell?.stories || []).map((s) => s.title);
    const found = await hunt({
      point: state.point,
      address: state.address,
      wiki: state.wiki.length ? state.wiki : await nearbyWikipedia(state.point.lat, state.point.lon),
      era: state.era,
      exclude,
      onProgress: push,
    });
    const known = new Set((state.cell?.stories || []).map(storyKey));
    const merged = [...(state.cell?.stories || []), ...found.stories.filter((s) => !known.has(storyKey(s)))];
    state.cell = { place: state.cell?.place || found.place, ts: Date.now(), stories: merged };
    store.putCell(state.cellId, state.cell);
    setPlace(state.cell.place || state.address.label);
    state.busy = false;
    const next = nextStory();
    if (next) show(next);
    else
      showProblem(
        state.era
          ? "Nothing from this era near here cleared the bar. Layr only tells stories that are truly remarkable."
          : "Nothing near here cleared the bar this time. Layr only tells stories that are truly remarkable.",
        [["Look again", () => dig()], ["Surprise me", () => chooseEra(null)]],
      );
  } catch (err) {
    state.busy = false;
    showProblem(describeError(err), [["Try again", () => dig()]]);
  }
}

// ---------- showing a story ----------

function show(story) {
  speaker.stop();
  state.current = story;
  const key = storyKey(story);
  const prev = store.journalEntry(key);
  store.record({
    key,
    title: story.title,
    hook: story.hook,
    fact: story.fact,
    era: story.era,
    when: story.when,
    where: story.where,
    distance_m: story.distance_m,
    power: story.power,
    sources: story.sources,
    notes: story.notes,
    place: prev?.place || state.cell?.place || state.address?.label || "",
    lat: prev?.lat ?? state.point?.lat,
    lon: prev?.lon ?? state.point?.lon,
    found: prev?.found || Date.now(),
  });
  const saved = store.journalEntry(key)?.saved;
  const text = store.journalEntry(key)?.text;

  const stage = $("#stage");
  stage.replaceChildren();
  const article = el(
    "article",
    { class: "story enter" },
    el("p", { class: "meta" }, [story.where, story.when, formatDistance(story.distance_m)].filter(Boolean).join(" · ")),
    el("h1", {}, story.title),
    el("p", { class: "hook" }, story.hook),
    el(
      "div",
      { class: "actions" },
      el("button", { class: "primary", id: "listenBtn", onclick: () => tell(true) }, "Listen"),
      el("button", { id: "readBtn", onclick: () => tell(false) }, "Read"),
    ),
    el("div", { class: "body", id: "body" }),
    el(
      "div",
      { class: "after", id: "after", hidden: "" },
      el("button", { onclick: () => another() }, "Another story"),
      el(
        "button",
        {
          id: "saveBtn",
          "aria-pressed": saved ? "true" : "false",
          onclick: (e) => {
            const on = store.toggleSaved(key);
            e.currentTarget.setAttribute("aria-pressed", on ? "true" : "false");
            e.currentTarget.textContent = on ? "Saved" : "Save";
          },
        },
        saved ? "Saved" : "Save",
      ),
      el("button", { onclick: () => share(story) }, "Share"),
    ),
    sourcesList(story),
  );
  stage.append(article);
  stage.append(factsList(story));
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (text) renderBody(text, true);
}

function sourcesList(story) {
  if (!story.sources?.length) return null;
  return el(
    "details",
    { class: "sources" },
    el("summary", {}, `Sources (${story.sources.length})`),
    el(
      "ul",
      {},
      story.sources.map((s) => el("li", {}, el("a", { href: s.url, target: "_blank", rel: "noopener" }, s.title || s.url))),
    ),
  );
}

function factsList(current) {
  const others = candidates().filter((s) => storyKey(s) !== storyKey(current));
  if (!others.length) return el("div");
  return el(
    "section",
    { class: "facts" },
    el("h2", {}, "More from right here"),
    el(
      "ul",
      {},
      others.map((s) => {
        const heard = store.isHeard(storyKey(s));
        return el(
          "li",
          { class: heard ? "heard" : "" },
          el(
            "details",
            {},
            el(
              "summary",
              {},
              el("span", { class: "fact" }, s.fact),
              el("span", { class: "meta" }, [s.when, formatDistance(s.distance_m)].filter(Boolean).join(" · ")),
            ),
            el(
              "div",
              { class: "fact-more" },
              el("button", { class: "link", onclick: () => show(s) }, "Tell me the whole story"),
              s.sources?.[0] ? el("a", { href: s.sources[0].url, target: "_blank", rel: "noopener" }, s.sources[0].title || "Source") : null,
            ),
          ),
        );
      }),
    ),
  );
}

let telling = null;
async function tell(aloud) {
  const story = state.current;
  const key = storyKey(story);
  const listenBtn = $("#listenBtn");
  if (aloud && speaker.speaking) {
    speaker.stop();
    listenBtn.textContent = "Listen";
    return;
  }
  const voiceOn = aloud && store.settings.voice;
  if (voiceOn) {
    speaker.unlock(); // must happen inside the tap on iPhone
    listenBtn.textContent = "Stop";
  }
  $("#readBtn").hidden = true;
  if (!aloud) listenBtn.hidden = true;

  const cached = store.journalEntry(key)?.text;
  if (cached) {
    renderBody(cached, true);
    if (voiceOn) speaker.speakAll(cached, () => (listenBtn.textContent = "Listen"));
    return;
  }
  if (telling === key) return;
  telling = key;
  const body = $("#body");
  body.replaceChildren(el("p", { class: "writing" }, ""));
  let full = "";
  let spokenUpTo = 0;
  try {
    const text = await write({
      story,
      placeLabel: state.address?.full || state.cell?.place,
      length: store.settings.length,
      onText: (d) => {
        if (state.current !== story) return;
        full += d;
        renderBody(full, false);
        if (voiceOn) {
          const cut = lastSentenceEnd(full);
          if (cut > spokenUpTo) {
            speaker.queue(full.slice(spokenUpTo, cut));
            spokenUpTo = cut;
          }
        }
      },
    });
    if (state.current === story) {
      renderBody(text, true);
      if (voiceOn && text.length > spokenUpTo) speaker.queue(text.slice(spokenUpTo), () => (listenBtn.textContent = "Listen"));
      else if (voiceOn) speaker.onDone(() => (listenBtn.textContent = "Listen"));
    }
    store.record({ ...store.journalEntry(key), key, text });
  } catch (err) {
    body.replaceChildren(el("p", { class: "problem" }, describeError(err)));
    $("#readBtn").hidden = false;
    listenBtn.hidden = false;
    listenBtn.textContent = "Listen";
  } finally {
    telling = null;
  }
}

function lastSentenceEnd(text) {
  const m = [...text.matchAll(/[.!?]["”’)]?(\s|$)/g)];
  return m.length ? m[m.length - 1].index + m[m.length - 1][0].length : 0;
}

function renderBody(text, done) {
  const body = $("#body");
  if (!body) return;
  const paras = text.split(/\n\s*\n/).filter((p) => p.trim());
  body.replaceChildren(...paras.map((p, i) => el("p", { class: !done && i === paras.length - 1 ? "writing" : "" }, p.trim())));
  if (done) {
    $("#after").hidden = false;
    $("#readBtn").hidden = true;
  }
}

function another() {
  const next = nextStory();
  if (next) show(next);
  else dig();
}

async function share(story) {
  const entry = store.journalEntry(storyKey(story));
  const lines = [story.title, "", story.fact, "", [story.where, story.when].filter(Boolean).join(" · ")];
  if (safeUrl(story.sources?.[0]?.url)) lines.push("", safeUrl(story.sources[0].url));
  const text = lines.join("\n");
  if (navigator.share) {
    try {
      return await navigator.share({ title: story.title, text });
    } catch (e) {
      if (e?.name === "AbortError") return; // share sheet dismissed
    }
  }
  try {
    await navigator.clipboard.writeText(entry?.text ? `${text}\n\n${entry.text}` : text);
    toast("Copied — paste it anywhere");
  } catch {
    toast("Couldn't copy here");
  }
}

// ---------- eras ----------

function renderEras() {
  const nav = $("#eras");
  nav.replaceChildren(
    el("button", { "aria-pressed": "true", "data-era": "", onclick: () => chooseEra(null) }, "Surprise me"),
    ...ERAS.map((e) => el("button", { "aria-pressed": "false", "data-era": e.id, onclick: () => chooseEra(e.id) }, e.label)),
  );
}

function chooseEra(id) {
  state.era = id;
  document.querySelectorAll("#eras button").forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.era || null) === id)));
  if (!state.point) return;
  const next = candidates().find((s) => !store.isHeard(storyKey(s))) || candidates()[0];
  if (next) show(next);
  else dig();
}

// ---------- status ----------

function setPlace(label) {
  $("#placeLabel").textContent = label || "";
}

function status(lines, live = false) {
  speaker.stop();
  $("#stage").replaceChildren(
    el("div", { class: "status" + (live ? " live" : "") }, el("div", { class: "pulse" }), ...lines.map((l) => el("p", {}, l))),
  );
}

function showProblem(msg, actions) {
  $("#stage").replaceChildren(
    el("div", { class: "status" }, el("p", {}, msg), el("div", { class: "actions" }, actions.map(([t, f]) => el("button", { onclick: f }, t)))),
  );
}

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toast.t);
  toast.t = setTimeout(() => (t.hidden = true), 1600);
}

// ---------- your world ----------

function closeSheets() {
  document.querySelectorAll(".sheet").forEach((s) => (s.hidden = true));
}

function openWorld() {
  const j = store.journal;
  const here = state.point;
  const sheet = $("#world");
  const near = here ? j.filter((e) => distanceM(here, e) < 1500).length : 0;
  const saved = j.filter((e) => e.saved);
  const rest = j.filter((e) => !e.saved);
  $("#worldStats").textContent = j.length
    ? `${j.length} ${j.length === 1 ? "story" : "stories"} uncovered${here ? `, ${near} within 1.5 km of here` : ""}.`
    : "Nothing yet. Every story you hear is kept here.";
  $("#worldMap").replaceChildren(constellation(j, here));
  const item = (e) =>
    el(
      "li",
      {},
      el(
        "button",
        {
          class: "entry",
          onclick: () => {
            closeSheets();
            state.current = null;
            show(e);
          },
        },
        el("span", { class: "t" }, (e.saved ? "★ " : "") + e.title),
        el("span", { class: "meta" }, [e.place, e.when].filter(Boolean).join(" · ")),
      ),
    );
  $("#worldList").replaceChildren(...saved.map(item), ...rest.map(item));
  sheet.hidden = false;
}

// Every story you've uncovered, as points of light around where you are now.
function constellation(entries, here) {
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "-100 -100 200 200");
  svg.setAttribute("class", "constellation");
  const centre = here || (entries[0] ? { lat: entries[0].lat, lon: entries[0].lon } : null);
  const ring = (r) => {
    const c = document.createElementNS(NS, "circle");
    c.setAttribute("r", r);
    c.setAttribute("class", "ring");
    svg.append(c);
  };
  ring(30);
  ring(60);
  ring(90);
  if (!centre) return svg;
  // Log scale: the first kilometre fills the inner rings, the wider world the outer ones.
  const toXY = (e) => {
    const d = distanceM(centre, e);
    const bearing = Math.atan2(
      (e.lon - centre.lon) * Math.cos((centre.lat * Math.PI) / 180),
      e.lat - centre.lat,
    );
    const r = Math.min(92, 18 * Math.log10(1 + d / 20));
    return [r * Math.sin(bearing), -r * Math.cos(bearing)];
  };
  // Stories found at the same spot spread out a little so each one shows.
  const seen = new Map();
  entries.forEach((e) => {
    let [x, y] = toXY(e);
    const k = `${Math.round(x)},${Math.round(y)}`;
    const n = seen.get(k) || 0;
    seen.set(k, n + 1);
    const a = n * 2.4;
    x += n ? 5 * Math.sqrt(n) * Math.cos(a) : 0;
    y += n ? 5 * Math.sqrt(n) * Math.sin(a) : 0;
    const dot = document.createElementNS(NS, "circle");
    dot.setAttribute("cx", x.toFixed(1));
    dot.setAttribute("cy", y.toFixed(1));
    dot.setAttribute("r", e.power >= 5 ? 3.2 : 2.4);
    dot.setAttribute("class", "star" + (e.saved ? " saved" : ""));
    svg.append(dot);
  });
  const you = document.createElementNS(NS, "circle");
  you.setAttribute("r", 2);
  you.setAttribute("class", "you");
  svg.append(you);
  return svg;
}

// ---------- settings ----------

function openSettings() {
  const s = store.settings;
  $("#voiceToggle").checked = s.voice;
  document.querySelectorAll("[name=length]").forEach((r) => (r.checked = r.value === s.length));
  $("#settings").hidden = false;
}

function wireSettings() {
  $("#voiceToggle").addEventListener("change", (e) => store.saveSettings({ voice: e.target.checked }));
  document.querySelectorAll("[name=length]").forEach((r) =>
    r.addEventListener("change", (e) => store.saveSettings({ length: e.target.value })),
  );
  $("#refreshPlace").addEventListener("click", () => {
    closeSheets();
    state.cell = null;
    state.current = null;
    start();
  });
  $("#samplePlace").addEventListener("click", () => {
    closeSheets();
    state.current = null;
    start(SAMPLE);
  });
}

wireSettings();
boot();
