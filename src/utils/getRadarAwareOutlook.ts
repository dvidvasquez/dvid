import type { RadarRain } from "@/types/weather";
import { getConditionInfo } from "./getConditionInfo";

/**
 * Frase de lluvia de la tarjeta. Lo que pasa ahora lo dice el radar del SIATA; la frase del
 * modelo (Open-Meteo) solo se usa cuando el radar no la contradice.
 */
export function getRadarAwareOutlook(
  modelOutlook: string,
  modelRainingNow: boolean,
  radarRain: RadarRain | undefined,
): string {
  if (radarRain === undefined) return modelOutlook;
  if (radarRain !== "none") return `${getConditionInfo(0, radarRain).label} ahora, según el radar del SIATA`;
  if (modelRainingNow) return "El radar no muestra lluvia aquí en este momento";
  return modelOutlook;
}
