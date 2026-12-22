import { useCallback, useEffect, useState } from 'react';
import {
  fetchProductBySlug,
  fetchProductComments,
} from '../api/catalog.api';
import type { CommentItem, Product, ProductVariant } from '../types/models';

/** Carga la silla y sus reseñas, y guarda la variante elegida. */
export function useProductDetail(slug: string) {
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedVariant, setSelectedVariant] =
    useState<ProductVariant | null>(null);
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [summary, setSummary] = useState({ promedio: 0, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const productId = product?.id_producto;

  const reloadComments = useCallback(() => {
    if (!productId) return;
    void fetchProductComments(productId)
      .then((res) => {
        setComments(res.items);
        setSummary(res.summary);
      })
      .catch(() => {});
  }, [productId]);

  useEffect(() => {
    // Al pasar a otra silla, una respuesta tardía no debe pisar la nueva.
    let active = true;
    setLoading(true);
    setError('');
    setProduct(null);
    setComments([]);
    setSummary({ promedio: 0, total: 0 });
    void fetchProductBySlug(slug)
      .then((data) => {
        if (!active) return;
        // Las variantes desactivadas no se pueden comprar: el backend las rechaza.
        const variantes = (data.variantes || []).filter(
          (v) => v.activo !== false,
        );
        setProduct({ ...data, variantes });
        setSelectedVariant(
          variantes.find((v) => v.stock_actual > 0) || variantes[0] || null,
        );
      })
      .catch(() => {
        if (active) setError('No encontramos la silla solicitada.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    reloadComments();
  }, [reloadComments]);

  return {
    product,
    selectedVariant,
    setSelectedVariant,
    comments,
    summary,
    loading,
    error,
    reloadComments,
  };
}
