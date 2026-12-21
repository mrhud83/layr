// The you-are-here ring's recipe and runes (src/corner/ring.js): recipes are always valid and
// kept within their limits, the presets are distinct, and the runes are drawn the same each load,
// stay in their box, and never make a plain upright cross.
import test from "node:test";
import assert from "node:assert/strict";
import { validRing, glyphs, presetOf, PRESETS, MATS, GLYPHS, GLOWS, BANDS } from "../src/corner/ring.js";

test("a ring recipe is always whole and within its limits", () => {
  for (const bad of [null, 7, "x", {}, { mat: "gold", glyph: "latin", glow: "pink", size: 99, band: "spiky" }, { size: -3 }, { size: "nope" }]) {
    const r = validRing(bad);
    assert.ok(MATS[r.mat] && GLYPHS[r.glyph] && GLOWS[r.glow] && BANDS[r.band]);
    assert.ok(r.size >= 2.5 && r.size <= 4, `size ${r.size}`);
  }
  assert.equal(validRing({ size: 3.6 }).size, 3.6);
});

test("the presets are distinct and recognised", () => {
  const keys = Object.keys(PRESETS);
  assert.ok(keys.length >= 3 && keys.length <= 4);
  const seen = new Set();
  for (const k of keys) {
    const r = validRing(PRESETS[k]);
    assert.equal(presetOf(r), k);
    const sig = JSON.stringify(r); assert.ok(!seen.has(sig)); seen.add(sig);
  }
  assert.equal(presetOf(validRing({ ...PRESETS[keys[0]], glow: "violet" })), null);
});

test("runes: the same each load, inside their box, no plain upright cross", () => {
  for (const hand of Object.keys(GLYPHS)) {
    const a = glyphs(hand, 14), b = glyphs(hand, 14);
    assert.deepEqual(a, b);
    assert.equal(a.length, 14);
    for (const S of a) {
      assert.ok(S.length >= 2, "each rune has a few strokes");
      for (const s of S) {
        const pts = s.k === "l" ? s.p : [s.c];
        for (const [x, y] of pts) assert.ok(x > -0.15 && x < 1.15 && y > -0.15 && y < 1.15, `${hand} point ${x},${y}`);
      }
      // a level stroke straight through the middle of an upright one would make a cross
      const lines = S.filter((s) => s.k === "l" && s.p.length === 2);
      const up = lines.filter((s) => Math.abs(s.p[1][0] - s.p[0][0]) < 0.02 && Math.abs(s.p[1][1] - s.p[0][1]) > 0.6);
      const level = lines.filter((s) => Math.abs(s.p[1][1] - s.p[0][1]) < 0.02 && Math.abs(s.p[1][0] - s.p[0][0]) > 0.4);
      for (const u of up) for (const l of level) {
        const x = u.p[0][0], y = l.p[0][1], crosses = Math.min(l.p[0][0], l.p[1][0]) < x - 0.1 && Math.max(l.p[0][0], l.p[1][0]) > x + 0.1 && y > 0.3 && y < 0.7;
        assert.ok(!crosses, `${hand}: a plain cross`);
      }
    }
  }
  assert.notDeepEqual(glyphs("stave", 6), glyphs("whorl", 6));
});
