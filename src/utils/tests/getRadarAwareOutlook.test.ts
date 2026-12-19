import assert from "node:assert/strict";
import test from "node:test";
import { getRadarAwareOutlook } from "../getRadarAwareOutlook";

const model = "Sin lluvia prevista en las próximas 8 horas";

test("si el radar ve lluvia lo dice en lugar del modelo", () => {
  assert.equal(getRadarAwareOutlook(model, false, "heavy"), "Lluvia fuerte ahora, según el radar del SIATA");
});

test("si el modelo dice que llueve y el radar no ve nada, se corrige", () => {
  assert.equal(
    getRadarAwareOutlook("Está lloviendo y seguiría así las próximas 6 horas", true, "none"),
    "El radar no muestra lluvia aquí en este momento",
  );
});

test("sin contradiccion o sin radar queda la frase del modelo", () => {
  assert.equal(getRadarAwareOutlook(model, false, "none"), model);
  assert.equal(getRadarAwareOutlook(model, true, undefined), model);
});
