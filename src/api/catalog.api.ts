import type { CatalogFacets } from '../types/catalog';
import { http, unwrapData } from './http';
import {
  Category,
  CommentItem,
  PaginatedResponse,
  Product,
  StoreConfig,
} from '../types/models';

export interface ProductQueryParams {
  /** Ids separados por comas. */
  ids?: string;
  page?: number;
  limit?: number;
  search?: string;
  categoriaSlug?: string;
  material?: string;
  color?: string;
  minPrecio?: number;
  maxPrecio?: number;
  soloDisponibles?: string;
  destacados?: string;
  enOferta?: string;
  sort?: string;
}

export async function fetchStoreConfig(): Promise<StoreConfig> {
  const res = await http.get('/store-config');
  return unwrapData<StoreConfig>(res.data);
}

export async function fetchCategories(): Promise<Category[]> {
  const res = await http.get('/categories', { params: { page: 1, limit: 100 } });
  const data = unwrapData<PaginatedResponse<Category>>(res.data);
  return data.items || [];
}

export async function fetchProducts(
  params: ProductQueryParams = {},
): Promise<PaginatedResponse<Product>> {
  const res = await http.get('/products', { params });
  return unwrapData<PaginatedResponse<Product>>(res.data);
}

export async function fetchProductBySlug(slug: string): Promise<Product> {
  const res = await http.get(`/products/slug/${slug}`);
  return unwrapData<Product>(res.data);
}

export async function fetchProductComments(productId: number): Promise<{
  items: CommentItem[];
  summary: { promedio: number; total: number };
}> {
  const res = await http.get(`/comments/product/${productId}`);
  return unwrapData(res.data);
}

export async function addProductComment(payload: {
  id_producto: number;
  autor_nombre: string;
  calificacion: number;
  comentario: string;
}): Promise<CommentItem> {
  const res = await http.post('/comments', payload);
  return unwrapData<CommentItem>(res.data);
}

export async function uploadProductImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append('file', file);
  const res = await http.post('/uploads/product-image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  const data = unwrapData<{ url: string }>(res.data);
  return data.url;
}

export async function fetchCatalogFacets(
  categoriaSlug: string,
): Promise<CatalogFacets> {
  const res = await http.get('/products/filters', {
    params: categoriaSlug ? { categoriaSlug } : {},
  });
  return unwrapData<CatalogFacets>(res.data);
}
