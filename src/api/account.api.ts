import { http, unwrapData } from './http';
import type { SalesAnalytics, User } from '../types/models';

export interface UpdateProfilePayload {
  nombre?: string;
  telefono?: string;
  tipo_identificacion?: string;
  identificacion?: string;
  razon_social?: string;
  provincia?: string;
  ciudad?: string;
  direccion_entrega?: string;
}

export async function updateProfileApi(
  payload: UpdateProfilePayload,
): Promise<User> {
  const res = await http.put('/auth/profile', payload);
  return unwrapData<User>(res.data);
}

export async function changePasswordApi(payload: {
  currentPassword: string;
  newPassword: string;
}): Promise<void> {
  const res = await http.put('/auth/change-password', payload);
  const data = unwrapData<{ access_token?: string } | null>(res.data);
  if (data?.access_token) {
    localStorage.setItem('jm_token', data.access_token);
  }
}

export async function forgotPasswordApi(email: string): Promise<string> {
  const res = await http.post('/auth/forgot-password', { email });
  return (res.data as { message?: string })?.message || 'Código enviado.';
}

export async function resetPasswordApi(payload: {
  email: string;
  code: string;
  newPassword: string;
}): Promise<string> {
  const res = await http.post('/auth/reset-password', payload);
  return (
    (res.data as { message?: string })?.message || 'Contraseña actualizada.'
  );
}

export async function fetchSalesAnalyticsApi(params: {
  from?: string;
  to?: string;
} = {}): Promise<SalesAnalytics> {
  const res = await http.get('/reports/analytics', { params });
  return unwrapData<SalesAnalytics>(res.data);
}

export async function exportSalesCsvApi(params: {
  from?: string;
  to?: string;
  estado?: string;
} = {}): Promise<void> {
  const res = await http.get('/reports/sales-export', {
    params,
    responseType: 'blob',
  });
  const stamp = new Date().toISOString().slice(0, 10);
  const blobUrl = window.URL.createObjectURL(
    new Blob([res.data as BlobPart], { type: 'text/csv;charset=utf-8;' }),
  );
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = `jmodulares-pedidos-${stamp}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(blobUrl);
}
