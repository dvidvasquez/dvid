import { fetchJson, type FetchJsonInit } from "@/lib/fetchJson";
import type { RadarMaps } from "@/types/weather";
import { normalizeSiataRadar } from "@/utils/normalizeSiataRadar";

/** Lista de los ultimos cuadros del radar meteorologico del SIATA (se renueva cada ~5 minutos). */
const SIATA_RADAR_URL = "https://siata.gov.co/data/siata_app/animacion_radar.json";
/** Ruta propia que reenvia la lista del SIATA (asi el navegador no depende de su CORS). */
const RADAR_API_PATH = "/api/radar";

/** Solo en el servidor: pide la lista al SIATA y la normaliza. Lanza si falla o llega algo inesperado. */
export async function getSiataRadar(init?: FetchJsonInit): Promise<RadarMaps> {
  const maps = normalizeSiataRadar(await fetchJson(SIATA_RADAR_URL, { cache: "no-store", timeoutMs: 8000, ...init }));
  if (!maps) throw new Error("Respuesta de radar inválida");
  return maps;
}

/** En el navegador: cuadros del radar del SIATA a traves de `/api/radar`. */
export async function getRadarMaps(init?: FetchJsonInit): Promise<RadarMaps> {
  const maps = normalizeSiataRadar(await fetchJson(RADAR_API_PATH, { cache: "no-store", ...init }));
  if (!maps) throw new Error("Respuesta de radar inválida");
  return maps;
}
