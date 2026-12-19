import type { RadarBounds } from "@/types/weather";

/**
 * Ultima imagen del radar del SIATA, sin falsos ecos. A diferencia de los cuadros de la
 * animacion, esta si permite leer sus pixeles desde el navegador (envia CORS).
 */
export const SIATA_LATEST_RADAR_URL = "https://siata.gov.co/data/siata_app/ultima_imagen_radarDBZH.png";

/** Zona que cubre la imagen (la misma de `animacion_radar.json`). */
export const SIATA_RADAR_BOUNDS: RadarBounds = { north: 7.3, south: 5.1, east: -74.3, west: -76.6 };
