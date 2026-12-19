import assert from "node:assert/strict";
import test from "node:test";
import { getConditionInfo } from "../getConditionInfo";

test("si el radar ve lluvia manda su intensidad aunque el modelo diga despejado", () => {
  assert.deepEqual(getConditionInfo(1, "moderate"), { label: "Lluvia moderada", kind: "rain" });
  assert.equal(getConditionInfo(0, "light").label, "Lluvia débil");
  assert.equal(getConditionInfo(0, "heavy").label, "Lluvia fuerte");
});

test("si el radar no ve lluvia no se muestra la lluvia del modelo", () => {
  assert.deepEqual(getConditionInfo(61, "none"), { label: "Nublado", kind: "cloudy" });
  assert.equal(getConditionInfo(1, "none").label, "Mayormente despejado");
});

test("sin lectura del radar se usa el modelo", () => {
  assert.equal(getConditionInfo(61, undefined).label, "Lluvia ligera");
});
