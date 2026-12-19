import type { RadarBounds, RadarFrame, RadarMaps } from "@/types/weather";
import { toFiniteNumber } from "./toFiniteNumber";

const SIATA_HOSTS = new Set(["siata.gov.co", "www.siata.gov.co"]);
/** `2026-12-18 19:06`, hora de Colombia (UTC-5 todo el año). */
const LOCAL_TIME = /^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2})$/;

function asRecord(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function toBounds(raw: Record<string, unknown>): RadarBounds | null {
  const north = toFiniteNumber(raw.north);
  const south = toFiniteNumber(raw.south);
  const east = toFiniteNumber(raw.east);
  const west = toFiniteNumber(raw.west);
  if (north === null || south === null || east === null || west === null) return null;
  if (north <= south || east <= west) return null;
  return { north, south, east, west };
}

/** Solo imagenes https del propio SIATA; resuelve rutas como `newpage/../data/...`. */
function toImageUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && SIATA_HOSTS.has(url.hostname) ? url.href : null;
  } catch {
    return null;
  }
}

function toSeconds(value: unknown): number | null {
  const match = typeof value === "string" ? LOCAL_TIME.exec(value.trim()) : null;
  if (!match) return null;
  const ms = Date.parse(`${match[1]}T${match[2]}:00-05:00`);
  return Number.isFinite(ms) ? ms / 1000 : null;
}

/**
 * `animacion_radar.json` del SIATA: limites de la imagen y los ultimos cuadros del radar
 * del Valle de Aburra (uno cada ~5 minutos). Devuelve `null` si faltan los limites.
 */
export function normalizeSiataRadar(input: unknown): RadarMaps | null {
  const raw = asRecord(input);
  if (!raw) return null;
  const bounds = toBounds(raw);
  if (!bounds) return null;
  const frames: RadarFrame[] = [];
  for (const item of Array.isArray(raw.urls) ? raw.urls : []) {
    const entry = asRecord(item);
    const time = toSeconds(entry?.time);
    const path = toImageUrl(entry?.image);
    if (time === null || path === null) continue;
    frames.push({ time, path, forecast: false });
  }
  frames.sort((a, b) => a.time - b.time);
  return { kind: "radar", host: "", bounds, frames };
}
