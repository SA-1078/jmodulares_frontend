import type { Coupon } from '../types/models';
import { DAY_MS, ECUADOR_OFFSET_MS, toEcuadorDay } from './ecuadorDate';

/** El backend guarda "vence el día X" (sin hora) como medianoche UTC. */
function isWholeDay(time: number): boolean {
  return time % DAY_MS === 0;
}

/** Igual que en el backend: una fecha sin hora vale hasta el fin del día en Ecuador. */
export function isCouponExpired(expiration: string, now = Date.now()): boolean {
  const time = new Date(expiration).getTime();
  return now >= (isWholeDay(time) ? time + DAY_MS + ECUADOR_OFFSET_MS : time);
}

/** Último día de validez en Ecuador, como "YYYY-MM-DD". */
export function getCouponExpirationDay(expiration: string): string {
  const time = new Date(expiration).getTime();
  return isWholeDay(time) ? expiration.slice(0, 10) : toEcuadorDay(time);
}

export function getCouponState(c: Coupon): {
  isActiveNow: boolean;
  label: string;
  color: 'success' | 'warning' | 'default' | 'error';
} {
  const expired =
    Boolean(c.fecha_expiracion) && isCouponExpired(c.fecha_expiracion as string);
  const exhausted =
    c.usos_maximos !== null &&
    c.usos_maximos !== undefined &&
    c.usos_actuales >= c.usos_maximos;

  if (!c.activo) return { isActiveNow: false, label: 'Inactivo', color: 'default' };
  if (expired) return { isActiveNow: false, label: 'Expirado', color: 'error' };
  if (exhausted) return { isActiveNow: false, label: 'Agotado', color: 'warning' };
  return { isActiveNow: true, label: 'Activo', color: 'success' };
}
