import type { RadarRain } from "@/types/weather";

/**
 * Intensidad de lluvia segun el color de un pixel del radar del SIATA: azul es lluvia debil,
 * verde moderada y amarillo, naranja o rojo fuerte. Lo transparente y los grises (anillos de
 * distancia) no cuentan como lluvia.
 */
export function classifyRadarColor(r: number, g: number, b: number, a: number): RadarRain {
  if (a < 60) return "none";
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max < 50 || (max - min) / max < 0.35) return "none";
  const delta = max - min;
  let hue: number;
  if (max === r) hue = ((g - b) / delta) % 6;
  else if (max === g) hue = (b - r) / delta + 2;
  else hue = (r - g) / delta + 4;
  hue = (hue * 60 + 360) % 360;
  if (hue >= 180 && hue < 280) return "light";
  if (hue >= 75 && hue < 180) return "moderate";
  return "heavy";
}
