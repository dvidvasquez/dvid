import type { RadarFrame, RadarMaps } from "@/types/weather";

/** Mosaicos WMTS de NASA GIBS en Web Mercator (gratis, sin key). */
export const GIBS_HOST = "https://gibs.earthdata.nasa.gov/wmts/epsg3857/best";
/** Infrarrojo limpio (banda 13) de GOES-East: ve las nubes de dia y de noche sobre Colombia. */
export const GIBS_CLOUD_LAYER = "GOES-East_ABI_Band13_Clean_Infrared";

const STEP_MS = 10 * 60_000;
/** GIBS publica cada imagen unos 30 minutos despues; se deja margen para no pedir cuadros que aun no existen. */
const LAG_MS = 40 * 60_000;
/** 13 cuadros = las ultimas 2 horas, igual que el radar. */
const FRAME_COUNT = 13;

/**
 * Cuadros de nubes de las ultimas 2 horas, cada 10 minutos, terminando en el mas reciente
 * que GIBS ya deberia tener publicado. No necesita consultar ninguna API: las horas son fijas.
 */
export function buildCloudMaps(now: number): RadarMaps {
  const latest = Math.floor((now - LAG_MS) / STEP_MS) * STEP_MS;
  const frames: RadarFrame[] = [];
  for (let i = FRAME_COUNT - 1; i >= 0; i -= 1) {
    const time = latest - i * STEP_MS;
    const iso = new Date(time).toISOString().replace(/\.\d{3}Z$/, "Z");
    frames.push({ time: time / 1000, path: `/${GIBS_CLOUD_LAYER}/default/${iso}`, forecast: false });
  }
  return { kind: "clouds", host: GIBS_HOST, bounds: null, frames };
}
