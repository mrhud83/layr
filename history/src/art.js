// Deep Time art: screenprint-style illustrations (drawn by Claude, given a
// print-grain texture here) and a small set of icons for map pins and
// placeholders. Everything is SVG shown through <img src="data:...">, where
// scripts never run.

export const INK = "#1b1b1b";
export const CREAM = "#f3ede2";
export const ORANGE = "#f2542d";

// 24×24 filled silhouettes.
export const ICONS = {
  ship: "M11 2h1.2v1.5L16 5l-3.8 1.3V8l4.8 1-4.8 1.1V12h6.3l-2 4.5H6.6L4 12h7V2Zm-1 3.2V12H6.5L10 5.2ZM2 18.2c1.6 0 2.4 1.3 4 1.3s2.4-1.3 4-1.3 2.4 1.3 4 1.3 2.4-1.3 4-1.3 2.4 1.3 4 1.3V21c-1.6 0-2.4-1.3-4-1.3S15.6 21 14 21s-2.4-1.3-4-1.3S7.6 21 6 21s-2.4-1.3-4-1.3v-1.5Z",
  hall: "M12 2 3 7v1.5h18V7l-9-5Zm0 2.2 1.4.8h-2.8l1.4-.8ZM5 10h2v7H5v-7Zm4 0h2v7H9v-7Zm4 0h2v7h-2v-7Zm4 0h2v7h-2v-7ZM3 18.5h18V21H3v-2.5Z",
  house: "M12 3 2.5 11H5v10h5.5v-6h3v6H19V11h2.5L12 3Z",
  church: "M11 1h2v2h2v2h-2v2.3l5 3.7V22h-4.5v-5a1.5 1.5 0 0 0-3 0v5H6V11l5-3.7V5H9V3h2V1Z",
  train: "M7 3h10a3 3 0 0 1 3 3v9a3 3 0 0 1-2.2 2.9L19.5 21h-2.3l-1.6-3H8.4l-1.6 3H4.5l1.7-3.1A3 3 0 0 1 4 15V6a3 3 0 0 1 3-3Zm-.5 3v5h11V6h-11Zm1.5 7.5a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Zm8 0a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Z",
  factory: "M2 21V9l6 3.5V9l6 3.5V4h3v8.5l5 .5v8H2Zm4-5v2h2v-2H6Zm5 0v2h2v-2h-2Zm5 0v2h2v-2h-2Z",
  bridge: "M1 9h22v2h-1.2v4.8c-1.1-2.6-3-4.3-4.8-4.6V15c-1.3-1.6-3-2.5-5-2.5S8.3 13.4 7 15v-3.8c-1.8.3-3.7 2-4.8 4.6V11H1V9Zm0 10c1.8 0 2.7-1.3 4.5-1.3S8.2 19 10 19s2.7-1.3 4.5-1.3S17.2 19 19 19s2.7-1.3 4-1.3V20c-1.3 0-2.2 1.3-4 1.3s-2.7-1.3-4.5-1.3-2.7 1.3-4.5 1.3-2.7-1.3-4.5-1.3S2.8 21.3 1 21.3V19Z",
  battle: "M3 3l7.5 7.5-1.4 1.4-1.1-1.1-2.8 2.8 1.4 1.4-1.4 1.4-4-4 1.4-1.4 1.4 1.4 2.8-2.8L3 4.4V3Zm18 0v1.4l-9.3 9.3 1.4 1.4 1.4-1.4 1.4 1.4-1.4 1.4 1.4 1.4 1.4-1.4 1.4 1.4-4 4-1.4-1.4 1.4-1.4-1.4-1.4-1.4 1.4-1.4-1.4L19.6 3H21Z",
  person: "M12 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7ZM5 21c0-4.4 3.1-8 7-8s7 3.6 7 8H5Z",
  canoe: "M1.5 13.5c3.5 1.6 7 2.3 10.5 2.3s7-.7 10.5-2.3c-1 3.4-5.5 5.6-10.5 5.6S2.5 16.9 1.5 13.5ZM14.3 2.6l1.3.5-3.7 11.2-1.3-.5 3.7-11.2Zm-.9 8.8 2.4.8-.6 1.8-2.4-.8.6-1.8Z",
  village: "M6 6 1 12h1.5v8h7v-8H11L6 6Zm12-2-5.5 6.5H14V20h8v-9.5h1.5L18 4Zm-12 9a1.5 1.5 0 0 1 1.5 1.5V20h-3v-5.5A1.5 1.5 0 0 1 6 13Z",
  tree: "M12 2c2.8 0 5 2.2 5 5 1.8.6 3 2.3 3 4.2 0 2.5-2 4.5-4.5 4.5H13V22h-2v-6.3H8.5C6 15.7 4 13.7 4 11.2c0-1.9 1.2-3.6 3-4.2 0-2.8 2.2-5 5-5Z",
  water: "M2 7c1.7 0 2.5-1.5 4-1.5S8.3 7 10 7s2.5-1.5 4-1.5S16.3 7 18 7s2.5-1.5 4-1.5V8c-1.5 0-2.3 1.5-4 1.5S15.5 8 14 8s-2.3 1.5-4 1.5S7.5 8 6 8 3.7 9.5 2 9.5V7Zm0 5.5c1.7 0 2.5-1.5 4-1.5s2.3 1.5 4 1.5 2.5-1.5 4-1.5 2.3 1.5 4 1.5 2.5-1.5 4-1.5v2.5c-1.5 0-2.3 1.5-4 1.5S15.5 13.5 14 13.5 11.7 15 10 15s-2.5-1.5-4-1.5S3.7 15 2 15v-2.5Zm0 5.5c1.7 0 2.5-1.5 4-1.5s2.3 1.5 4 1.5 2.5-1.5 4-1.5 2.3 1.5 4 1.5 2.5-1.5 4-1.5v2.5c-1.5 0-2.3 1.5-4 1.5S15.5 19 14 19s-2.3 1.5-4 1.5S7.5 19 6 19s-2.3 1.5-4 1.5V18Z",
  rock: "M8 5l4 2.5L15 4l7 9-2 7H4l-2-6 6-9Zm1 3.5L6 13h3l2-3-2-1.5Zm6 1L13.5 14H17l-2-4.5Z",
  mammoth: "M9 5c4.5-1 9 1 10.5 5 .6 1.6.5 3.3 0 5V20h-2.3v-3.5h-1.5V20h-2.3v-4H10v4H7.7v-4.3C6.3 14.9 5.5 13.6 5.4 12c-.8.8-1.4 2.2-1.4 3.6 0 1.2.6 2 1.5 2.4l-.6 1.6C3.2 19 2 17.6 2 15.6 2 12.4 4.2 9.5 6 8.2 6.6 6.6 7.6 5.4 9 5Zm-.5 2.8a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z",
  dinosaur: "M15 3c2.2 0 4 1.3 4 3s-1.2 2.4-2.7 2.6l-.3 3.4c2.2 1.1 4.3 3.4 6 7-3-2.3-5.3-3-7-3l.5 4H13l-.4-4h-1.4l-.7 4H8.2l.4-4.5C6 15 3.8 13.2 2 10.5c2.4 1.2 4.6 1.6 6.6 1.3L11 8.6V6c0-1.7 1.8-3 4-3Zm1 1.7a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6Z",
  fossil: "M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm0 2.5a7.5 7.5 0 0 0-1.7 14.8A5 5 0 0 1 12 9.5a2.5 2.5 0 0 1 2.5 2.5 1.3 1.3 0 0 1-1.3 1.3 1.2 1.2 0 0 1-1.2-1.2 1 1 0 0 0-1 1c0 1.7 1.3 3 3 3a4 4 0 0 0 0-8 6.5 6.5 0 0 0-5.7 9.7A7.5 7.5 0 0 1 12 4.5Z",
};
export const ICON_NAMES = Object.keys(ICONS);
const FALLBACK_ICON = { "first-peoples": "village", "ice-age": "mammoth", dinosaurs: "dinosaur", "deep-time": "fossil", early: "ship", "1800s": "house", recent: "person" };
export function iconFor(s) {
  return ICONS[s.icon] ? s.icon : FALLBACK_ICON[s.era] || "person";
}
export function iconSVG(name, fill = INK) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="${fill}" d="${ICONS[name] || ICONS.person}"/></svg>`;
}

// Accept an SVG from Claude only if it is a plain drawing.
export function cleanSVG(svg) {
  if (typeof svg !== "string") return null;
  const s = svg.trim();
  if (!s.startsWith("<svg") || !s.endsWith("</svg>") || s.length > 16000) return null;
  if (/<script|<foreignObject|\son\w+\s*=|javascript:|<image|<use\b|href\s*=|<style|url\((?!#)/i.test(s)) return null;
  return s;
}

// Wrap a drawing in a print texture: slightly rough edges and cream speckle.
export function riso(svg, seed = 3) {
  const inner = svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
  const vb = svg.match(/viewBox="([^"]+)"/)?.[1] || "0 0 400 300";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" preserveAspectRatio="xMidYMid meet">
<defs><filter id="riso" x="-2%" y="-2%" width="104%" height="104%">
<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="${seed}" result="warp"/>
<feDisplacementMap in="SourceGraphic" in2="warp" scale="2.4" xChannelSelector="R" yChannelSelector="G" result="rough"/>
<feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="1" seed="${seed + 7}" result="grain"/>
<feColorMatrix in="grain" type="matrix" values="0 0 0 0 0.953  0 0 0 0 0.929  0 0 0 0 0.886  0 0 0 11 -6.4" result="specks"/>
<feComposite in="specks" in2="rough" operator="in" result="sp"/>
<feMerge><feMergeNode in="rough"/><feMergeNode in="sp"/></feMerge>
</filter></defs>
<g filter="url(#riso)">${inner}</g></svg>`;
}

export function svgSrc(svg) {
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
