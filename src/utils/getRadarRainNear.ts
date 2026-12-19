import type { RadarRain } from "@/types/weather";
import { classifyRadarColor } from "./classifyRadarColor";

const ORDER: Record<RadarRain, number> = { none: 0, light: 1, moderate: 2, heavy: 3 };

/**
 * Lluvia mas fuerte que marca el radar en un cuadrado de `radius` pixeles alrededor de (x, y).
 * `pixels` son los datos RGBA de la imagen (como `ImageData.data`).
 */
export function getRadarRainNear(
  pixels: ArrayLike<number>,
  width: number,
  height: number,
  x: number,
  y: number,
  radius: number,
): RadarRain {
  let strongest: RadarRain = "none";
  for (let dy = -radius; dy <= radius; dy += 1) {
    for (let dx = -radius; dx <= radius; dx += 1) {
      const px = x + dx;
      const py = y + dy;
      if (px < 0 || py < 0 || px >= width || py >= height) continue;
      const i = (py * width + px) * 4;
      const rain = classifyRadarColor(pixels[i], pixels[i + 1], pixels[i + 2], pixels[i + 3]);
      if (ORDER[rain] > ORDER[strongest]) strongest = rain;
      if (strongest === "heavy") return strongest;
    }
  }
  return strongest;
}
