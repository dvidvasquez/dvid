import assert from "node:assert/strict";
import test from "node:test";
import { normalizeSiataRadar } from "../normalizeSiataRadar";

const base = { north: 7.3, south: 5.1, east: -74.3, west: -76.6 };

test("lee limites y cuadros con la hora de Colombia", () => {
  const maps = normalizeSiataRadar({
    ...base,
    urls: [
      { time: "2026-12-18 19:11", image: "https://siata.gov.co/newpage/../data/radar/10/20261219/202612190011.png" },
      { time: "2026-12-18 19:06", image: "https://siata.gov.co/newpage/../data/radar/10/20261219/202612190006.png" },
    ],
  });
  assert.ok(maps);
  assert.equal(maps.kind, "radar");
  assert.deepEqual(maps.bounds, base);
  assert.deepEqual(maps.frames, [
    {
      time: Date.UTC(2026, 11, 19, 0, 6) / 1000,
      path: "https://siata.gov.co/data/radar/10/20261219/202612190006.png",
      forecast: false,
    },
    {
      time: Date.UTC(2026, 11, 19, 0, 11) / 1000,
      path: "https://siata.gov.co/data/radar/10/20261219/202612190011.png",
      forecast: false,
    },
  ]);
});

test("descarta imagenes de otros sitios, sin https o con hora rara", () => {
  const maps = normalizeSiataRadar({
    ...base,
    urls: [
      { time: "2026-12-18 19:06", image: "https://evil.example/x.png" },
      { time: "2026-12-18 19:06", image: "http://siata.gov.co/data/radar/a.png" },
      { time: "18/12/2026 19:06", image: "https://siata.gov.co/data/radar/b.png" },
      { time: "2026-12-18 19:06", image: "https://www.siata.gov.co/data/radar/ok.png" },
    ],
  });
  assert.deepEqual(maps?.frames.map((f) => f.path), ["https://www.siata.gov.co/data/radar/ok.png"]);
});

test("sin limites validos devuelve null; sin cuadros, lista vacia", () => {
  assert.equal(normalizeSiataRadar({ north: 5, south: 7, east: -74.3, west: -76.6, urls: [] }), null);
  assert.equal(normalizeSiataRadar({ urls: [] }), null);
  assert.equal(normalizeSiataRadar("x"), null);
  assert.deepEqual(normalizeSiataRadar(base)?.frames, []);
});
