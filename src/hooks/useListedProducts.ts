import { useEffect, useState } from 'react';
import { fetchProducts } from '../api/catalog.api';
import type { Product } from '../types/models';
import { type StoredList, useStoredIds } from '../utils/storedList';

/** Sillas de una lista guardada, con su precio y stock actuales. */
export function useListedProducts(list: StoredList) {
  const ids = useStoredIds(list);
  const [known, setKnown] = useState<Map<number, Product>>(new Map());
  const [failed, setFailed] = useState(false);
  // Quitar una silla no vuelve a pedir las demás.
  const pending = ids.filter((id) => !known.has(id)).join(',');

  useEffect(() => {
    if (!pending) return;
    let active = true;
    setFailed(false);
    fetchProducts({ ids: pending, limit: 100 })
      .then(({ items }) => {
        if (!active) return;
        const found = new Set(items.map((p) => p.id_producto));
        setKnown(
          (prev) => new Map([...prev, ...items.map((p) => [p.id_producto, p] as const)]),
        );
        // Las que ya no se venden salen de la lista.
        const gone = pending.split(',').map(Number).filter((id) => !found.has(id));
        if (gone.length > 0) list.remove(gone);
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, [pending, list]);

  return {
    products: ids.flatMap((id) => known.get(id) ?? []),
    loading: pending !== '' && !failed,
    failed: pending !== '' && failed,
  };
}
