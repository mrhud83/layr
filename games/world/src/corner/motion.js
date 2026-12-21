// The phone's motion and compass readings need a permission on iOS (asked from a tap, once).
// Street view's "look with phone" and the you-are-here marker's heading share the one answer, so
// the visitor is never asked twice.
let answer = null;   // a promise of "granted" | "denied" | "missing", once asked

const DOE = () => (typeof DeviceOrientationEvent !== "undefined" ? DeviceOrientationEvent : null);

/// True when readings need a tap-asked permission that has not been asked yet (iOS).
export const motionNeedsAsk = () => { const D = DOE(); return !!D && typeof D.requestPermission === "function" && !answer; };

/// Ask for the readings: call from a tap. Elsewhere than iOS there is nothing to ask.
export function askMotion() {
  const D = DOE();
  if (!D) return Promise.resolve("missing");
  if (typeof D.requestPermission !== "function") return Promise.resolve("granted");
  if (!answer) {
    let p; try { p = Promise.resolve(D.requestPermission()); } catch (e) { p = Promise.reject(e); }   // called within the tap
    answer = p.then((r) => (r === "granted" ? "granted" : "denied"), () => "denied");
  }
  return answer;
}
