import type { StoreConfig } from '../types/models';

export interface BankRow {
  label: string;
  value: string;
}

/** Datos para transferir, o [] si la tienda aún no configuró su cuenta. */
export function getBankRows(bank: StoreConfig['datos_bancarios']): BankRow[] {
  if (!bank?.numero_cuenta?.trim()) return [];
  return [
    { label: 'Banco', value: bank.banco },
    { label: 'Tipo de cuenta', value: bank.tipo_cuenta },
    { label: 'Número de cuenta', value: bank.numero_cuenta },
    { label: 'Titular', value: bank.titular },
    { label: 'RUC / Cédula', value: bank.ruc_cedula },
  ].filter((row): row is BankRow => Boolean(row.value?.trim()));
}
