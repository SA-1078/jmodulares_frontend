import { useCallback, useEffect, useRef, useState } from 'react';
import type { PaginatedResponse } from '../types/models';

const PAGE_SIZE = 25;
const TYPING_DELAY_MS = 300;

/**
 * Lista del panel paginada por el servidor. Al cambiar los filtros vuelve a la
 * primera página. `fetchPage` debe ser estable entre renders.
 */
export function usePagedList<T, F extends object>(
  fetchPage: (
    params: F & { page: number; limit: number },
  ) => Promise<PaginatedResponse<T>>,
  filters: F,
) {
  const filterKey = JSON.stringify(filters);
  const [query, setQuery] = useState({ filterKey, page: 1 });
  const [items, setItems] = useState<T[]>([]);
  const [total, setTotal] = useState(0);
  const [loadError, setLoadError] = useState('');
  const lastRequest = useRef(0);

  useEffect(() => {
    if (query.filterKey === filterKey) return;
    const timer = window.setTimeout(
      () => setQuery({ filterKey, page: 1 }),
      TYPING_DELAY_MS,
    );
    return () => window.clearTimeout(timer);
  }, [filterKey, query.filterKey]);

  const reload = useCallback(async () => {
    // Una respuesta tardía no debe pisar la de una búsqueda más nueva.
    const request = ++lastRequest.current;
    try {
      const res = await fetchPage({
        ...(JSON.parse(query.filterKey) as F),
        page: query.page,
        limit: PAGE_SIZE,
      });
      if (request !== lastRequest.current) return;
      if (res.items.length === 0 && query.page > 1) {
        // Se vació la última página, por ejemplo al eliminar.
        const page = Math.max(1, Math.min(query.page - 1, res.meta.totalPages));
        setQuery((prev) => ({ ...prev, page }));
        return;
      }
      setItems(res.items);
      setTotal(res.meta.totalItems);
      setLoadError('');
    } catch {
      if (request === lastRequest.current) {
        setLoadError('No se pudo cargar la lista. Inténtalo de nuevo.');
      }
    }
  }, [fetchPage, query]);

  useEffect(() => {
    void reload();
  }, [reload]);

  return {
    items,
    loadError,
    reload,
    pagination: {
      total,
      page: query.page,
      pageSize: PAGE_SIZE,
      onPageChange: (page: number) => setQuery((prev) => ({ ...prev, page })),
    },
  };
}
