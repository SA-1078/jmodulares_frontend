export interface QuoteForm {
  empresa: string;
  ruc: string;
  contacto: string;
  email: string;
  telefono: string;
  cantidad: string;
  ciudad: string;
  modelo: string;
  detalles: string;
}

export const EMPTY_QUOTE: QuoteForm = {
  empresa: '',
  ruc: '',
  contacto: '',
  email: '',
  telefono: '',
  cantidad: '',
  ciudad: '',
  modelo: '',
  detalles: '',
};

const NAME_LIMIT = 100;

/** Reúne la cotización en el mensaje del lead, que es lo que guarda el CRM. */
export function buildQuoteLead(form: QuoteForm) {
  const lines = [
    `Cotización: ${form.cantidad} sillas para ${form.ciudad.trim()}`,
    `Empresa: ${form.empresa.trim()}`,
    form.ruc && `RUC: ${form.ruc}`,
    `Contacto: ${form.contacto.trim()}`,
    form.modelo && `Modelo de interés: ${form.modelo}`,
    form.detalles.trim() && `Detalles: ${form.detalles.trim()}`,
  ];
  return {
    nombre: `${form.empresa.trim()} · ${form.contacto.trim()}`.slice(
      0,
      NAME_LIMIT,
    ),
    email: form.email.trim(),
    telefono: form.telefono.trim(),
    mensaje: lines.filter(Boolean).join('\n'),
  };
}
