import type { WeatherCodeInfo } from "@/constants/weatherCodes";
import type { RadarRain } from "@/types/weather";
import { describeWeather } from "./describeWeather";
import { isWetCode } from "./isWetCode";

const RADAR_RAIN: Record<Exclude<RadarRain, "none">, WeatherCodeInfo> = {
  light: { label: "Lluvia débil", kind: "drizzle" },
  moderate: { label: "Lluvia moderada", kind: "rain" },
  heavy: { label: "Lluvia fuerte", kind: "storm" },
};

/**
 * Estado del cielo para mostrar. Manda el radar del SIATA cuando hay lectura: si ve lluvia se
 * dice su intensidad, y si no ve lluvia no se muestra la lluvia del modelo. Sin radar, el modelo.
 */
export function getConditionInfo(code: number, radarRain: RadarRain | undefined): WeatherCodeInfo {
  if (radarRain && radarRain !== "none") return RADAR_RAIN[radarRain];
  if (radarRain === "none" && isWetCode(code)) return { label: "Nublado", kind: "cloudy" };
  return describeWeather(code);
}
