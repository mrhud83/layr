// The Claude artifact build can't read the phone's location (the frame blocks
// it), so the person types where they are once, and it's remembered.
import { geocode } from "./claude-artifact.js";
export { formatDistance, distanceM } from "./place.js";

const KEY = "layrh.place";
const remembered = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "null");
  } catch {
    return null;
  }
};

export function forgetPlace() {
  try {
    localStorage.removeItem(KEY);
  } catch {}
}

export async function getPosition() {
  const known = remembered();
  if (known) return known;
  const place = await askPlace();
  try {
    localStorage.setItem(KEY, JSON.stringify(place));
  } catch {}
  return place;
}

function askPlace() {
  return new Promise((resolve) => {
    const sheet = document.createElement("section");
    sheet.className = "sheet welcome";
    sheet.innerHTML = `<div class="sheet-inner">
      <p class="mark">Layr</p>
      <h1>Where are you?</h1>
      <p class="sub">A street address is best: the closer, the better the story.</p>
      <form>
        <label for="placeInput">Address or place</label>
        <input id="placeInput" type="text" autocomplete="street-address" placeholder="e.g. 717 Queen Street, Alexandria, VA" required />
        <p class="fine problem" hidden></p>
        <div class="actions"><button class="primary" type="submit">Find the story</button></div>
      </form></div>`;
    document.body.append(sheet);
    const form = sheet.querySelector("form");
    const input = sheet.querySelector("input");
    const err = sheet.querySelector(".problem");
    const btn = sheet.querySelector("button");
    input.focus();
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const v = input.value.trim();
      if (!v) return;
      btn.disabled = true;
      btn.textContent = "Finding it…";
      err.hidden = true;
      try {
        const p = await geocode(v);
        if (!p) throw new Error("Couldn't find that place. Try adding the town.");
        sheet.remove();
        resolve({ ...p, typed: v });
      } catch (x) {
        err.textContent = x?.code ? "Claude needs permission first. Choose Allow when asked, then try again." : x.message;
        err.hidden = false;
        btn.disabled = false;
        btn.textContent = "Find the story";
      }
    });
  });
}

export async function reverseGeocode(lat, lon) {
  const p = remembered();
  return { label: p?.label || "", full: p?.typed || p?.label || "" };
}

export async function nearbyWikipedia() {
  return [];
}
