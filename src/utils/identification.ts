export const ID_TYPES = [
  { value: 'CEDULA', label: 'Cédula', numberLabel: 'Número de cédula' },
  { value: 'RUC', label: 'RUC', numberLabel: 'Número de RUC' },
  { value: 'PASAPORTE', label: 'Pasaporte', numberLabel: 'Número de pasaporte' },
];

const ID_DIGITS: Record<string, number> = { CEDULA: 10, RUC: 13 };

/** Mensaje de error del documento, o vacío si es válido o no se indicó. */
export function getIdentificationError(type: string, value: string): string {
  const digits = ID_DIGITS[type];
  const number = value.trim();
  if (!number || !digits) return '';
  if (/^\d+$/.test(number) && number.length === digits) return '';
  return `Debe tener ${digits} dígitos, sin guiones ni espacios.`;
}
