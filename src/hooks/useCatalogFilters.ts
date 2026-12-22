import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { CatalogFilters } from '../types/catalog';
import {
  parseCatalogFilters,
  toCatalogSearchParams,
} from '../utils/catalogFilters';

export function useCatalogFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = useMemo(
    () => parseCatalogFilters(searchParams),
    [searchParams],
  );

  /** Cualquier cambio de filtro vuelve a la primera página. */
  const updateFilters = useCallback(
    (patch: Partial<CatalogFilters>, options?: { replace?: boolean }) =>
      setSearchParams(
        (prev) =>
          toCatalogSearchParams({
            ...parseCatalogFilters(prev),
            pagina: 1,
            ...patch,
          }),
        options,
      ),
    [setSearchParams],
  );

  return { filters, updateFilters };
}
