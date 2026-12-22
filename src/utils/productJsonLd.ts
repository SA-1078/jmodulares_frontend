import type { Product } from '../types/models';

interface JsonLdParams {
  product: Product;
  sku?: string;
  images: string[];
  price: number;
  inStock: boolean;
  summary: { promedio: number; total: number };
}

/** Datos estructurados que leen los buscadores. */
export function buildProductJsonLd({
  product,
  sku,
  images,
  price,
  inStock,
  summary,
}: JsonLdParams): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.nombre,
    description: product.descripcion,
    image: images,
    sku: sku || product.sku_base || String(product.id_producto),
    offers: {
      '@type': 'Offer',
      priceCurrency: 'USD',
      price: price.toFixed(2),
      availability: `https://schema.org/${inStock ? 'InStock' : 'OutOfStock'}`,
    },
    ...(summary.total > 0
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: summary.promedio,
            reviewCount: summary.total,
          },
        }
      : {}),
  };
}
