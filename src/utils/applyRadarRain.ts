import type { PlaceSnapshots, RadarRainByPlace } from "@/types/weather";

/** Marca como mojadas (borde azul) las zonas donde llueve segun el radar; sin radar quedan las del modelo. */
export function applyRadarRain(snapshots: PlaceSnapshots, rain: RadarRainByPlace): PlaceSnapshots {
  if (!rain) return snapshots;
  const next: PlaceSnapshots = {};
  for (const [id, snapshot] of Object.entries(snapshots)) {
    const reading = rain[id];
    next[id] = reading === undefined ? snapshot : { ...snapshot, wet: reading !== "none" };
  }
  return next;
}
