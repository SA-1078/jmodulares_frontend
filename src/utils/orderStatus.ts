export const ALL_ORDER_STATUSES = [
  'PENDIENTE_PAGO',
  'POR_COORDINAR_WHATSAPP',
  'PAGADO',
  'EN_PREPARACION',
  'ENVIADO',
  'ENTREGADO',
  'CANCELADO',
  'REEMBOLSADO',
] as const;

export type OrderStatusValue = (typeof ALL_ORDER_STATUSES)[number];

export function getAllowedNextStatuses(
  currentStatus: string,
  tipoEntrega?: string,
): OrderStatusValue[] {
  const isPickup = tipoEntrega === 'RETIRO_LOCAL';

  switch (currentStatus) {
    case 'PENDIENTE_PAGO':
    case 'POR_COORDINAR_WHATSAPP':
      return ['PAGADO', 'CANCELADO'];
    case 'PAGADO':
      return isPickup
        ? ['EN_PREPARACION', 'ENTREGADO', 'REEMBOLSADO']
        : ['EN_PREPARACION', 'REEMBOLSADO'];
    case 'EN_PREPARACION':
      return isPickup
        ? ['ENTREGADO', 'REEMBOLSADO']
        : ['ENVIADO', 'REEMBOLSADO'];
    case 'ENVIADO':
      return ['ENTREGADO', 'REEMBOLSADO'];
    case 'ENTREGADO':
      return ['REEMBOLSADO'];
    case 'CANCELADO':
    case 'REEMBOLSADO':
    default:
      return [];
  }
}

export function isPayableOrderStatus(status: string): boolean {
  return status === 'PENDIENTE_PAGO' || status === 'POR_COORDINAR_WHATSAPP';
}

export function isDeletableOrderStatus(status: string): boolean {
  return (
    status === 'PENDIENTE_PAGO' ||
    status === 'POR_COORDINAR_WHATSAPP' ||
    status === 'CANCELADO'
  );
}

export function requiresTransitionReason(status: string): boolean {
  return status === 'CANCELADO' || status === 'REEMBOLSADO';
}

export function getOrderStatusChipColor(
  status: string,
): 'default' | 'primary' | 'secondary' | 'error' | 'warning' | 'success' {
  if (status === 'CANCELADO') return 'error';
  if (status === 'REEMBOLSADO') return 'warning';
  if (status === 'ENTREGADO') return 'success';
  if (status === 'PENDIENTE_PAGO' || status === 'POR_COORDINAR_WHATSAPP') {
    return 'default';
  }
  return 'secondary';
}
