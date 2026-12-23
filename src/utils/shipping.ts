import type { CartItem, ShippingZone } from '../types/models';

const FALLBACK_ZONE_CITY = 'resto-del-ecuador';
// Peso que asume el backend cuando la silla no lo tiene registrado.
export const DEFAULT_WEIGHT_KG = 8;

function normalizePlace(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** La zona comodín, que no es una ciudad real. */
export function isFallbackZone(zone: ShippingZone): boolean {
  return normalizePlace(zone.ciudad) === FALLBACK_ZONE_CITY;
}

/** Zona que el backend asigna a una ciudad; debe coincidir con la enviada. */
export function findZoneForCity(
  zones: ShippingZone[],
  ciudad: string,
  provincia: string,
): ShippingZone | undefined {
  const city = normalizePlace(ciudad);
  if (!city) return undefined;
  const province = normalizePlace(provincia);
  const sameCity = zones.filter((z) => normalizePlace(z.ciudad) === city);
  return (
    sameCity.find((z) => normalizePlace(z.provincia) === province) ??
    sameCity[0] ??
    zones.find(isFallbackZone)
  );
}

export function getCartWeightKg(items: CartItem[]): number {
  return items.reduce(
    (sum, i) =>
      sum + Number(i.peso_envio_kg || DEFAULT_WEIGHT_KG) * i.cantidad,
    0,
  );
}
