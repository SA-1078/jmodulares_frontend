import { http, unwrapData } from './http';
import type { Faq, FaqPayload } from '../types/faq';
import type { PaginatedResponse } from '../types/models';

export async function fetchFaqsApi(): Promise<Faq[]> {
  const res = await http.get('/faq');
  return unwrapData<Faq[]>(res.data);
}

/** Incluye las que no están publicadas; solo para el panel. */
export async function fetchAllFaqsApi(): Promise<Faq[]> {
  const res = await http.get('/faq/admin', { params: { page: 1, limit: 200 } });
  return unwrapData<PaginatedResponse<Faq>>(res.data).items;
}

export async function createFaqApi(payload: FaqPayload): Promise<Faq> {
  const res = await http.post('/faq', payload);
  return unwrapData<Faq>(res.data);
}

export async function updateFaqApi(
  id: number,
  payload: Partial<FaqPayload>,
): Promise<Faq> {
  const res = await http.put(`/faq/${id}`, payload);
  return unwrapData<Faq>(res.data);
}

export async function deleteFaqApi(id: number): Promise<void> {
  await http.delete(`/faq/${id}`);
}
