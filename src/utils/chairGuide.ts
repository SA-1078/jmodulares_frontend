import type {
  ChairUse,
  GuideAnswers,
  GuideStep,
  Recommendation,
} from '../types/guide';
import type { Product } from '../types/models';

const RESULTS = 3;

/** Reconoce el uso por el nombre de la categoría, que se edita en el panel. */
const USES: Array<{ value: ChairUse; label: string; category: RegExp }> = [
  {
    value: 'trabajo',
    label: 'Trabajar o estudiar',
    category: /ergonom|ejecutiv|oficina|operativ|escritorio/,
  },
  { value: 'juego', label: 'Jugar en la computadora', category: /gamer|gaming/ },
  { value: 'comedor', label: 'El comedor', category: /comedor|cocina/ },
  {
    value: 'visitas',
    label: 'Recibir visitas o una sala',
    category: /visita|sala|espera|recepcion/,
  },
];

const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

const priceOf = (p: Product) => Number(p.precio_oferta ?? p.precio_base);

function isForUse(product: Product, use: ChairUse | undefined): boolean {
  const text = normalize(
    `${product.categoria?.nombre ?? ''} ${product.categoria?.slug ?? ''}`,
  );
  return USES.some((u) => u.value === use && u.category.test(text));
}

const isLongSitting = (use?: ChairUse) => use === 'trabajo' || use === 'juego';

/** Preguntas que tocan según lo respondido y lo que hay en el catálogo. */
export function getGuideSteps(
  products: Product[],
  answers: GuideAnswers,
): GuideStep[] {
  const steps: GuideStep[] = [
    {
      key: 'uso',
      title: '¿Para qué la vas a usar?',
      options: USES.filter((u) => products.some((p) => isForUse(p, u.value))),
    },
  ];
  if (isLongSitting(answers.uso)) {
    steps.push({
      key: 'horas',
      title: '¿Cuántas horas al día pasarás sentado?',
      options: [
        { value: 'pocas', label: 'Menos de 3 horas' },
        { value: 'medias', label: 'De 3 a 6 horas' },
        { value: 'muchas', label: 'Más de 6 horas' },
      ],
    });
  }
  steps.push(
    {
      key: 'peso',
      title: '¿Cuánto pesa quien la usará?',
      help: 'Descartamos las sillas que no soportan ese peso.',
      options: [
        { value: 90, label: 'Hasta 90 kg' },
        { value: 110, label: 'De 90 a 110 kg' },
        { value: 130, label: 'De 110 a 130 kg' },
        { value: 150, label: 'De 130 a 150 kg' },
        { value: 0, label: 'Prefiero no decirlo' },
      ],
    },
    {
      key: 'presupuesto',
      title: '¿Cuánto quieres gastar por silla?',
      help: 'Precios sin IVA ni envío.',
      options: [
        { value: 100, label: 'Hasta $100' },
        { value: 200, label: 'Hasta $200' },
        { value: 300, label: 'Hasta $300' },
        { value: 0, label: 'Sin límite' },
      ],
    },
  );
  return steps;
}

function evaluate(product: Product, answers: GuideAnswers) {
  const specs = product.especificaciones ?? {};
  const dims = product.dimensiones ?? {};
  const reasons: string[] = [];
  let score = 0;
  let caution: string | undefined;

  if (isLongSitting(answers.uso)) {
    // Cuantas más horas, más cuenta la ergonomía.
    const weight = { pocas: 1, medias: 2, muchas: 3 }[answers.horas ?? 'pocas'];
    if (specs.soporte_lumbar) {
      score += weight * 2;
      reasons.push('Soporte lumbar para la espalda');
    }
    if (/ajustable|regulable|\dd\b/i.test(specs.reposabrazos ?? '')) {
      score += weight;
      reasons.push('Reposabrazos ajustables');
    }
    const min = dims.altura_asiento_min_cm;
    const max = dims.altura_asiento_max_cm;
    if (min && max && max > min) {
      score += weight;
      reasons.push(`Altura regulable de ${min} a ${max} cm`);
    }
  }

  if (product.peso_soportado_kg) {
    reasons.push(`Soporta hasta ${product.peso_soportado_kg} kg`);
  } else if (answers.peso) {
    score -= 5;
    caution = 'No tenemos su peso máximo publicado: confírmalo antes de comprar.';
  }
  if (product.es_destacado) score += 1;

  return { product, score, recommendation: { id: product.id_producto, reasons, caution } };
}

/** El peso nunca se negocia; el presupuesto sí, si no queda ninguna silla. */
export function recommendChairs(products: Product[], answers: GuideAnswers) {
  const { uso, peso, presupuesto } = answers;
  const suitable = products
    .filter((p) => isForUse(p, uso))
    .filter(
      (p) => !peso || !p.peso_soportado_kg || p.peso_soportado_kg >= peso,
    )
    .map((p) => evaluate(p, answers));
  const affordable = suitable.filter(
    ({ product }) => !presupuesto || priceOf(product) <= presupuesto,
  );
  const overBudget = affordable.length === 0 && suitable.length > 0;
  const byPrice = (a: { product: Product }, b: { product: Product }) =>
    priceOf(a.product) - priceOf(b.product);

  const ranked = overBudget
    ? [...suitable].sort(byPrice)
    : [...affordable].sort((a, b) => b.score - a.score || byPrice(a, b));
  const items: Array<{ product: Product; recommendation: Recommendation }> =
    ranked.slice(0, RESULTS);
  return { items, overBudget };
}
