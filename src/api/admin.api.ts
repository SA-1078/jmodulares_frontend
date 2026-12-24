import { http, unwrapData } from './http';
import {
  Coupon,
  DashboardStats,
  Lead,
  PaginatedResponse,
  Product,
  ProductVariant,
  ShippingZone,
  StoreConfig,
  User,
} from '../types/models';

export async function loginApi(email: string, password: string) {
  const res = await http.post('/auth/login', { email, password });
  return unwrapData<{ access_token: string; user: User }>(res.data);
}

export async function registerApi(payload: {
  nombre: string;
  email: string;
  telefono: string;
  password: string;
}) {
  const res = await http.post('/auth/register', payload);
  return unwrapData<{ access_token: string; user: User }>(res.data);
}

export async function fetchDashboardStatsApi(): Promise<DashboardStats> {
  const res = await http.get('/reports/dashboard');
  return unwrapData<DashboardStats>(res.data);
}

export async function fetchInventoryApi(
  page = 1,
  limit = 50,
): Promise<PaginatedResponse<ProductVariant>> {
  const res = await http.get('/inventory', { params: { page, limit } });
  return unwrapData<PaginatedResponse<ProductVariant>>(res.data);
}

export async function fetchLowStockApi(): Promise<ProductVariant[]> {
  const res = await http.get('/inventory/low-stock');
  return unwrapData<ProductVariant[]>(res.data);
}

export async function updateInventoryApi(
  variantId: number,
  payload: {
    stock_actual?: number;
    /** Stock que se mostraba al editar: el backend aplica solo la diferencia. */
    stock_anterior?: number;
    stock_minimo_alerta?: number;
    ubicacion_bodega?: string;
  },
): Promise<ProductVariant> {
  const res = await http.put(`/inventory/${variantId}`, payload);
  return unwrapData<ProductVariant>(res.data);
}

export async function createProductApi(
  payload: Record<string, unknown>,
): Promise<Product> {
  const res = await http.post('/products', payload);
  return unwrapData<Product>(res.data);
}

export async function updateProductApi(
  id: number,
  payload: Record<string, unknown>,
): Promise<Product> {
  const res = await http.put(`/products/${id}`, payload);
  return unwrapData<Product>(res.data);
}

export async function deleteProductApi(id: number): Promise<void> {
  await http.delete(`/products/${id}`);
}

export async function updateStoreConfigApi(
  payload: Partial<StoreConfig>,
): Promise<StoreConfig> {
  const res = await http.put('/store-config', payload);
  return unwrapData<StoreConfig>(res.data);
}

export async function createShippingZoneApi(
  payload: Partial<ShippingZone>,
): Promise<ShippingZone> {
  const res = await http.post('/shipping/zones', payload);
  return unwrapData<ShippingZone>(res.data);
}

export async function deleteShippingZoneApi(id: number): Promise<void> {
  await http.delete(`/shipping/zones/${id}`);
}

export async function fetchCouponsApi(): Promise<Coupon[]> {
  const res = await http.get('/coupons');
  return unwrapData<Coupon[]>(res.data);
}

export async function createCouponApi(
  payload: Record<string, unknown>,
): Promise<Coupon> {
  const res = await http.post('/coupons', payload);
  return unwrapData<Coupon>(res.data);
}

export async function deleteCouponApi(id: number): Promise<void> {
  await http.delete(`/coupons/${id}`);
}

export async function createLeadApi(payload: {
  nombre: string;
  email: string;
  telefono: string;
  mensaje: string;
  estado?: string;
}): Promise<Lead> {
  const res = await http.post('/crm', { ...payload, estado: 'NUEVO' });
  return unwrapData<Lead>(res.data);
}

export async function fetchLeadsApi(params: {
  page: number;
  limit: number;
  search?: string;
}): Promise<PaginatedResponse<Lead>> {
  const res = await http.get('/crm', { params });
  return unwrapData<PaginatedResponse<Lead>>(res.data);
}

export async function updateLeadStatusApi(
  id: number,
  estado: string,
): Promise<Lead> {
  const res = await http.put(`/crm/${id}`, { estado });
  return unwrapData<Lead>(res.data);
}
