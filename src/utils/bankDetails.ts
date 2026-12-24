import type { StoreConfig } from '../types/models';

export interface BankRow {
  label: string;
  value: string;
}

/** RUC o cédula de la tienda, o vacío si aún no se configuró uno real. */
export function getConfiguredRuc(bank: StoreConfig['datos_bancarios']): string {
  const value = bank?.ruc_cedula?.trim() ?? '';
  return /^\d{10}(\d{3})?$/.test(value) ? value : '';
}

/** Datos para transferir, o [] si la tienda aún no configuró su cuenta. */
export function getBankRows(bank: StoreConfig['datos_bancarios']): BankRow[] {
  // Un texto provisional como "POR_CONFIGURAR" no es una cuenta.
  const digits = bank?.numero_cuenta?.replace(/\D/g, '') ?? '';
  if (!bank || digits.length < 6) return [];
  return [
    { label: 'Banco', value: bank.banco },
    { label: 'Tipo de cuenta', value: bank.tipo_cuenta },
    { label: 'Número de cuenta', value: bank.numero_cuenta },
    { label: 'Titular', value: bank.titular },
    { label: 'RUC / Cédula', value: getConfiguredRuc(bank) },
  ].filter((row): row is BankRow => Boolean(row.value?.trim()));
}
