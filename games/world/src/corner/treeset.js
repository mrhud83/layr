// Which trees the corner draws. The scanned trees (trees.js) are the default; the painted blob
// trees with seasons and their own ink (painttrees.js) are still being worked on and show with
// ?trees=paint.
import * as scan from "./trees.js";
import * as paint from "./painttrees.js";

export const PAINT = typeof location !== "undefined" && new URLSearchParams(location.search).get("trees") === "paint";
const T = PAINT ? paint : scan;
export const KINDS = T.KINDS;
export const loadTrees = (...a) => T.loadTrees(...a);
export const buildTrees = (...a) => T.buildTrees(...a);
