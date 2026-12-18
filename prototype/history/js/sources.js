// Located records from open sources. Everything here is fetched live from the phone.
import { NOW } from "./time.js";
import { iconFor } from "./icons.js";
import { fromColumn, addBedrock } from "./paleo.js";

export const RADIUS_M = 8047; // 5 miles
const R = 6371008.8, rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;

export function distance(a, b) {
  const dLat = rad(b.lat - a.lat), dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
export function bearing(a, b) {
  const y = Math.sin(rad(b.lon - a.lon)) * Math.cos(rad(b.lat));
  const x = Math.cos(rad(a.lat)) * Math.sin(rad(b.lat)) - Math.sin(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.cos(rad(b.lon - a.lon));
  return (deg(Math.atan2(y, x)) + 360) % 360;
}
export function destination(a, brg, d) {
  const δ = d / R, θ = rad(brg), φ1 = rad(a.lat), λ1 = rad(a.lon);
  const φ2 = Math.asin(Math.sin(φ1) * Math.cos(δ) + Math.cos(φ1) * Math.sin(δ) * Math.cos(θ));
  const λ2 = λ1 + Math.atan2(Math.sin(θ) * Math.sin(δ) * Math.cos(φ1), Math.cos(δ) - Math.sin(φ1) * Math.sin(φ2));
  return { lat: deg(φ2), lon: deg(λ2) };
}
export const fmtDist = m => {
  const ft = m * 3.28084, mi = m / 1609.344;
  return ft < 1000 ? `${Math.max(10, Math.round(ft / 10) * 10)} ft` : mi < 10 ? `${mi.toFixed(1)} mi` : `${Math.round(mi)} mi`;
};
export const compass = b => ["N", "NE", "E", "SE", "S", "SW", "W", "NW"][Math.round(b / 45) % 8];

async function getJSON(url, opts, ms = 15000) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(url, { ...opts, signal: ctl.signal });
    if (!r.ok) throw new Error(`${new URL(url).host} answered ${r.status}`);
    return await r.json();
  } finally { clearTimeout(t); }
}

// ---------- place name ----------
export async function reverseGeocode(loc) {
  const j = await getJSON(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${loc.lat}&lon=${loc.lon}&zoom=17&addressdetails=1`);
  const a = j.address || {};
  const town = a.city || a.town || a.village || a.hamlet || a.municipality || a.suburb || a.county || "";
  const local = a.road || a.pedestrian || a.neighbourhood || a.suburb || a.park || "";
  return { town, local, neighbourhood: a.neighbourhood || a.suburb || "", county: a.county || "", state: a.state || a.region || "", country: a.country || "", countryCode: (a.country_code || "").toUpperCase(), display: j.display_name || "" };
}
export async function searchPlace(q) {
  const j = await getJSON(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&q=${encodeURIComponent(q)}`);
  return j.map(r => ({ name: r.display_name, lat: +r.lat, lon: +r.lon }));
}

// ---------- Wikipedia: every article with coordinates inside the radius ----------
const WIKI = "https://en.wikipedia.org/w/api.php?format=json&formatversion=2&origin=*";
const wait = ms => new Promise(r => setTimeout(r, ms));
/** Wikipedia asks for one request at a time and answers 429 when pressed, so queue them and retry gently. */
let wikiQueue = Promise.resolve();
function wikiGet(url) {
  const job = wikiQueue.then(async () => {
    for (let i = 0; ; i++) {
      try { return await getJSON(url); } catch (e) { if (i >= 2) throw e; await wait(i ? 4000 : 1500); }
    }
  });
  wikiQueue = job.catch(() => {});
  return job;
}
async function wikiNearby(loc) {
  const pages = new Map();
  let cont = "";
  for (let i = 0; i < 5; i++) {
    const j = await wikiGet(`${WIKI}&action=query&generator=geosearch&ggscoord=${loc.lat}%7C${loc.lon}&ggsradius=${RADIUS_M}&ggslimit=500&prop=coordinates%7Cdescription%7Cpageprops&colimit=500&ppprop=wikibase_item${cont}`);
    for (const p of j.query?.pages || []) {
      const o = pages.get(p.pageid) || { pageid: p.pageid, title: p.title };
      if (p.coordinates?.[0]) { o.lat = p.coordinates[0].lat; o.lon = p.coordinates[0].lon; }
      if (p.description) o.desc = p.description;
      if (p.pageprops?.wikibase_item) o.qid = p.pageprops.wikibase_item;
      pages.set(p.pageid, o);
    }
    if (!j.continue) break;
    cont = Object.entries(j.continue).map(([k, v]) => `&${k}=${encodeURIComponent(v)}`).join("");
  }
  return [...pages.values()].filter(p => p.lat != null);
}

/** Intro text and a picture for a short list of pages. */
export async function wikiDetails(pageids, titles = []) {
  const out = new Map(), jobs = [];
  for (let i = 0; i < pageids.length; i += 20) jobs.push(`pageids=${pageids.slice(i, i + 20).join("%7C")}`);
  for (let i = 0; i < titles.length; i += 20) jobs.push(`titles=${titles.slice(i, i + 20).map(encodeURIComponent).join("%7C")}`);
  await Promise.all(jobs.map(async q => {
    try {
      const j = await wikiGet(`${WIKI}&action=query&${q}&redirects=1&prop=extracts%7Cpageimages&exintro=1&explaintext=1&exlimit=20&piprop=thumbnail&pithumbsize=640&pilimit=20`);
      const back = new Map(); // a redirected or normalised title still answers to the name we asked for
      for (const r of [...(j.query?.normalized || []), ...(j.query?.redirects || [])]) back.set(r.to, back.get(r.from) || r.from);
      for (const p of j.query?.pages || []) {
        const d = { extract: (p.extract || "").trim(), thumb: p.thumbnail?.source || null, pageid: p.pageid };
        out.set(p.pageid, d); out.set(p.title, d); if (back.has(p.title)) out.set(back.get(p.title), d);
      }
    } catch (e) { out.failed = true; console.warn("wiki details", e); }
  }));
  return out;
}

// ---------- Wikidata: dates, kinds and heritage listings ----------
async function sparql(query) {
  const j = await getJSON("https://query.wikidata.org/sparql?format=json", {
    method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: "query=" + encodeURIComponent(query),
  }, 25000);
  return j.results.bindings;
}
const yearOf = v => { if (!v) return null; const m = /^(-?)0*(\d{1,6})-/.exec(v.value); return m ? (m[1] ? -(+m[2]) : +m[2]) : null; };
function foldRows(rows, into) {
  for (const r of rows) {
    const qid = r.item.value.split("/").pop();
    const o = into.get(qid) || { qid, kinds: new Set() };
    const ys = [yearOf(r.inception), yearOf(r.start), yearOf(r.point)].filter(y => y != null);
    if (ys.length) o.year = Math.min(o.year ?? Infinity, ...ys);
    const end = yearOf(r.dissolved) ?? yearOf(r.end);
    if (end != null) o.endYear = end;
    if (r.point && o.year != null && !r.inception) o.endYear = o.endYear ?? o.year; // a dated event
    if (r.heritage) o.heritage = r.heritageLabel?.value || true;
    if (r.kindLabel) o.kinds.add(r.kindLabel.value);
    if (r.itemLabel) o.label = r.itemLabel.value;
    if (r.itemDescription) o.desc = r.itemDescription.value;
    if (r.coord) { const m = /Point\(([-\d.]+) ([-\d.]+)\)/.exec(r.coord.value); if (m) { o.lon = +m[1]; o.lat = +m[2]; } }
    if (r.article) o.article = decodeURIComponent(r.article.value.split("/wiki/")[1] || "").replace(/_/g, " ");
    into.set(qid, o);
  }
}
const FIELDS = `OPTIONAL{?item wdt:P571 ?inception} OPTIONAL{?item wdt:P580 ?start} OPTIONAL{?item wdt:P585 ?point}
  OPTIONAL{?item wdt:P576 ?dissolved} OPTIONAL{?item wdt:P582 ?end} OPTIONAL{?item wdt:P1435 ?heritage} OPTIONAL{?item wdt:P31 ?kind}`;
async function wikidataFor(qids) {
  const out = new Map();
  for (let i = 0; i < qids.length; i += 250) {
    const vals = qids.slice(i, i + 250).map(q => "wd:" + q).join(" ");
    try {
      foldRows(await sparql(`SELECT ?item ?inception ?start ?point ?dissolved ?end ?heritage ?heritageLabel ?kindLabel WHERE {
        VALUES ?item { ${vals} } ${FIELDS}
        SERVICE wikibase:label { bd:serviceParam wikibase:language "en". } }`), out);
    } catch (e) { console.warn("wikidata details", e); }
  }
  return out;
}
/** Listed or old things that have a Wikidata record and coordinates, whether or not Wikipedia has an article. */
async function wikidataAround(loc) {
  const out = new Map();
  try {
    foldRows(await sparql(`SELECT ?item ?itemLabel ?itemDescription ?coord ?inception ?start ?point ?dissolved ?end ?heritage ?heritageLabel ?kindLabel ?article WHERE {
      SERVICE wikibase:around { ?item wdt:P625 ?coord. bd:serviceParam wikibase:center "Point(${loc.lon} ${loc.lat})"^^geo:wktLiteral; wikibase:radius "${(RADIUS_M / 1000).toFixed(2)}". }
      { ?item wdt:P1435 [] } UNION { ?item wdt:P571 ?d0. FILTER(YEAR(?d0) < 1950) } UNION { ?item wdt:P585 [] } UNION { ?item wdt:P31/wdt:P279* wd:Q839954 }
      ${FIELDS}
      OPTIONAL { ?article schema:about ?item; schema:isPartOf <https://en.wikipedia.org/> }
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". } } LIMIT 3000`), out);
  } catch (e) { console.warn("wikidata around", e); }
  return out;
}

// ---------- geology and fossils ----------
/** Bedrock mapped at this exact point (Macrostrat). */
async function bedrock(loc) {
  try {
    const j = await getJSON(`https://macrostrat.org/api/v2/geologic_units/map?lat=${loc.lat}&lng=${loc.lon}&format=json`);
    const rows = (j.success?.data || []).filter(u => u.b_age > 0);
    if (!rows.length) return null;
    // the first row is the most detailed map; another map of the same unit may date it more narrowly
    const u = rows[0], name = u.strat_name || u.name || "Mapped bedrock";
    const tight = rows.filter(r => (r.strat_name || r.name) === name).sort((a, b) => (a.b_age - a.t_age) - (b.b_age - b.t_age))[0] || u;
    const tidy = t => (t || "").replace(/\b(Major|Minor|Incidental)\s*:\s*/gi, "").replace(/[{}]/g, "").replace(/\s*,\s*/g, ", ").trim();
    return {
      name, lith: tidy(u.lith), descrip: [...new Set(rows.filter(r => (r.strat_name || r.name) === name).map(r => (r.descrip || "").trim()).filter(Boolean))].slice(0, 2).join(" "), comments: u.comments || "",
      topMa: tight.t_age, baseMa: tight.b_age, interval: tight.best_int_name || [tight.b_int_name, tight.t_int_name].filter(Boolean).join(" to "),
    };
  } catch (e) { console.warn("macrostrat", e); return null; }
}
/** The column of rock units recorded for this area, youngest first, each with the setting it was laid down in (Macrostrat). */
async function column(loc) {
  try {
    const j = await getJSON(`https://macrostrat.org/api/v2/units?lat=${loc.lat}&lng=${loc.lon}&response=long`);
    return j.success?.data || [];
  } catch (e) { console.warn("macrostrat column", e); return []; }
}
/** Fossil collections recorded inside the radius (Paleobiology Database). */
async function fossils(loc) {
  try {
    const dLat = RADIUS_M / 111320, dLon = dLat / Math.cos(rad(loc.lat));
    const j = await getJSON(`https://paleobiodb.org/data1.2/occs/list.json?lngmin=${loc.lon - dLon}&lngmax=${loc.lon + dLon}&latmin=${loc.lat - dLat}&latmax=${loc.lat + dLat}&show=coords,loc,class&vocab=pbdb&limit=600`);
    const cols = new Map();
    for (const r of j.records || []) {
      const lat = +r.lat, lon = +r.lng;
      if (!isFinite(lat) || !isFinite(lon)) continue;
      const key = r.collection_no || `${lat.toFixed(4)},${lon.toFixed(4)}`;
      const c = cols.get(key) || { key, lat, lon, taxa: new Set(), classes: new Set(), maxMa: 0, minMa: Infinity, interval: r.early_interval, precision: r.latlng_precision || "", basis: r.latlng_basis || "", comments: r.geogcomments || "" };
      const name = r.accepted_name || r.identified_name;
      if (name) c.taxa.add(name);
      if (r.class) c.classes.add(r.class);
      if (+r.max_ma) c.maxMa = Math.max(c.maxMa, +r.max_ma);
      if (+r.min_ma >= 0) c.minMa = Math.min(c.minMa, +r.min_ma);
      cols.set(key, c);
    }
    return [...cols.values()].filter(c => c.maxMa > 0 && distance(loc, c) <= RADIUS_M);
  } catch (e) { console.warn("pbdb", e); return []; }
}

// ---------- life before the located records ----------
const LIFE_WORD = { Mammalia: "mammal", Aves: "bird", Reptilia: "reptile", Ornithischia: "dinosaur", Saurischia: "dinosaur", Amphibia: "amphibian", Actinopteri: "ray-finned fish", Actinopterygii: "ray-finned fish", Chondrichthyes: "shark or ray", Osteichthyes: "bony fish", Bivalvia: "clam or oyster", Gastropoda: "snail", Cephalopoda: "cephalopod, a relative of squid", Trilobita: "trilobite", Insecta: "insect", Malacostraca: "crab or shrimp", Ostracoda: "seed shrimp", Anthozoa: "coral", Echinoidea: "sea urchin", Crinoidea: "sea lily", Rhynchonellata: "lamp shell", Strophomenata: "lamp shell", Lingulata: "lamp shell", Gymnolaemata: "moss animal", Stenolaemata: "moss animal", Polychaeta: "bristle worm", Magnoliopsida: "flowering plant", Pinopsida: "conifer", Polypodiopsida: "fern", Lycopsida: "club moss", Equisetopsida: "horsetail" };
const LIFE_ICON = { Mammalia: "paw", Aves: "bird", Reptilia: "track", Ornithischia: "track", Saurischia: "track", Amphibia: "track", Actinopteri: "fish", Actinopterygii: "fish", Chondrichthyes: "fish", Osteichthyes: "fish", Cephalopoda: "fossil", Trilobita: "bug", Insecta: "bug", Malacostraca: "bug", Ostracoda: "bug", Magnoliopsida: "leaf", Pinopsida: "leaf", Polypodiopsida: "leaf", Lycopsida: "leaf", Equisetopsida: "leaf" };
const PLANT = /phyta$|opsida$/i;
const BINS = [0.0117, 2.58, 23, 66, 145, 201, 252, 299, 359, 419, 444, 485, 539, 4600]; // epoch and period boundaries, millions of years
const an = w => (/^[aeiou]/.test(w) ? "an " : "a ") + w, cap = t => t[0].toUpperCase() + t.slice(1);
const seed = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619); return ((h >>> 0) % 100000) / 100000; };

/**
 * Animals and plants whose fossils are recorded in the rocks of the wider region (Paleobiology Database).
 * No record ties them to a spot inside the radius, so each is set down at an arbitrary point near you to be found;
 * the entry says where the fossil really came from.
 */
async function regionalLife(loc) {
  try {
    let recs = [], km = 0, box = "";
    for (km of [70, 200]) {
      const dLat = km * 1000 / 111320, dLon = dLat / Math.cos(rad(loc.lat));
      const j = await getJSON(`https://paleobiodb.org/data1.2/occs/list.json?lngmin=${(loc.lon - dLon).toFixed(3)}&lngmax=${(loc.lon + dLon).toFixed(3)}&latmin=${(loc.lat - dLat).toFixed(3)}&latmax=${(loc.lat + dLat).toFixed(3)}&idreso=genus&show=coords,class&vocab=pbdb&limit=2500`, undefined, 25000);
      recs = j.records || [];
      if (recs.length >= 40) { box = `lngmin=${(loc.lon - dLon).toFixed(3)}&lngmax=${(loc.lon + dLon).toFixed(3)}&latmin=${(loc.lat - dLat).toFixed(3)}&latmax=${(loc.lat + dLat).toFixed(3)}`; break; }
      box = `lngmin=${(loc.lon - dLon).toFixed(3)}&lngmax=${(loc.lon + dLon).toFixed(3)}&latmin=${(loc.lat - dLat).toFixed(3)}&latmax=${(loc.lat + dLat).toFixed(3)}`;
    }
    const byGenus = new Map();
    for (const r of recs) {
      const g = r.genus, lat = +r.lat, lon = +r.lng, max = +r.max_ma, min = +r.min_ma;
      if (!g || /^NO_|\s/.test(g) || !isFinite(lat) || !isFinite(lon) || !(max > 0.0117)) continue;
      const d = distance(loc, { lat, lon });
      const o = byGenus.get(g) || { genus: g, phylum: r.phylum, cls: r.class, order: r.order, family: r.family, trace: /I/.test(r.flags || ""), n: 0, d: Infinity };
      o.n++;
      if (d < o.d) Object.assign(o, { d, lat, lon, max, min: isFinite(min) ? min : max, interval: r.early_interval, col: r.collection_no });
      byGenus.set(g, o);
    }
    // a few from each stretch of time: animals with backbones first, then whatever was found nearest
    const backbone = o => o.phylum === "Chordata" ? 0 : 1, picked = [];
    for (let i = 1; i < BINS.length; i++) {
      const inBin = [...byGenus.values()].filter(o => (o.max + o.min) / 2 >= BINS[i - 1] && (o.max + o.min) / 2 < BINS[i]).sort((a, b) => backbone(a) - backbone(b) || a.d - b.d);
      const classes = new Map(), take = [];
      for (const o of inBin) { const c = classes.get(o.cls) || 0; if (c >= 2) continue; classes.set(o.cls, c + 1); take.push(o); if (take.length >= 6) break; }
      picked.push(...take);
    }
    if (!picked.length) return [];
    let common = new Map(), dinos = new Set();
    // the database files birds and dinosaurs under Reptilia, so ask it which of these are dinosaurs
    if (picked.some(o => o.cls === "Reptilia")) try {
      const j = await getJSON(`https://paleobiodb.org/data1.2/occs/list.json?base_name=Dinosauria%5EAves&${box}&idreso=genus&vocab=pbdb&limit=1500`, undefined, 20000);
      dinos = new Set((j.records || []).map(r => (r.accepted_name || "").split(" ")[0]));
    } catch (e) { console.warn("pbdb dinosaurs", e); }
    try {
      const j = await getJSON(`https://paleobiodb.org/data1.2/taxa/list.json?taxon_name=${picked.map(o => encodeURIComponent(o.genus)).join(",")}&show=common&vocab=pbdb`);
      common = new Map((j.records || []).filter(r => r.common_name).map(r => [r.taxon_name, r.common_name]));
    } catch (e) { console.warn("pbdb names", e); }
    // placed life belongs to the time before the located records, so nothing is shown later than the end of the ice age (11,700 years ago)
    return picked.map(o => {
      const bird = o.cls === "Aves" || (o.cls === "Reptilia" && /formes$/.test(o.order || "")), dino = !bird && dinos.has(o.genus);
      const word = bird ? "bird" : dino ? "dinosaur" : LIFE_WORD[o.cls] || (PLANT.test(o.phylum || "") || PLANT.test(o.cls || "") ? "plant" : o.phylum === "Brachiopoda" ? "lamp shell" : o.phylum === "Chordata" ? "animal with a backbone" : null);
      const name = common.get(o.genus), a = seed(o.genus), b = seed(o.genus + "#");
      const at = destination(loc, a * 360, 70 + b * b * 1500); // set down near you, in no particular place
      const ages = `${+o.max.toFixed(o.max < 10 ? 2 : 0)}${o.min < o.max ? " to " + +o.min.toFixed(o.min < 10 ? 2 : 0) : ""} million years old`;
      const from = `${fmtDist(o.d)} ${compass(bearing(loc, o))} of here`;
      return {
        id: "life:" + o.genus, kind: "life", scattered: true, title: name ? `${name[0].toUpperCase() + name.slice(1)} (${o.genus})` : o.genus, lat: at.lat, lon: at.lon,
        born: o.max * 1e6, gone: o.min < o.max ? Math.max(o.min * 1e6, 11700) : null, icon: bird ? "bird" : o.trace ? "track" : LIFE_ICON[o.cls] || (PLANT.test(o.phylum || "") ? "leaf" : o.phylum === "Chordata" ? "bone" : "shell"),
        hook: `${o.trace ? `Fossil ${o.phylum === "Chordata" ? "footprints" : "traces"}${word ? ` left by ${an(word)}` : ""}. They` : `${word ? cap(an(word)) : "A fossil organism"}. Its fossils`} were found ${from}, in ${o.interval || "rock"} ${o.interval ? "rock " : ""}${ages}.`,
        extract: `${o.genus}${name ? `, the ${name}` : ""}. Classification: ${[o.phylum, o.cls, o.order, o.family].filter(x => x && !/^NO_/.test(x)).join(", ")}. The Paleobiology Database holds ${o.n} ${o.n === 1 ? "record" : "records"} of it within ${km} km of here. The nearest is ${from}, dated to the ${o.interval || "interval given"}, ${ages}.`,
        basis: `fossil record ${from}; the marker is placed near you for exploring and is not where the fossil was found`,
        found: { dist: o.d, lat: o.lat, lon: o.lon, km }, word, trace: o.trace, interval: o.interval, source: "Paleobiology Database", url: `https://paleobiodb.org/classic/basicCollectionSearch?collection_no=${o.col}`, rank: 3,
      };
    });
  } catch (e) { console.warn("pbdb life", e); return []; }
}

// ---------- the place's own article ----------
const untilSentence = (t, n) => { if (t.length <= n) return t.trim(); const cut = t.slice(0, n), i = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf(".\n")); return (i > n * 0.5 ? cut.slice(0, i + 1) : cut).trim(); };
/** The Wikipedia article for the town or neighbourhood you are in, cut into the parts a history needs. */
async function placeArticle(page) {
  if (!page) return null;
  try {
    const j = await wikiGet(`${WIKI}&action=query&pageids=${page.pageid}&prop=extracts&explaintext=1&exsectionformat=wiki&exlimit=1`);
    const text = j.query?.pages?.[0]?.extract || "";
    if (text.length < 200) return null;
    const parts = text.split(/\n==\s*([^=].*?)\s*==\n/), sec = { intro: parts[0] };
    for (let i = 1; i < parts.length; i += 2) sec[parts[i].toLowerCase()] = parts[i + 1];
    const find = re => { const k = Object.keys(sec).find(k => re.test(k)); return k ? sec[k].replace(/\n===\s*(.*?)\s*===\n/g, "\n$1. ").replace(/\n{2,}/g, "\n").trim() : ""; };
    return {
      title: page.title, url: `https://en.wikipedia.org/?curid=${page.pageid}`,
      intro: untilSentence(sec.intro.trim(), 900), history: untilSentence(find(/^history/), 5200), name: untilSentence(find(/etymology|toponym|^name/), 900), geography: untilSentence(find(/^geography|geology/), 1400),
    };
  } catch (e) { console.warn("place article", e); return null; }
}

// ---------- ranking ----------
const GOOD = /\b(histor|heritage|national register|listed building|landmark|monument|memorial|battle|skirmish|siege|massacre|fort\b|fortif|castle|palace|manor|mansion|plantation|homestead|farmhouse|house\b|tavern|inn\b|mill\b|forge|furnace|foundry|mine\b|quarry|kiln|church|chapel|meeting ?house|synagogue|mosque|temple|abbey|priory|monastery|mission|cemetery|burial|graveyard|tomb|mound|earthwork|archaeolog|ruin|prehistoric|petroglyph|village site|trail|canal|lock\b|aqueduct|bridge|lighthouse|depot|railway station|railroad|ferry|shipwreck|wreck|courthouse|jail|prison|schoolhouse|observatory|library|theat|hotel|cabin|barn|windmill|watermill|tower|gate|wall\b|well\b|spring|treaty|encampment|headquarters|birthplace|settlement|colony|trading post|armory|arsenal|battery|barracks|airfield|shipyard|wharf|pier\b|museum|statue|fossil|formation|glacial|erratic|crater|cave|rock shelter)/i;
const PLACE = /\b(city|town|township|village|borough|hamlet|census-designated place|unincorporated community|neighbou?rhood|suburb|county|municipality|district of|human settlement|civil parish|commune)\b/i;
const NATURAL = /\b(river|creek|brook|stream|lake|pond|hill|mountain|ridge|island|bay|waterfall|valley|swamp|marsh|wetland|canyon|beach|peak|summit|cape|peninsula|harbou?r|glacier|forest|spring|cave)\b/i;
const DULL = /\b(radio station|television station|tv station|company|corporation|shopping|mall|supermarket|airline|high school|middle school|elementary school|school district|primary school|secondary school|stadium|arena|golf|hospital|bank\b|software|record label|magazine|newspaper|restaurant|chain|franchise|metro station|subway station|bus station|light rail|interchange|highway|state route|parking|office building|skyscraper|condominium|apartment|business park)\b/i;
const INSTITUTION = /\b(university|college|department|faculty|institute|seminary|academy|school of|organi[sz]ation|nonprofit|foundation|association|publisher|press|think tank|laborator|research cent|municipality|government|agency|club|society|fraternity|team|league)\b/i;
const EVENT = /\b(battle|skirmish|siege|massacre|riot|fire of|flood of|explosion|disaster|crash|wreck|treaty|raid|shooting|strike|rebellion|uprising)\b/i;

function classify(c) {
  const text = `${c.title} ${c.desc || ""} ${[...(c.kinds || [])].join(" ")}`;
  const year = c.year ?? null;
  const age = year != null ? NOW - year : null;
  let kind = "site", score = 0;
  if (EVENT.test(text)) kind = "event";
  else if (NATURAL.test(`${c.desc || ""} ${[...(c.kinds || [])].join(" ")}`) && !GOOD.test(c.desc || "")) kind = "natural";
  const isPlace = PLACE.test(`${c.desc || ""} ${[...(c.kinds || [])].join(" ")}`) && !/ghost town|abandoned|archaeolog|historic (site|district)/i.test(text);
  if (GOOD.test(text)) score += 3;
  if (c.heritage) score += 3;
  if (age != null) score += age >= 300 ? 4 : age >= 200 ? 3.2 : age >= 150 ? 2.6 : age >= 100 ? 2 : age >= 60 ? 1 : 0;
  if (kind === "event") score += 1.5;
  if (kind === "natural") score += 1;
  if (DULL.test(text) && !c.heritage && !(age >= 120)) score -= 4;
  if (INSTITUTION.test(`${c.desc || ""} ${[...(c.kinds || [])].join(" ")}`) && !c.heritage && !/\b(building|house|hall|chapel|church|site|monument)\b/i.test(c.desc || "")) score -= 5;
  if (year != null && age < 40 && !c.heritage) score -= 2;
  return { kind, score, isPlace };
}

/**
 * Everything on record within five miles, nearest and oldest first.
 * Returns { finds, context, bedrock, counts, partial } where context lists the towns and neighbourhoods (used for the narrative, not pinned).
 */
/**
 * Where this spot of crust sat on the globe at intervals back through deep time, from the GPlates web service
 * (PALEOMAP plate model). A reconstruction from a model, not an observation; the app says so where it shows it.
 */
export async function plateTrack(loc) {
  const times = [20, 66, 100, 150, 200, 250, 300, 400, 500], out = [];
  let next = 0;
  await Promise.all(Array.from({ length: 3 }, async () => {
    while (next < times.length) {
      const ma = times[next++];
      try {
        const j = await getJSON(`https://gws.gplates.org/reconstruct/reconstruct_points/?lons=${loc.lon.toFixed(4)}&lats=${loc.lat.toFixed(4)}&time=${ma}&model=PALEOMAP`, undefined, 12000);
        const c = j?.coordinates?.[0];
        if (c && isFinite(c[0]) && isFinite(c[1]) && Math.abs(c[1]) <= 90) out.push({ ma, lat: c[1], lon: c[0] });
      } catch (e) { console.warn("gplates", ma, e.message); }
    }
  }));
  return out.sort((a, b) => a.ma - b.ma);
}

export async function gather(loc, onStep = () => {}) {
  onStep("Reading the records within five miles");
  let partial = false; // a source did not answer: the result is usable but should not be kept for long
  const [pages, around, rock, fossilSites, units, life] = await Promise.all([
    wikiNearby(loc).catch(e => { partial = true; console.warn("wikipedia", e); return []; }),
    wikidataAround(loc), bedrock(loc), fossils(loc), column(loc), regionalLife(loc),
  ]);
  let scenes = []; // the prehistoric land is an extra: if the rock column cannot be read, the rest still loads
  try { scenes = addBedrock(fromColumn(units, loc.lat), rock && { name: rock.name, lith: rock.lith, descrip: rock.descrip, comments: rock.comments, b: rock.baseMa * 1e6, t: rock.topMa * 1e6 }); } catch (e) { console.warn("rock column", e); }
  onStep(`${pages.length + around.size} located records. Dating them`);
  const wd = await wikidataFor(pages.map(p => p.qid).filter(q => q && !around.has(q)));
  for (const [q, o] of around) wd.set(q, o);

  const cands = [], seen = new Set();
  for (const p of pages) {
    const d = (p.qid && wd.get(p.qid)) || {};
    if (p.qid) seen.add(p.qid);
    cands.push({ id: "w" + p.pageid, pageid: p.pageid, qid: p.qid, title: p.title, desc: p.desc || d.desc || "", lat: p.lat, lon: p.lon, year: d.year ?? null, endYear: d.endYear ?? null, heritage: d.heritage || null, kinds: d.kinds || new Set(), source: "Wikipedia", url: `https://en.wikipedia.org/?curid=${p.pageid}` });
  }
  for (const [q, d] of around) {
    if (seen.has(q) || d.lat == null || !d.label || /^Q\d+$/.test(d.label)) continue;
    cands.push({ id: q, qid: q, title: d.label, desc: d.desc || "", lat: d.lat, lon: d.lon, year: d.year ?? null, endYear: d.endYear ?? null, heritage: d.heritage || null, kinds: d.kinds, wtitle: d.article || null, source: d.article ? "Wikipedia" : "Wikidata", url: d.article ? `https://en.wikipedia.org/wiki/${encodeURIComponent(d.article.replace(/ /g, "_"))}` : `https://www.wikidata.org/wiki/${q}` });
  }

  const finds = [], context = [];
  for (const c of cands) {
    c.dist = distance(loc, c);
    if (c.dist > RADIUS_M) continue;
    c.bearing = bearing(loc, c);
    const k = classify(c);
    if (k.isPlace) { context.push({ title: c.title, desc: c.desc, year: c.year, dist: c.dist, pageid: c.pageid }); continue; }
    if (k.score < 2) continue;
    // nearer things matter more: full weight at your feet, about a third at five miles
    c.rank = k.score * (0.35 + 0.65 / (1 + (c.dist / 1800) ** 1.4));
    const yrs = y => y == null ? null : Math.max(0, NOW - y);
    finds.push({
      id: c.id, pageid: c.pageid, wtitle: c.wtitle, qid: c.qid, title: c.title, lat: c.lat, lon: c.lon, dist: c.dist, bearing: c.bearing,
      kind: k.kind, born: yrs(c.year), gone: c.endYear != null && c.endYear < NOW - 1 ? yrs(c.endYear) : null,
      hook: c.desc ? c.desc[0].toUpperCase() + c.desc.slice(1) : "", heritage: typeof c.heritage === "string" ? c.heritage : null,
      source: c.source, url: c.url, rank: c.rank,
    });
  }
  finds.sort((a, b) => b.rank - a.rank);
  const kept = finds.slice(0, 48);

  if (rock) {
    kept.push({
      id: "bedrock", title: rock.name, lat: loc.lat, lon: loc.lon, dist: 0, bearing: 0, kind: "rock",
      born: rock.baseMa * 1e6, gone: null, hook: [rock.interval, rock.lith].filter(Boolean).join(" · "),
      extract: [rock.descrip, rock.comments].filter(Boolean).join(" "), source: "Macrostrat", url: "https://macrostrat.org/map/", rank: 9, underfoot: true,
    });
  }
  fossilSites.sort((a, b) => distance(loc, a) - distance(loc, b));
  for (const c of fossilSites.slice(0, 14)) {
    const taxa = [...c.taxa].slice(0, 6);
    kept.push({
      id: "pbdb" + c.key, title: taxa.length ? `Fossils: ${taxa.slice(0, 2).join(", ")}` : "Fossil locality", lat: c.lat, lon: c.lon,
      dist: distance(loc, c), bearing: bearing(loc, c), kind: "fossil", born: c.maxMa * 1e6, gone: isFinite(c.minMa) ? c.minMa * 1e6 : null,
      hook: `${c.interval || "Fossil collection"} · ${c.taxa.size} recorded ${c.taxa.size === 1 ? "taxon" : "taxa"}`,
      extract: `Recorded here: ${[...c.taxa].slice(0, 20).join(", ")}.`, source: "Paleobiology Database", url: `https://paleobiodb.org/classic/basicCollectionSearch?collection_no=${c.key}`, rank: 4,
      approx: /minutes|degrees|based on nearby|estimated/i.test(`${c.precision} ${c.basis}`), basis: c.comments || null,
    });
  }

  onStep("Reading the nearest accounts");
  context.sort((a, b) => a.dist - b.dist);
  const [det, article] = await Promise.all([
    wikiDetails(kept.filter(f => f.pageid).map(f => f.pageid), kept.filter(f => !f.pageid && f.wtitle).map(f => f.wtitle)),
    placeArticle(context.find(c => c.pageid && /\b(city|town|township|village|borough|hamlet|census-designated place|unincorporated community|neighbou?rhood|suburb|municipality|settlement|commune|parish)\b/i.test(c.desc || ""))),
  ]);
  if (det.failed) partial = true;
  for (const f of kept) {
    const d = (f.pageid && det.get(f.pageid)) || (f.wtitle && det.get(f.wtitle));
    if (!d) continue;
    f.extract = d.extract; f.thumb = d.thumb;
    if (f.born == null) { // no date on record: take the earliest plausible year named in the opening lines
      const ys = (d.extract.slice(0, 700).match(/\b(1[0-9]{3}|20[0-2][0-9])\b/g) || []).map(Number).filter(y => y <= NOW);
      if (ys.length) { f.born = NOW - Math.min(...ys); f.dateGuess = true; }
    }
    if (!f.hook && d.extract) f.hook = d.extract.split(/(?<=\.)\s/)[0].slice(0, 160);
  }
  for (const f of kept) f.icon = iconFor(f);
  for (const f of life) { f.dist = distance(loc, f); f.bearing = bearing(loc, f); kept.push(f); }
  return { scenes, finds: kept, context: context.slice(0, 12), bedrock: rock, article, counts: { records: pages.length + around.size, fossils: fossilSites.length, life: life.length }, partial };
}

// ---------- routes ----------
/** mode: "walk" | "drive" | "direct". Returns { coords:[[lon,lat]...], meters, seconds, mode }. */
export async function route(from, to, mode) {
  const straight = () => { const m = distance(from, to); return { coords: [[from.lon, from.lat], [to.lon, to.lat]], meters: m, seconds: m / 1.35, mode: "direct" }; };
  if (mode === "direct") return straight();
  const prof = mode === "drive" ? "routed-car" : "routed-foot";
  try {
    const j = await getJSON(`https://routing.openstreetmap.de/${prof}/route/v1/driving/${from.lon.toFixed(6)},${from.lat.toFixed(6)};${to.lon.toFixed(6)},${to.lat.toFixed(6)}?overview=full&geometries=geojson`);
    const r = j.routes?.[0];
    if (!r) throw new Error("no route");
    return { coords: r.geometry.coordinates, meters: r.distance, seconds: mode === "drive" ? r.duration : r.distance / 1.35, mode };
  } catch (e) { console.warn("route", e); return { ...straight(), fallback: true, asked: mode }; }
}

/** Cumulative distance along a route and the nearest point on it for each find. */
export function alongRoute(coords, finds, maxOff = 160) {
  const cum = [0];
  for (let i = 1; i < coords.length; i++) cum.push(cum[i - 1] + distance({ lon: coords[i - 1][0], lat: coords[i - 1][1] }, { lon: coords[i][0], lat: coords[i][1] }));
  const out = [];
  for (const f of finds) {
    let best = Infinity, at = 0;
    for (let i = 0; i < coords.length; i++) {
      const d = distance(f, { lon: coords[i][0], lat: coords[i][1] });
      if (d < best) { best = d; at = cum[i]; }
    }
    if (best <= maxOff) out.push({ find: f, at, off: best });
  }
  return { total: cum[cum.length - 1], cum, near: out.sort((a, b) => a.at - b.at) };
}

// ---------- terrain: the real skyline around a point ----------
function loadImage(url) {
  return new Promise((res, rej) => { const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => res(im); im.onerror = rej; im.src = url; });
}
/**
 * Samples elevation tiles around the point and returns, for every degree of bearing,
 * the angle (degrees above level) of the terrain skyline in three distance bands.
 */
export async function skyline(loc) {
  const z = 10, n = 2 ** z;
  const fx = (loc.lon + 180) / 360 * n;
  const fy = (1 - Math.log(Math.tan(rad(loc.lat)) + 1 / Math.cos(rad(loc.lat))) / Math.PI) / 2 * n;
  const x0 = Math.floor(fx) - 1, y0 = Math.floor(fy) - 1;
  const cv = document.createElement("canvas"); cv.width = cv.height = 768;
  const cx = cv.getContext("2d", { willReadFrequently: true });
  await Promise.all([0, 1, 2].flatMap(i => [0, 1, 2].map(async j => {
    try { cx.drawImage(await loadImage(`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${((x0 + i) % n + n) % n}/${y0 + j}.png`), i * 256, j * 256); } catch (e) { /* sea or missing tile */ }
  })));
  const px = cx.getImageData(0, 0, 768, 768).data;
  const elev = (X, Y) => {
    const xi = Math.min(767, Math.max(0, X | 0)), yi = Math.min(767, Math.max(0, Y | 0)), o = (yi * 768 + xi) * 4;
    return px[o + 3] ? px[o] * 256 + px[o + 1] + px[o + 2] / 256 - 32768 : 0;
  };
  const ux = (fx - x0) * 256, uy = (fy - y0) * 256;
  const mPerPx = 40075016.686 * Math.cos(rad(loc.lat)) / (n * 256);
  const here = elev(ux, uy) + 1.7;
  const bands = [[250, 2000], [2000, 8000], [8000, 36000]];
  const out = bands.map(() => new Float32Array(360));
  for (let b = 0; b < 360; b++) {
    const sx = Math.sin(rad(b)), sy = -Math.cos(rad(b));
    bands.forEach(([d0, d1], bi) => {
      let best = -90;
      for (let d = d0; d <= d1; d += Math.max(mPerPx * 0.8, d * 0.03)) {
        const h = elev(ux + sx * d / mPerPx, uy + sy * d / mPerPx) - d * d / (2 * R * 1.15); // earth curve with refraction
        const a = deg(Math.atan2(h - here, d));
        if (a > best) best = a;
      }
      out[bi][b] = best;
    });
  }
  return { near: out[0], mid: out[1], far: out[2], elevation: here - 1.7 };
}

/** Where the sun is now: { az, alt } in degrees (az clockwise from north). */
export function sunPosition(loc, date = new Date()) {
  const d = date / 86400000 - 10957.5; // days since J2000
  const M = rad(357.5291 + 0.98560028 * d), L = M + rad(1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M)) + rad(102.9372) + Math.PI;
  const e = rad(23.4397), dec = Math.asin(Math.sin(e) * Math.sin(L)), ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L));
  const H = rad(280.16 + 360.9856235 * d) + rad(loc.lon) - ra, φ = rad(loc.lat);
  const alt = Math.asin(Math.sin(φ) * Math.sin(dec) + Math.cos(φ) * Math.cos(dec) * Math.cos(H));
  const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(φ) - Math.tan(dec) * Math.cos(φ));
  return { az: (deg(az) + 180 + 360) % 360, alt: deg(alt) };
}
