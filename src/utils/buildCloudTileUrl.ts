/** Plantilla de mosaicos de Leaflet para un cuadro de nubes de NASA GIBS (zoom nativo hasta 6; GIBS usa fila/columna). */
export function buildCloudTileUrl(host: string, path: string): string {
  return `${host}${path}/GoogleMapsCompatible_Level6/{z}/{y}/{x}.png`;
}
