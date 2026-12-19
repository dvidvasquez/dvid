import { getSiataRadar } from "@/services/radar.service";
import { formatSiataTime } from "@/utils/formatSiataTime";

/** El SIATA publica un cuadro nuevo cada ~5 minutos: se cachea en el borde 2 minutos. */
const OK_CACHE_CONTROL = "public, max-age=60, s-maxage=120";

/**
 * Reenvia la lista de cuadros del radar del SIATA con el mismo formato que publica
 * (`north`, `south`, `east`, `west`, `urls`), ya filtrada a imagenes del propio SIATA.
 */
export async function GET() {
  try {
    const { bounds, frames } = await getSiataRadar();
    const urls = frames.map((frame) => ({ time: formatSiataTime(frame.time), image: frame.path }));
    return Response.json({ ...bounds, urls }, { headers: { "Cache-Control": OK_CACHE_CONTROL } });
  } catch {
    return Response.json({ error: "upstream" }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
