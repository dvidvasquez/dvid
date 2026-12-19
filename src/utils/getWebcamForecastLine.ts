import type { Place, PlaceSnapshot, RadarRain } from "@/types/weather";
import { getConditionInfo } from "./getConditionInfo";

/** Linea para comparar la foto con el tiempo de la zona mas cercana (la lluvia, segun el radar si hay lectura). */
export function getWebcamForecastLine(place: Pick<Place, "name">, snapshot: PlaceSnapshot, radarRain?: RadarRain): string {
  const label = getConditionInfo(snapshot.code, radarRain).label.toLowerCase();
  return `Ahora en ${place.name}: ${snapshot.temperature}°, ${label}`;
}
