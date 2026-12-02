import { http, unwrapData } from './http';
import type {
  Category,
  CommentItem,
  Coupon,
  PaginatedResponse,
  ShippingZone,
  User,
} from '../types/models';

// --- Categorías ---
export async function createCategoryApi(
  payload: Partial<Category>,
): Promise<Category> {
  const res = await http.post('/categories', payload);
  return unwrapData<Category>(res.data);
}

export async function updateCategoryApi(
  id: number,
  payload: Partial<Category>,
): Promise<Category> {
  const res = await http.put(`/categories/${id}`, payload);
  return unwrapData<Category>(res.data);
}

export async function deleteCategoryApi(id: number): Promise<void> {
  await http.delete(`/categories/${id}`);
}

// --- Zonas de envío ---
export async function fetchAllShippingZonesApi(): Promise<ShippingZone[]> {
  const res = await http.get('/shipping/zones', { params: { all: 'true' } });
  return unwrapData<ShippingZone[]>(res.data);
}

export async function updateShippingZoneApi(
  id: number,
  payload: Partial<ShippingZone>,
): Promise<ShippingZone> {
  const res = await http.put(`/shipping/zones/${id}`, payload);
  return unwrapData<ShippingZone>(res.data);
}

// --- Cupones ---
export async function updateCouponApi(
  id: number,
  payload: Record<string, unknown>,
): Promise<Coupon> {
  const res = await http.put(`/coupons/${id}`, payload);
  return unwrapData<Coupon>(res.data);
}

// --- Reseñas ---
export async function fetchAllCommentsApi(): Promise<CommentItem[]> {
  const res = await http.get('/comments');
  return unwrapData<CommentItem[]>(res.data);
}

export async function updateCommentApi(
  id: number,
  payload: { comentario?: string; calificacion?: number; moderado?: boolean },
): Promise<CommentItem> {
  const res = await http.put(`/comments/${id}`, payload);
  return unwrapData<CommentItem>(res.data);
}

export async function deleteCommentApi(id: number): Promise<void> {
  await http.delete(`/comments/${id}`);
}

// --- Usuarios ---
export async function fetchUsersApi(
  search?: string,
): Promise<PaginatedResponse<User>> {
  const res = await http.get('/users', {
    params: { page: 1, limit: 100, ...(search ? { search } : {}) },
  });
  return unwrapData<PaginatedResponse<User>>(res.data);
}

export async function createUserApi(payload: {
  nombre: string;
  email: string;
  telefono: string;
  password: string;
  rol: 'admin' | 'empleado' | 'cliente';
}): Promise<User> {
  const res = await http.post('/users', payload);
  return unwrapData<User>(res.data);
}

export async function updateUserApi(
  id: number,
  payload: Partial<{
    nombre: string;
    email: string;
    telefono: string;
    password: string;
    rol: 'admin' | 'empleado' | 'cliente';
  }>,
): Promise<User> {
  const res = await http.put(`/users/${id}`, payload);
  return unwrapData<User>(res.data);
}

export async function deleteUserApi(id: number): Promise<void> {
  await http.delete(`/users/${id}`);
}

// --- Ventas / Leads extra ---
export async function deleteOrderApi(id: number): Promise<void> {
  await http.delete(`/sales/${id}`);
}

export async function deleteLeadApi(id: number): Promise<void> {
  await http.delete(`/crm/${id}`);
}
