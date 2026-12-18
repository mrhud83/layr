// The map. One vector style whose colours, relief and modern layer are driven by the time slider.
import { rgb, presence, NOW } from "./time.js";
import { RADIUS_M, destination } from "./sources.js";
import { svg } from "./icons.js";
import { texture, TEXTURES, PATTERN } from "./paleo.js";

const TILES = "https://tiles.openfreemap.org";
const DEM = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png";
const OHM = "https://vtiles.openhistoricalmap.org/maps/ohm/{z}/{x}/{y}"; // OpenHistoricalMap: every feature carries the dates it existed
const FADE = 0.03;
const FONT = ["Noto Sans Regular"], FONT_I = ["Noto Sans Italic"], FONT_B = ["Noto Sans Bold"];

const line = ["==", ["geometry-type"], "LineString"];
const NEVER = ["==", ["get", "start_decdate"], -1e12];
const ROADS = ["motorway", "trunk", "primary", "secondary", "tertiary", "unclassified", "residential", "living_street", "pedestrian", "service", "road", "track", "path", "footway", "steps", "motorway_link", "trunk_link", "primary_link", "secondary_link"];
const RAILS = ["rail", "tram", "light_rail", "narrow_gauge", "funicular"];
// standing in year y: begun by then, and not yet gone
const standing = (y, extra, undated) => ["all", ...(undated ? [] : [["has", "start_decdate"]]), ["<=", ["coalesce", ["get", "start_decdate"], -1e9], y + 1], [">", ["coalesce", ["get", "end_decdate"], 1e9], y], ...(extra ? [extra] : [])];
const cls = (...c) => ["in", ["get", "class"], ["literal", c]];
const w = (z12, z16, z19) => ["interpolate", ["exponential", 1.5], ["zoom"], 10, z12 * 0.4, 12, z12, 16, z16, 19, z19];

function style() {
  const dem = { type: "raster-dem", tiles: [DEM], encoding: "terrarium", tileSize: 256, maxzoom: 13, attribution: "Terrain: Mapzen, USGS and others" };
  return {
    version: 8,
    glyphs: `${TILES}/fonts/{fontstack}/{range}.pbf`,
    sources: {
      omt: { type: "vector", url: `${TILES}/planet` },
      hill: dem, dem: { ...dem },
      ohm: { type: "vector", tiles: [OHM], minzoom: 6, maxzoom: 14, attribution: '<a href="https://www.openhistoricalmap.org/copyright" target="_blank" rel="noopener">OpenHistoricalMap</a>' },
      ring: { type: "geojson", data: empty() }, route: { type: "geojson", data: empty() },
      finds: { type: "geojson", data: empty() }, sel: { type: "geojson", data: empty() },
    },
    layers: [
      { id: "bg", type: "background", paint: { "background-color": "#f3f0e8" } },
      { id: "cover", type: "fill", source: "omt", "source-layer": "landcover", filter: ["!", cls("ice", "sand", "rock")], paint: { "fill-opacity": ["match", ["get", "class"], "wood", 0.8, "wetland", 0.55, "grass", 0.45, 0.3], "fill-antialias": false } },
      { id: "park", type: "fill", source: "omt", "source-layer": "park", paint: { "fill-opacity": 0.4 } },
      { id: "hill", type: "hillshade", source: "hill", paint: { "hillshade-exaggeration": 0.2 } },
      { id: "water", type: "fill", source: "omt", "source-layer": "water", filter: ["!=", ["get", "brunnel"], "tunnel"] },
      { id: "shore", type: "line", source: "omt", "source-layer": "water", filter: ["!=", ["get", "brunnel"], "tunnel"], paint: { "line-width": 1, "line-opacity": 0 } },
      { id: "shore2", type: "line", source: "omt", "source-layer": "water", minzoom: 11, filter: ["!=", ["get", "brunnel"], "tunnel"], paint: { "line-width": 0.7, "line-offset": 3, "line-opacity": 0 } },
      { id: "shore3", type: "line", source: "omt", "source-layer": "water", minzoom: 12, filter: ["!=", ["get", "brunnel"], "tunnel"], paint: { "line-width": 0.6, "line-offset": 6.5, "line-opacity": 0 } },
      { id: "stream", type: "line", source: "omt", "source-layer": "waterway", filter: line, layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-width": ["interpolate", ["linear"], ["zoom"], 10, ["match", ["get", "class"], "river", 1.4, 0.5], 16, ["match", ["get", "class"], "river", 6, 2]] } },
      { id: "bldg", type: "fill", source: "omt", "source-layer": "building", minzoom: 13 },
      { id: "path", type: "line", source: "omt", "source-layer": "transportation", minzoom: 14, filter: ["all", line, cls("path", "track")], layout: { "line-cap": "round" }, paint: { "line-width": w(0.6, 1.2, 3), "line-dasharray": [2, 2] } },
      { id: "minor-case", type: "line", source: "omt", "source-layer": "transportation", minzoom: 12, filter: ["all", line, cls("minor", "service", "tertiary")], layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-width": w(1.4, 9, 34) } },
      { id: "major-case", type: "line", source: "omt", "source-layer": "transportation", filter: ["all", line, cls("motorway", "trunk", "primary", "secondary")], layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-width": w(3, 14, 46) } },
      { id: "rail", type: "line", source: "omt", "source-layer": "transportation", filter: ["all", line, cls("rail")], paint: { "line-width": w(0.8, 1.6, 3), "line-dasharray": [4, 3] } },
      { id: "minor", type: "line", source: "omt", "source-layer": "transportation", minzoom: 12, filter: ["all", line, cls("minor", "service", "tertiary")], layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-width": w(0.8, 7, 30) } },
      { id: "major", type: "line", source: "omt", "source-layer": "transportation", filter: ["all", line, cls("motorway", "trunk", "primary", "secondary")], layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-width": w(1.8, 11, 42) } },
      { id: "minor-ink", type: "line", source: "omt", "source-layer": "transportation", minzoom: 12, filter: ["all", line, cls("minor", "service", "tertiary")], layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-width": w(0.5, 1, 2.2), "line-opacity": 0 } },
      { id: "major-ink", type: "line", source: "omt", "source-layer": "transportation", filter: ["all", line, cls("motorway", "trunk", "primary", "secondary")], layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-width": w(0.9, 1.8, 3.6), "line-opacity": 0 } },
      { id: "bldg3d", type: "fill-extrusion", source: "omt", "source-layer": "building", minzoom: 14, layout: { visibility: "none" }, paint: { "fill-extrusion-height": ["coalesce", ["get", "render_height"], 6], "fill-extrusion-base": ["coalesce", ["get", "render_min_height"], 0] } },
      // what OpenHistoricalMap records as standing in the year on the dial, drawn in ink over the faded modern plan
      { id: "ohm-water", type: "fill", source: "ohm", "source-layer": "water_areas", filter: NEVER, paint: { "fill-opacity": 0 } },
      { id: "ohm-bldg", type: "fill", source: "ohm", "source-layer": "buildings", minzoom: 13, filter: NEVER, paint: { "fill-opacity": 0 } },
      { id: "ohm-other", type: "line", source: "ohm", "source-layer": "other_lines", minzoom: 12, filter: NEVER, paint: { "line-width": w(0.5, 1.2, 2.4), "line-opacity": 0 } },
      { id: "ohm-road", type: "line", source: "ohm", "source-layer": "transport_lines", filter: NEVER, layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-width": ["interpolate", ["exponential", 1.5], ["zoom"], 10, 0.5, 14, ["match", ["get", "type"], ["motorway", "trunk", "primary", "secondary"], 2.2, ["footway", "path", "steps", "track"], 0.7, 1.4], 18, ["match", ["get", "type"], ["motorway", "trunk", "primary", "secondary"], 7, ["footway", "path", "steps", "track"], 1.6, 4]], "line-opacity": 0 } },
      { id: "ohm-rail", type: "line", source: "ohm", "source-layer": "transport_lines", filter: NEVER, paint: { "line-width": w(0.9, 1.8, 3), "line-dasharray": [4, 2.5], "line-opacity": 0 } },
      { id: "ohm-name", type: "symbol", source: "ohm", "source-layer": "transport_lines", minzoom: 15, filter: NEVER, layout: { "symbol-placement": "line", "text-field": ["get", "name"], "text-font": FONT_I, "text-size": 10.5, "text-letter-spacing": 0.05 }, paint: { "text-halo-width": 1.3, "text-opacity": 0 } },
      { id: "ring", type: "line", source: "ring", paint: { "line-width": 1.2, "line-dasharray": [3, 4], "line-opacity": 0.5 } },
      { id: "route-case", type: "line", source: "route", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-width": 9, "line-color": "#fff", "line-opacity": 0.85 } },
      { id: "route", type: "line", source: "route", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-width": 5 } },
      { id: "road-name", type: "symbol", source: "omt", "source-layer": "transportation_name", minzoom: 14, layout: { "symbol-placement": "line", "text-field": ["coalesce", ["get", "name_en"], ["get", "name"]], "text-font": FONT, "text-size": 11, "text-letter-spacing": 0.04 }, paint: { "text-halo-width": 1.4 } },
      { id: "water-name", type: "symbol", source: "omt", "source-layer": "water_name", layout: { "text-field": ["coalesce", ["get", "name_en"], ["get", "name"]], "text-font": FONT_I, "text-size": 12, "text-letter-spacing": 0.08, "text-max-width": 6 }, paint: { "text-halo-width": 1.2 } },
      { id: "place", type: "symbol", source: "omt", "source-layer": "place", filter: cls("city", "town", "village", "suburb", "neighbourhood", "hamlet"), layout: { "text-field": ["coalesce", ["get", "name_en"], ["get", "name"]], "text-font": FONT, "text-size": ["match", ["get", "class"], "city", 17, "town", 15, 12], "text-transform": ["match", ["get", "class"], ["suburb", "neighbourhood"], "uppercase", "none"], "text-letter-spacing": ["match", ["get", "class"], ["suburb", "neighbourhood"], 0.12, 0.02], "text-max-width": 7 }, paint: { "text-halo-width": 1.6 } },
      { id: "find-label", type: "symbol", source: "finds", layout: { "text-field": ["get", "title"], "text-font": FONT_B, "text-size": 11.5, "text-offset": [0, 1.55], "text-anchor": "top", "text-max-width": 9, "text-optional": true, "symbol-sort-key": ["get", "order"], "text-padding": 6 }, paint: { "text-halo-width": 1.6 } },
    ],
  };
}
const empty = () => ({ type: "FeatureCollection", features: [] });
const point = (f, props) => ({ type: "Feature", geometry: { type: "Point", coordinates: [f.lon, f.lat] }, properties: props });

export function createMap(container, loc, { onSelect, onReady }) {
  const maplibregl = window.maplibregl;
  const map = new maplibregl.Map({
    container, style: style(), center: [loc.lon, loc.lat], zoom: 14.3, minZoom: 9.5, maxZoom: 18.5, maxPitch: 72,
    attributionControl: false, fadeDuration: 150, dragRotate: true, pitchWithRotate: false, touchPitch: false,
  });
  map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-right");
  map.touchZoomRotate.enableRotation();

  let ready = false, finds = [], s = 0, is3d = false, last = null, lastSky = "", pins = new Map(), selId = null, patKey = "", printed = null;
  // a scanned period sheet laid over the drawn map: two layers, so one sheet can give way to the next
  let ohmYear = null, ohmAt = 0, ohmT = 0, ohmRich = 0;
  let sheetKey = null, sheetTop = -1, sheetK = 0, sheetLive = 0, sheetT = 0, sheetStage = 0, sheetPending;
  const sheetIds = slot => ["sheet-" + slot + "-0", "sheet-" + slot + "-1"], sheetParts = [0, 0];
  const sheetSet = (slot, k) => sheetIds(slot).forEach((id, j) => { if (map.getLayer(id)) map.setPaintProperty(id, "raster-opacity", j < sheetParts[slot] ? k : 0, { validate: false }); });
  const sheetPaint = () => { for (const i of [0, 1]) sheetSet(i, i === sheetTop ? sheetK : 0); sheetLive = sheetTop >= 0 ? sheetK : 0; };
  const set = (id, prop, v) => map.setPaintProperty(id, prop, v, { validate: false });
  const here = document.createElement("div"); here.className = "here-dot"; here.innerHTML = "<i></i>";
  const marker = new maplibregl.Marker({ element: here }).setLngLat([loc.lon, loc.lat]).addTo(map);

  function ring(c) {
    const pts = []; for (let b = 0; b <= 360; b += 3) { const p = destination(c, b, RADIUS_M); pts.push([p.lon, p.lat]); }
    map.getSource("ring").setData({ type: "Feature", geometry: { type: "LineString", coordinates: pts }, properties: {} });
  }

  function presenceExpr(T, max) {
    const k = ["max", 0, ["min", 1, ["min", ["+", ["/", ["-", T, ["get", "a"]], FADE], 1], ["+", ["/", ["-", ["get", "b"], T], FADE], 1]]]];
    return max === 1 ? k : ["*", k, max];
  }

  const api = {
    map,
    /** Recolour everything for an era. modern is 0..1 (the user's toggle, eased). */
    applyEra(e, modern) {
      last = [e, modern]; s = e.s;
      if (!ready) return;
      const oh = e.ya > 6000 ? 0 : Math.min(1, Math.max(0, (e.ya - 12) / 10)), told = oh * ohmRich; // where the dated record is full, it replaces the faded modern plan
      const g = e.ghost * modern * (1 - 0.85 * told), ink = rgb(e.label), halo = rgb(e.halo), bare = (1 - sheetLive) * (1 - told); // a scanned sheet carries its own lettering
      const sc = e.scene || { k: 0 };
      set("bg", "background-color", rgb(e.land));
      set("forest", "background-opacity", e.forest * (1 - sc.k) * 0.9);
      set("paleo", "background-opacity", sc.k);
      if (sc.k) {
        set("paleo", "background-color", rgb(sc.color));
        if (sc.key !== patKey) { patKey = sc.key; map.setPaintProperty("paleo-pat", "background-pattern", "pat-" + PATTERN[sc.key]); }
      }
      set("paleo-pat", "background-opacity", sc.k * 0.95);
      // printed-map eras letter their names in italics
      const pr = e.serif > 0.5;
      if (pr !== printed) { printed = pr; for (const id of ["place", "road-name"]) { map.setLayoutProperty(id, "text-font", pr ? FONT_I : FONT); } map.setLayoutProperty("place", "text-letter-spacing", pr ? 0.14 : 0.02); }
      set("cover", "fill-color", rgb(e.green));
      set("park", "fill-color", rgb(e.green)); set("park", "fill-opacity", 0.45 * Math.max(g, 0.25));
      const wet = (1 - sc.k) + sc.k * g * 0.5; // today's rivers and shores step back once the old land takes over
      set("water", "fill-color", rgb(e.water)); set("water", "fill-opacity", wet);
      set("stream", "line-color", rgb(e.water)); set("stream", "line-opacity", wet);
      [["shore", 0.75], ["shore2", 0.4], ["shore3", 0.22]].forEach(([id, a]) => { set(id, "line-color", rgb(e.casing)); set(id, "line-opacity", a * e.rule * wet); });
      set("hill", "hillshade-exaggeration", (0.15 + e.relief * 0.5) * (1 - sc.k * (sc.flat || 0)));
      set("hill", "hillshade-shadow-color", rgb(e.label, 0.55)); set("hill", "hillshade-highlight-color", rgb(e.halo, 0.6)); set("hill", "hillshade-accent-color", rgb(e.label, 0.3));
      set("bldg", "fill-color", rgb(e.bldg)); set("bldg", "fill-opacity", is3d ? 0 : g * (0.95 - 0.3 * e.ink));
      set("bldg3d", "fill-extrusion-color", rgb(e.bldg)); set("bldg3d", "fill-extrusion-opacity", Math.min(0.92, g) * bare);
      const ribbon = g * (1 - e.ink), drawn = Math.min(1, g * 1.5) * e.ink;
      for (const id of ["minor", "major"]) { set(id, "line-color", rgb(e.road)); set(id, "line-opacity", ribbon); }
      for (const id of ["minor-case", "major-case"]) { set(id, "line-color", rgb(e.casing)); set(id, "line-opacity", ribbon); }
      for (const id of ["minor-ink", "major-ink"]) { set(id, "line-color", rgb(e.casing)); set(id, "line-opacity", drawn); }
      set("path", "line-color", rgb(e.casing)); set("path", "line-opacity", g * 0.8);
      set("rail", "line-color", rgb(e.label)); set("rail", "line-opacity", g * 0.6);
      for (const id of ["road-name", "place", "water-name"]) { set(id, "text-color", ink); set(id, "text-halo-color", halo); }
      set("road-name", "text-opacity", g * 0.9 * bare); set("place", "text-opacity", Math.pow(g, 0.6) * bare); set("water-name", "text-opacity", (0.55 + 0.35 * Math.max(g, 0.4)) * bare * wet);
      // OpenHistoricalMap: shown once the dial has left the present, filtered to the year
      const year = Math.floor(NOW - e.ya);
      if (oh > 0 && year !== ohmYear && performance.now() - ohmAt > 90) {
        ohmYear = year; ohmAt = performance.now();
        map.setFilter("ohm-water", standing(year, null, false), { validate: false });
        map.setFilter("ohm-bldg", standing(year), { validate: false });
        map.setFilter("ohm-other", standing(year), { validate: false });
        map.setFilter("ohm-road", standing(year, ["in", ["get", "type"], ["literal", ROADS]]), { validate: false });
        map.setFilter("ohm-rail", standing(year, ["in", ["get", "type"], ["literal", RAILS]]), { validate: false });
        map.setFilter("ohm-name", standing(year, ["all", ["has", "name"], ["in", ["get", "type"], ["literal", ROADS]]]), { validate: false });
      } else if (oh > 0 && year !== ohmYear) { clearTimeout(ohmT); ohmT = setTimeout(() => last && api.applyEra(...last), 110); } // come back for the year the throttle skipped
      set("ohm-water", "fill-color", rgb(e.water)); set("ohm-water", "fill-opacity", oh * 0.9);
      set("ohm-bldg", "fill-color", rgb(e.label)); set("ohm-bldg", "fill-opacity", oh * 0.72);
      for (const id of ["ohm-other", "ohm-road", "ohm-rail"]) { set(id, "line-color", rgb(e.label)); set(id, "line-opacity", oh * (id === "ohm-other" ? 0.7 : 0.9)); }
      set("ohm-name", "text-color", ink); set("ohm-name", "text-halo-color", halo); set("ohm-name", "text-opacity", oh * (1 - sheetLive));
      set("ring", "line-color", ink);
      set("route", "line-color", rgb(e.accent)); set("route-case", "line-color", halo);
      set("find-label", "text-color", ink); set("find-label", "text-halo-color", halo);
      for (const f of finds) { // pins come and go with their time
        const pin = pins.get(f.id); if (!pin) continue;
        const p = presence(f, e.s);
        if (Math.abs(p - pin.p) < 0.01 && (p > 0) === (pin.p > 0)) continue;
        pin.p = p; pin.el.style.setProperty("--p", p.toFixed(2)); pin.el.style.visibility = p > 0.02 ? "visible" : "hidden"; pin.root.style.pointerEvents = p > 0.35 ? "auto" : "none";
      }
      set("find-label", "text-opacity", presenceExpr(e.s, 1));
      if (is3d) {
        const key = rgb(e.skyTop) + rgb(e.skyLow);
        if (key !== lastSky) { lastSky = key; map.setSky({ "sky-color": rgb(e.skyTop), "horizon-color": rgb(e.skyLow), "fog-color": rgb(e.skyLow), "sky-horizon-blend": 0.7, "horizon-fog-blend": 0.7, "fog-ground-blend": 0.35 }); }
      }
    },
    setFinds(list) {
      finds = list;
      if (!ready) return;
      const max = Math.max(1, ...list.map(f => f.rank || 1)), shown = list.filter(f => !f.underfoot);
      map.getSource("finds").setData({ type: "FeatureCollection", features: shown.map(f => { const [a, b] = f.win; return point(f, { id: f.id, title: f.title, a, b, order: f.dist }); }) });
      for (const pin of pins.values()) pin.marker.remove();
      pins = new Map();
      shown.forEach((f, i) => {
        const root = document.createElement("div"), el = document.createElement("button");
        root.className = "pin-root"; root.style.zIndex = String(200 - i);
        el.className = "pin" + ((f.rank || 1) / max > 0.55 || f.curated ? "" : " s"); el.setAttribute("aria-label", f.title); el.innerHTML = svg(f.icon);
        el.addEventListener("click", ev => { ev.stopPropagation(); onSelect(f); });
        root.appendChild(el);
        pins.set(f.id, { root, el, p: -1, marker: new maplibregl.Marker({ element: root }).setLngLat([f.lon, f.lat]).addTo(map) });
      });
      api.setSelected(finds.find(f => f.id === selId) || null);
      if (last) api.applyEra(...last);
    },
    setSelected(f) {
      pins.get(selId)?.el.classList.remove("sel");
      selId = f && !f.underfoot ? f.id : null;
      pins.get(selId)?.el.classList.add("sel");
    },
    /** Lay a period sheet over the map, or take it away. piece: { key, parts: [{ url, coords }] } from topo.loadSheet. */
    setSheet(piece) {
      if (!ready) { sheetPending = piece; return; }
      if ((piece?.key || null) === sheetKey) return;
      sheetKey = piece?.key || null; clearTimeout(sheetT); sheetStage = 0;
      if (!piece) { sheetTop = -1; sheetPaint(); if (last) api.applyEra(...last); return; }
      const slot = sheetTop === 0 ? 1 : 0, ids = sheetIds(slot);
      sheetSet(slot, 0); sheetParts[slot] = piece.parts.length;
      piece.parts.forEach((part, j) => { // the wide piece first, the close one over it
        const id = ids[j];
        if (map.getSource(id)) map.getSource(id).updateImage({ url: part.url, coordinates: part.coords });
        else {
          map.addSource(id, { type: "image", url: part.url, coordinates: part.coords });
          map.addLayer({ id, type: "raster", source: id, paint: { "raster-opacity": 0, "raster-opacity-transition": { duration: 450, delay: 0 }, "raster-fade-duration": 0, "raster-resampling": "linear" } }, "ring");
        }
        map.moveLayer(id, "ring"); // the incoming sheet comes in over the outgoing one
      });
      sheetStage = 1;
      sheetT = setTimeout(() => {
        sheetTop = slot; sheetStage = 2; sheetSet(slot, sheetK); sheetLive = sheetK;
        if (last) api.applyEra(...last);
        sheetT = setTimeout(() => { sheetStage = 0; sheetPaint(); }, 520);
      }, 160);
    },
    /** How strongly the sheet shows, 0..1. */
    setSheetLevel(k) {
      if (Math.abs(k - sheetK) < 0.004) return;
      sheetK = k;
      if (!ready || sheetTop < 0) return;
      if (sheetStage === 2) { sheetSet(sheetTop, k); sheetLive = k; } else sheetPaint();
    },
    setRoute(coords) { if (ready) map.getSource("route").setData(coords ? { type: "Feature", geometry: { type: "LineString", coordinates: coords }, properties: {} } : empty()); },
    fitRoute(coords, pad) {
      const b = coords.reduce((b, c) => b.extend(c), new maplibregl.LngLatBounds(coords[0], coords[0]));
      map.fitBounds(b, { padding: pad, duration: 900, maxZoom: 16.5, pitch: map.getPitch(), bearing: map.getBearing() });
    },
    set3D(on) {
      is3d = on; lastSky = "";
      map.setLayoutProperty("bldg3d", "visibility", on ? "visible" : "none");
      if (on) { map.setTerrain({ source: "dem", exaggeration: 1.5 }); map.easeTo({ pitch: 62, zoom: Math.max(map.getZoom(), 15), duration: 1100 }); }
      else { map.easeTo({ pitch: 0, bearing: 0, duration: 900 }); map.once("moveend", () => { if (!is3d) map.setTerrain(null); }); map.setSky(undefined); }
      if (last) api.applyEra(...last);
    },
    setLocation(l, recenter) {
      loc = l; marker.setLngLat([l.lon, l.lat]);
      if (ready) ring(l);
      if (recenter) map.easeTo({ center: [l.lon, l.lat], zoom: Math.max(map.getZoom(), 14.3), duration: 800 });
    },
    showFind(f, pad) { map.easeTo({ center: [f.lon, f.lat], zoom: Math.max(map.getZoom(), f.dist > 3000 ? 13 : 14.5), offset: [(pad.left - pad.right) / 2, (pad.top - pad.bottom) / 2], duration: 900 }); },
    overview() { const d = RADIUS_M * 1.05, a = destination(loc, 315, d * 1.414), b = destination(loc, 135, d * 1.414); map.fitBounds([[a.lon, a.lat], [b.lon, b.lat]], { duration: 1200, pitch: map.getPitch() }); },
    resize() { map.resize(); },
  };

  map.on("load", () => {
    for (const name of TEXTURES) map.addImage("pat-" + name, texture(name), { pixelRatio: 2 });
    map.addLayer({ id: "forest", type: "background", paint: { "background-pattern": "pat-trees", "background-opacity": 0 } }, "cover");
    map.addLayer({ id: "paleo", type: "background", paint: { "background-color": "#77736c", "background-opacity": 0 } }, "hill");
    map.addLayer({ id: "paleo-pat", type: "background", paint: { "background-pattern": "pat-hatch", "background-opacity": 0 } }, "water");
    ready = true; ring(loc);
    container.querySelector(".maplibregl-ctrl-attrib")?.classList.remove("maplibregl-compact-show");
    if (last) api.applyEra(...last);
    api.setFinds(finds);
    if (sheetPending) api.setSheet(sheetPending);
    onReady?.();
  });
  // is the dated record full enough here to stand on its own? Counted from the tiles in view whenever the map settles.
  map.on("idle", () => {
    if (!last || !map.isSourceLoaded("ohm")) return;
    let n = 0;
    try { n = map.querySourceFeatures("ohm", { sourceLayer: "transport_lines", filter: ["has", "start_decdate"] }).length + map.querySourceFeatures("ohm", { sourceLayer: "buildings", filter: ["has", "start_decdate"] }).length; } catch { return; }
    const rich = n >= 80 ? 1 : 0;
    if (rich !== ohmRich) { ohmRich = rich; api.applyEra(...last); }
  });
  map.on("click", ev => {
    const p = ev.point, hits = map.queryRenderedFeatures([[p.x - 10, p.y - 10], [p.x + 10, p.y + 10]], { layers: ["find-label"] });
    const f = hits.map(h => finds.find(x => x.id === h.properties.id)).find(f => f && presence(f, s) >= 0.35);
    onSelect(f || null);
  });
  // pins shrink when the whole radius is in view; the compass rose follows the map
  const root = document.documentElement.style;
  const view = () => { root.setProperty("--pin-zoom", Math.min(1, Math.max(0.62, 0.62 + (map.getZoom() - 11.5) * 0.19)).toFixed(2)); root.setProperty("--bearing", (-map.getBearing()).toFixed(1) + "deg"); };
  map.on("zoom", view); map.on("rotate", view); view();
  map.on("error", e => console.warn("map", e.error?.message || e));
  return api;
}
