import { useEffect, useState } from 'react';
import { fetchProducts } from '../api/catalog.api';
import type { CatalogFilters } from '../types/catalog';
import type { Product } from '../types/models';
import { toProductQuery } from '../utils/catalogFilters';

export function useCatalogProducts(filters: CatalogFilters) {
  const [products, setProducts] = useState<Product[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setFailed(false);
    fetchProducts(toProductQuery(filters))
      .then((res) => {
        if (!active) return;
        setProducts(res.items);
        setTotalItems(res.meta.totalItems);
        setTotalPages(res.meta.totalPages);
      })
      .catch(() => {
        if (active) setFailed(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [filters]);

  return { products, totalItems, totalPages, loading, failed };
}
