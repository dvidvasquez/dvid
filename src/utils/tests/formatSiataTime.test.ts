import assert from "node:assert/strict";
import test from "node:test";
import { formatSiataTime } from "../formatSiataTime";

test("pasa a la hora de Colombia, aunque en UTC ya sea el dia siguiente", () => {
  assert.equal(formatSiataTime(Date.UTC(2026, 11, 19, 0, 6) / 1000), "2026-12-18 19:06");
});

test("rellena con ceros", () => {
  assert.equal(formatSiataTime(Date.UTC(2026, 0, 2, 8, 5) / 1000), "2026-01-02 03:05");
});
