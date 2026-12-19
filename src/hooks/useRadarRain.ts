"use client";

import { useEffect, useState } from "react";
import { SIATA_LATEST_RADAR_URL, SIATA_RADAR_BOUNDS } from "@/constants/siataRadar";
import type { Place, RadarRainByPlace } from "@/types/weather";
import { getRadarRainNear } from "@/utils/getRadarRainNear";
import { latLonToImagePixel } from "@/utils/latLonToImagePixel";

const REFRESH_MS = 5 * 60_000;
/** Cada pixel mide ~450 m: se mira un cuadrado de ~2 km alrededor de cada zona. */
const RADIUS_PX = 2;

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("No se pudo cargar la imagen del radar"));
    image.src = url;
  });
}

/** Lee la ultima imagen del radar del SIATA y dice cuanto llueve en cada zona. */
async function readRainByPlace(places: readonly Place[]): Promise<RadarRainByPlace> {
  // El parametro evita que el navegador reuse una imagen vieja de su cache.
  const image = await loadImage(`${SIATA_LATEST_RADAR_URL}?t=${Math.floor(Date.now() / 60_000)}`);
  const { naturalWidth: width, naturalHeight: height } = image;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return null;
  context.drawImage(image, 0, 0);
  const { data } = context.getImageData(0, 0, width, height); // lanza si la imagen no trae CORS
  const rain: Record<string, ReturnType<typeof getRadarRainNear>> = {};
  for (const place of places) {
    const pixel = latLonToImagePixel(place.lat, place.lon, SIATA_RADAR_BOUNDS, width, height);
    if (pixel) rain[place.id] = getRadarRainNear(data, width, height, pixel.x, pixel.y, RADIUS_PX);
  }
  return rain;
}

/**
 * Lluvia segun el radar del SIATA en cada zona, renovada cada 5 minutos (con la pestana visible).
 * Si la imagen no se puede leer queda `null` y la pantalla sigue con los datos del modelo.
 */
export function useRadarRain(places: readonly Place[]): RadarRainByPlace {
  const [rain, setRain] = useState<RadarRainByPlace>(null);

  useEffect(() => {
    let cancelled = false;
    const load = () => {
      readRainByPlace(places)
        .then((next) => {
          if (!cancelled) setRain(next);
        })
        .catch(() => {
          if (!cancelled) setRain(null);
        });
    };
    const first = setTimeout(load, 0);
    const interval = setInterval(() => {
      if (!document.hidden) load();
    }, REFRESH_MS);
    return () => {
      cancelled = true;
      clearTimeout(first);
      clearInterval(interval);
    };
  }, [places]);

  return rain;
}
