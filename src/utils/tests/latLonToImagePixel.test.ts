import assert from "node:assert/strict";
import test from "node:test";
import { latLonToImagePixel } from "../latLonToImagePixel";

const bounds = { north: 7.3, south: 5.1, east: -74.3, west: -76.6 };

test("las esquinas y el centro caen donde deben", () => {
  assert.deepEqual(latLonToImagePixel(7.3, -76.6, bounds, 515, 496), { x: 0, y: 0 });
  assert.deepEqual(latLonToImagePixel(6.74, -76.02, bounds, 515, 496), { x: 129, y: 126 });
});

test("fuera de la imagen devuelve null", () => {
  assert.equal(latLonToImagePixel(8, -75.5, bounds, 515, 496), null);
  assert.equal(latLonToImagePixel(6, -74.3, bounds, 515, 496), null);
});
