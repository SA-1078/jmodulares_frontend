import { useEffect, useState } from 'react';
import { fetchProducts } from '../api/catalog.api';
import type { Product } from '../types/models';

const RELATED_COUNT = 4;

/** Sillas de la misma categoría; si faltan, completa con otras del catálogo. */
export function useRelatedProducts(product: Product): Product[] {
  const [related, setRelated] = useState<Product[]>([]);
  const id = product.id_producto;
  const categoriaSlug = product.categoria?.slug;

  useEffect(() => {
    let active = true;
    setRelated([]);
    const params = { limit: RELATED_COUNT + 1, soloDisponibles: 'true' };

    const load = async () => {
      const same = categoriaSlug
        ? (await fetchProducts({ ...params, categoriaSlug })).items
        : [];
      const found = same.filter((p) => p.id_producto !== id);
      if (found.length < RELATED_COUNT) {
        const known = new Set([id, ...found.map((p) => p.id_producto)]);
        const others = await fetchProducts({
          ...params,
          limit: RELATED_COUNT * 2 + 1,
        });
        found.push(...others.items.filter((p) => !known.has(p.id_producto)));
      }
      if (active) setRelated(found.slice(0, RELATED_COUNT));
    };
    // Es un extra: si falla, la ficha sigue funcionando sin esta sección.
    void load().catch(() => {});

    return () => {
      active = false;
    };
  }, [id, categoriaSlug]);

  return related;
}
