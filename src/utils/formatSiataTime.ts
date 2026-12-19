const COLOMBIA_OFFSET_MS = 5 * 3600_000;

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

/** Segundos desde epoch → `2026-12-18 19:06`, la hora de Colombia (UTC-5) que usa el SIATA. */
export function formatSiataTime(seconds: number): string {
  const local = new Date(seconds * 1000 - COLOMBIA_OFFSET_MS);
  const date = `${local.getUTCFullYear()}-${pad(local.getUTCMonth() + 1)}-${pad(local.getUTCDate())}`;
  return `${date} ${pad(local.getUTCHours())}:${pad(local.getUTCMinutes())}`;
}
