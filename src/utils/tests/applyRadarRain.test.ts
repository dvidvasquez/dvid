import assert from "node:assert/strict";
import test from "node:test";
import { applyRadarRain } from "../applyRadarRain";

const snapshots = {
  a: { temperature: 21, wet: false, code: 1 },
  b: { temperature: 19, wet: true, code: 61 },
  c: { temperature: 20, wet: true, code: 61 },
};

test("el radar decide que zonas estan mojadas", () => {
  const next = applyRadarRain(snapshots, { a: "moderate", b: "none" });
  assert.equal(next.a.wet, true);
  assert.equal(next.b.wet, false);
  assert.equal(next.c.wet, true);
});

test("sin lectura del radar no cambia nada", () => {
  assert.equal(applyRadarRain(snapshots, null), snapshots);
});
