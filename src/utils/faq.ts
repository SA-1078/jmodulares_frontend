import type { Faq, FaqPayload } from '../types/faq';

export const DEFAULT_FAQ_CATEGORY = 'General';

export interface FaqGroup {
  categoria: string;
  items: Faq[];
}

/** Agrupa por categoría conservando el orden en que llegan. */
export function groupFaqs(faqs: Faq[]): FaqGroup[] {
  const groups = new Map<string, Faq[]>();
  for (const faq of faqs) {
    const key = faq.categoria?.trim() || DEFAULT_FAQ_CATEGORY;
    groups.set(key, [...(groups.get(key) ?? []), faq]);
  }
  return [...groups].map(([categoria, items]) => ({ categoria, items }));
}

const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

/** Busca sin distinguir tildes ni mayúsculas. */
export function filterFaqs(faqs: Faq[], search: string): Faq[] {
  const words = normalize(search).split(/\s+/).filter(Boolean);
  return faqs.filter((faq) => {
    const text = normalize(`${faq.pregunta} ${faq.respuesta}`);
    return words.every((word) => text.includes(word));
  });
}

export function buildFaqJsonLd(faqs: Faq[]): Record<string, unknown> | null {
  if (faqs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.pregunta,
      acceptedAnswer: { '@type': 'Answer', text: faq.respuesta },
    })),
  };
}

const suggestion = (
  orden: number,
  categoria: string,
  pregunta: string,
  respuesta: string,
): FaqPayload => ({ orden, categoria, pregunta, respuesta, activo: false });

/** Borradores sobre cómo funciona la tienda; se crean sin publicar. */
export const SUGGESTED_FAQS: FaqPayload[] = [
  suggestion(
    1,
    'Compras y pagos',
    '¿Cómo puedo pagar?',
    'Con tarjeta o la app de Payphone, por transferencia bancaria, o coordinando tu pedido por WhatsApp. Eliges la forma de pago en el último paso de la compra.',
  ),
  suggestion(
    2,
    'Compras y pagos',
    '¿Los precios incluyen IVA?',
    'No. El IVA se suma en el resumen del pedido, donde ves el total exacto antes de confirmar.',
  ),
  suggestion(
    3,
    'Compras y pagos',
    '¿Hay descuento por comprar varias sillas?',
    'Sí, en los modelos que muestran precios por volumen: el descuento se aplica solo al llegar a la cantidad indicada. Para pedidos grandes, pide una cotización en la página Empresas.',
  ),
  suggestion(
    4,
    'Envíos y entregas',
    '¿Cuánto cuesta el envío?',
    'Depende de tu ciudad y del peso de la silla. Puedes calcularlo en la página de cada producto antes de comprar. Retirar en la tienda no tiene costo.',
  ),
  suggestion(
    5,
    'Envíos y entregas',
    '¿Cómo sé en qué estado está mi pedido?',
    'Inicia sesión y entra a Rastrear pedido o a Mis pedidos.',
  ),
  suggestion(
    6,
    'Producto y garantía',
    '¿Las sillas vienen armadas?',
    'Depende del modelo. Cada producto indica si se entrega armado o si incluye kit y manual de armado.',
  ),
  suggestion(
    7,
    'Producto y garantía',
    '¿Qué garantía tienen?',
    'Los meses de garantía aparecen en la página de cada silla. Las condiciones están en Garantía y devoluciones.',
  ),
];
