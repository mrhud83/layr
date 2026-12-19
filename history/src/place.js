// Where am I, and what do the free public sources already know about it?
// These are starting points for Claude's research, not the stories themselves.

// The web build reads real GPS, so there is no typed place to forget.
export const forgetPlace = null;

export function getPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error("Location isn't available on this device."));
    navigator.geolocation.getCurrentPosition(
      (p) => resolve({ lat: p.coords.latitude, lon: p.coords.longitude, accuracy: p.coords.accuracy }),
      (e) => reject(new Error(e.code === 1 ? "Location permission was declined." : "Couldn't get your location.")),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 },
    );
  });
}

async function getJSON(url, timeoutMs = 8000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const r = await fetch(url, { signal: ctrl.signal, headers: { Accept: "application/json" } });
    if (!r.ok) throw new Error(String(r.status));
    return await r.json();
  } finally {
    clearTimeout(t);
  }
}

// Street-level address for the point (OpenStreetMap Nominatim).
export async function reverseGeocode(lat, lon) {
  try {
    const j = await getJSON(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&addressdetails=1&lat=${lat}&lon=${lon}`,
    );
    const a = j.address || {};
    const street = [a.house_number, a.road].filter(Boolean).join(" ");
    const area = a.neighbourhood || a.suburb || a.quarter || a.hamlet || a.village || "";
    const town = a.city || a.town || a.village || a.county || "";
    return {
      label: [street || area, town].filter(Boolean).join(", ") || j.display_name || "",
      full: j.display_name || "",
      street,
      area,
      town,
      state: a.state || "",
      country: a.country || "",
    };
  } catch {
    return { label: "", full: "" };
  }
}

// Wikipedia articles tagged with coordinates near the point, with short extracts.
export async function nearbyWikipedia(lat, lon, radius = 1500) {
  try {
    const geo = await getJSON(
      `https://en.wikipedia.org/w/api.php?action=query&list=geosearch&gscoord=${lat}%7C${lon}&gsradius=${radius}&gslimit=25&format=json&origin=*`,
    );
    const hits = geo?.query?.geosearch || [];
    if (!hits.length) return [];
    const ids = hits.slice(0, 15).map((h) => h.pageid).join("|");
    const ex = await getJSON(
      `https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exintro=1&explaintext=1&exsentences=4&pageids=${ids}&format=json&origin=*`,
    );
    const pages = ex?.query?.pages || {};
    return hits.slice(0, 15).map((h) => ({
      title: h.title,
      distance_m: Math.round(h.dist),
      url: `https://en.wikipedia.org/?curid=${h.pageid}`,
      extract: (pages[h.pageid]?.extract || "").slice(0, 700),
    }));
  } catch {
    return [];
  }
}

export function distanceM(a, b) {
  const R = 6371000;
  const toR = (d) => (d * Math.PI) / 180;
  const dLat = toR(b.lat - a.lat);
  const dLon = toR(b.lon - a.lon);
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(toR(a.lat)) * Math.cos(toR(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

export function formatDistance(m) {
  if (m == null || Number.isNaN(m)) return "";
  if (m < 60) return "Right here";
  if (m < 1000) return `${Math.round(m / 10) * 10} m`;
  return `${(m / 1000).toFixed(m < 10000 ? 1 : 0)} km`;
}
