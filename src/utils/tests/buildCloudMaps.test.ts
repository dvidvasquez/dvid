import assert from "node:assert/strict";
import test from "node:test";
import { buildCloudMaps, GIBS_HOST } from "../buildCloudMaps";

const now = Date.UTC(2026, 11, 19, 0, 47, 30);

test("entrega 13 cuadros de nubes, cada 10 minutos y en orden", () => {
  const maps = buildCloudMaps(now);
  assert.equal(maps.kind, "clouds");
  assert.equal(maps.host, GIBS_HOST);
  assert.equal(maps.frames.length, 13);
  maps.frames.slice(1).forEach((frame, i) => assert.equal(frame.time - maps.frames[i].time, 600));
  assert.ok(maps.frames.every((frame) => !frame.forecast));
});

test("el ultimo cuadro deja 40 minutos de margen y cae en un multiplo de 10", () => {
  const last = buildCloudMaps(now).frames.at(-1);
  assert.equal(last?.path, "/GOES-East_ABI_Band13_Clean_Infrared/default/2026-12-19T00:00:00Z");
  assert.equal(last?.time, Date.UTC(2026, 11, 19, 0, 0) / 1000);
});

test("el primer cuadro es de dos horas antes del ultimo", () => {
  assert.equal(
    buildCloudMaps(now).frames[0].path,
    "/GOES-East_ABI_Band13_Clean_Infrared/default/2026-12-18T22:00:00Z",
  );
});
