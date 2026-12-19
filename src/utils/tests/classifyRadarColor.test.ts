import assert from "node:assert/strict";
import test from "node:test";
import { classifyRadarColor } from "../classifyRadarColor";

test("azul es lluvia debil, verde moderada y amarillo o rojo fuerte", () => {
  assert.equal(classifyRadarColor(60, 90, 220, 255), "light");
  assert.equal(classifyRadarColor(40, 200, 60, 255), "moderate");
  assert.equal(classifyRadarColor(240, 220, 30, 255), "heavy");
  assert.equal(classifyRadarColor(230, 30, 20, 255), "heavy");
});

test("transparente, gris de los anillos o casi negro no es lluvia", () => {
  assert.equal(classifyRadarColor(200, 40, 40, 0), "none");
  assert.equal(classifyRadarColor(110, 110, 115, 255), "none");
  assert.equal(classifyRadarColor(20, 10, 30, 255), "none");
});
