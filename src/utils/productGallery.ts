import { resolveAssetUrl } from '../api/http';
import type { Product } from '../types/models';

export interface GalleryImage {
  url: string;
  alt: string;
}

/** Fotos sin repetir: principal, galería por orden y las propias de variantes. */
export function buildGallery(product: Product): GalleryImage[] {
  const photos = [...(product.imagenes ?? [])].sort(
    (a, b) => a.orden - b.orden,
  );
  const altByUrl = new Map(photos.map((p) => [p.url, p.alt_text]));
  const sources = [
    product.imagen_principal,
    ...photos.map((p) => p.url),
    ...product.variantes.map((v) => v.imagen_url),
  ].filter((url): url is string => Boolean(url));
  const unique = [...new Set(sources)];

  if (unique.length === 0) {
    return [{ url: resolveAssetUrl(null), alt: product.nombre }];
  }
  return unique.map((url) => ({
    url: resolveAssetUrl(url),
    alt: altByUrl.get(url) || product.nombre,
  }));
}
