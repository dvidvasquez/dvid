import type { RadarBounds } from "@/types/weather";

/** Pixel de una imagen que cubre `bounds` (lineal en grados); `null` si el punto queda fuera. */
export function latLonToImagePixel(
  lat: number,
  lon: number,
  bounds: RadarBounds,
  width: number,
  height: number,
): { x: number; y: number } | null {
  const fx = (lon - bounds.west) / (bounds.east - bounds.west);
  const fy = (bounds.north - lat) / (bounds.north - bounds.south);
  if (!(fx >= 0 && fx < 1 && fy >= 0 && fy < 1)) return null;
  return { x: Math.floor(fx * width), y: Math.floor(fy * height) };
}
