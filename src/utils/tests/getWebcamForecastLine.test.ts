import assert from "node:assert/strict";
import test from "node:test";
import { getWebcamForecastLine } from "../getWebcamForecastLine";

test("compara la foto con el tiempo de la zona", () => {
  assert.equal(
    getWebcamForecastLine({ name: "El Poblado" }, { temperature: 22, wet: true, code: 61 }),
    "Ahora en El Poblado: 22°, lluvia ligera",
  );
});

test("la lluvia la dice el radar cuando hay lectura", () => {
  assert.equal(
    getWebcamForecastLine({ name: "Itagüí" }, { temperature: 21, wet: false, code: 1 }, "heavy"),
    "Ahora en Itagüí: 21°, lluvia fuerte",
  );
});
