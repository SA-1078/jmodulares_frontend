import { http, unwrapData } from './http';
import { Order, PaginatedResponse, ShippingZone } from '../types/models';

export interface CreateOrderPayload {
  cliente_nombre: string;
  cliente_tipo_id?: string;
  cliente_identificacion?: string;
  cliente_razon_social?: string;
  cliente_email: string;
  cliente_telefono: string;
  tipo_entrega: 'RETIRO_LOCAL' | 'DOMICILIO';
  id_zona_envio?: number;
  provincia?: string;
  ciudad?: string;
  direccion_entrega?: string;
  referencia_direccion?: string;
  fecha_entrega_preferida?: string;
  horario_entrega?: string;
  notas_pedido?: string;
  codigo_cupon?: string;
  metodo_pago: string;
  detalles: Array<{ id_variante: number; cantidad: number }>;
}

export async function fetchShippingZones(): Promise<ShippingZone[]> {
  const res = await http.get('/shipping/zones');
  return unwrapData<ShippingZone[]>(res.data);
}

export async function calculateShippingApi(payload: {
  tipo_entrega: 'RETIRO_LOCAL' | 'DOMICILIO';
  id_zona?: number;
  ciudad?: string;
  subtotal: number;
  peso_total_kg?: number;
}): Promise<{
  costo_envio: number;
  envio_gratis: boolean;
  dias_entrega_estimados: string;
}> {
  const res = await http.post('/shipping/calculate', payload);
  return unwrapData(res.data);
}

export async function validateCouponApi(codigo: string, subtotal: number) {
  const res = await http.post('/coupons/validate', { codigo, subtotal });
  return unwrapData<{
    codigo: string;
    tipo: string;
    valor: number;
    descuento: number;
  }>(res.data);
}

export async function createOrderApi(
  payload: CreateOrderPayload,
): Promise<Order> {
  const res = await http.post('/sales', payload);
  return unwrapData<Order>(res.data);
}

export async function createWhatsappOrderApi(
  payload: CreateOrderPayload,
): Promise<{ order: Order; whatsappUrl: string; message: string }> {
  const res = await http.post('/whatsapp/order', payload);
  return unwrapData(res.data);
}

export async function createPayphoneLinkApi(params: {
  id_venta?: number;
  codigo_orden?: string;
}): Promise<{ mode: string; codigo_orden: string; paymentUrl: string }> {
  const res = await http.post('/payphone/create-link', params);
  return unwrapData(res.data);
}

export async function confirmPayphoneApi(payload: {
  id: number;
  clientTxId: string;
  demo?: string;
}): Promise<{
  approved: boolean;
  status: string;
  saleId?: number;
  codigo_orden: string;
  total?: number;
  pdfFile?: string | null;
}> {
  const res = await http.post('/payphone/confirm', payload);
  return unwrapData(res.data);
}

export async function trackOrderApi(codigo: string): Promise<Order> {
  const res = await http.get('/sales/track', { params: { codigo } });
  return unwrapData<Order>(res.data);
}

export async function downloadInvoicePdfApi(
  saleId: number,
  codigoOrden: string,
): Promise<void> {
  const res = await http.get(`/facturas/download/${saleId}`, {
    responseType: 'blob',
  });
  const blobUrl = window.URL.createObjectURL(
    new Blob([res.data as BlobPart], { type: 'application/pdf' }),
  );
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = `comprobante-${codigoOrden}.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(blobUrl);
}

export async function fetchMyOrdersApi(): Promise<Order[]> {
  const res = await http.get('/sales/my-orders');
  return unwrapData<Order[]>(res.data);
}

export async function fetchAdminOrdersApi(params: {
  page: number;
  limit: number;
  search?: string;
  estado?: string;
  /** Días de Ecuador, "YYYY-MM-DD". */
  from?: string;
  to?: string;
}): Promise<PaginatedResponse<Order>> {
  const res = await http.get('/sales', { params });
  return unwrapData<PaginatedResponse<Order>>(res.data);
}

export async function updateOrderStatusApi(
  id: number,
  estado: string,
  options?: { motivo_cambio?: string; restaurar_stock?: boolean },
): Promise<Order> {
  const res = await http.put(`/sales/${id}`, {
    estado,
    ...options,
  });
  return unwrapData<Order>(res.data);
}
