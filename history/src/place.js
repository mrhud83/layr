// Where is the reader? GPS first; a typed address otherwise. Both builds use
// this. (Inside a Claude artifact the frame blocks GPS, so it falls through
// to the address field.)
import * as llm from "./llm.js";
import { placePrompt, labelPrompt } from "./prompts.js";

export function getGPS(timeout = 8000) {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error("no-gps"));
    const t = setTimeout(() => reject(new Error("timeout")), timeout + 500);
    try {
      navigator.geolocation.getCurrentPosition(
        (p) => {
          clearTimeout(t);
          resolve({ lat: p.coords.latitude, lon: p.coords.longitude });
        },
        (e) => {
          clearTimeout(t);
          reject(new Error(e.code === 1 ? "denied" : "unavailable"));
        },
        { enableHighAccuracy: true, timeout, maximumAge: 60000 },
      );
    } catch {
      clearTimeout(t);
      reject(new Error("blocked"));
    }
  });
}

export async function labelFor(point) {
  try {
    const r = await llm.json(labelPrompt(point), { tier: "quick", cacheHours: 24 });
    return String(r?.label || "").slice(0, 80);
  } catch {
    return "";
  }
}

export async function geocode(text) {
  const r = await llm.json(placePrompt(text), { tier: "quick", cacheHours: 24 });
  if (!r?.found || !Number.isFinite(r.lat) || !Number.isFinite(r.lon)) return null;
  return { lat: r.lat, lon: r.lon, label: String(r.label || text).slice(0, 80) };
}

export function distanceM(a, b) {
  const R = 6371000;
  const toR = (d) => (d * Math.PI) / 180;
  const dLat = toR(b.lat - a.lat);
  const dLon = toR(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toR(a.lat)) * Math.cos(toR(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

const IMPERIAL = /^en-(US|LR|MM)$/i.test(navigator.language || "en-US");
export function formatDistance(m) {
  if (m == null || !Number.isFinite(m)) return "";
  if (IMPERIAL) {
    const ft = m * 3.28084;
    if (ft < 60) return "Right here";
    if (ft < 1000) return `${Math.round(ft / 10) * 10} ft`;
    const mi = m / 1609.34;
    return mi < 10 ? `${mi.toFixed(1)} mi` : `${Math.round(mi)} mi`;
  }
  if (m < 20) return "Right here";
  if (m < 1000) return `${Math.round(m / 10) * 10} m`;
  if (m < 10000) return `${(m / 1000).toFixed(1)} km`;
  return `${Math.round(m / 1000)} km`;
}

// Walking directions in Apple Maps (opens outside the app).
export function directionsUrl(s) {
  return `https://maps.apple.com/?daddr=${s.lat},${s.lon}&dirflg=w`;
}
