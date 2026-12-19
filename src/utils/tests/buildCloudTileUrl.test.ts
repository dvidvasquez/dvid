import assert from "node:assert/strict";
import test from "node:test";
import { buildCloudTileUrl } from "../buildCloudTileUrl";

test("arma la plantilla de GIBS con fila antes de columna", () => {
  assert.equal(
    buildCloudTileUrl("https://gibs.earthdata.nasa.gov/wmts/epsg3857/best", "/L/default/2026-12-19T00:00:00Z"),
    "https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/L/default/2026-12-19T00:00:00Z/GoogleMapsCompatible_Level6/{z}/{y}/{x}.png",
  );
});
