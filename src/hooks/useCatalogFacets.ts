import { useEffect, useState } from 'react';
import { fetchCatalogFacets } from '../api/catalog.api';
import type { CatalogFacets } from '../types/catalog';

/** Opciones de filtro de la categoría elegida; null si aún no se conocen. */
export function useCatalogFacets(categoria: string): CatalogFacets | null {
  const [facets, setFacets] = useState<CatalogFacets | null>(null);

  useEffect(() => {
    let active = true;
    void fetchCatalogFacets(categoria)
      .then((data) => {
        if (active) setFacets(data);
      })
      .catch(() => {
        if (active) setFacets(null);
      });
    return () => {
      active = false;
    };
  }, [categoria]);

  return facets;
}
