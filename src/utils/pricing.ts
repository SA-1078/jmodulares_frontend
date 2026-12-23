import type { Product } from '../types/models';

/** Mismo cálculo que el backend: gana el tramo con mayor cantidad mínima. */
export function resolveVolumePrice(
  basePrice: number,
  tiers: Product['precios_volumen'],
  quantity: number,
): number {
  const tier = (tiers ?? [])
    .filter((t) => quantity >= t.min_cantidad)
    .sort((a, b) => b.min_cantidad - a.min_cantidad)[0];
  return Number(tier ? tier.precio_unitario : basePrice);
}
