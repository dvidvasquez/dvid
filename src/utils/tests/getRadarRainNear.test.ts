import assert from "node:assert/strict";
import test from "node:test";
import { getRadarRainNear } from "../getRadarRainNear";

/** Imagen 3x3 transparente con un pixel de color en (cx, cy). */
function image(cx: number, cy: number, rgba: [number, number, number, number]): number[] {
  const data = new Array<number>(3 * 3 * 4).fill(0);
  data.splice((cy * 3 + cx) * 4, 4, ...rgba);
  return data;
}

test("encuentra la lluvia dentro del radio", () => {
  assert.equal(getRadarRainNear(image(2, 2, [40, 200, 60, 255]), 3, 3, 1, 1, 1), "moderate");
});

test("no ve la lluvia fuera del radio ni fuera de la imagen", () => {
  assert.equal(getRadarRainNear(image(2, 2, [40, 200, 60, 255]), 3, 3, 0, 0, 1), "none");
  assert.equal(getRadarRainNear(image(0, 0, [60, 90, 220, 255]), 3, 3, 0, 0, 2), "light");
});
