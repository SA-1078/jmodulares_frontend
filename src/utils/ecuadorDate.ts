export const HOUR_MS = 60 * 60 * 1000;
export const DAY_MS = 24 * HOUR_MS;
// Ecuador continental: UTC-5 todo el año, sin horario de verano.
export const ECUADOR_OFFSET_MS = 5 * HOUR_MS;

/** Día de Ecuador como "YYYY-MM-DD", igual que en los reportes del backend. */
export function toEcuadorDay(date: Date | string | number): string {
  return new Date(new Date(date).getTime() - ECUADOR_OFFSET_MS)
    .toISOString()
    .slice(0, 10);
}

/** Fecha y hora de Ecuador, por ejemplo "vie, 26 dic, 14:30". */
export function formatDeadline(date: string): string {
  return new Date(date).toLocaleString('es-EC', {
    timeZone: 'America/Guayaquil',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}
