import { useEffect, useState } from 'react';
import { fetchProducts } from '../api/catalog.api';
import type { GuideAnswers, GuideStep } from '../types/guide';
import type { Product } from '../types/models';
import { getGuideSteps } from '../utils/chairGuide';

const STORAGE_KEY = 'jm_guia';
const MAX_PAGES = 5;

async function fetchAvailableProducts(): Promise<Product[]> {
  const products: Product[] = [];
  for (let page = 1; page <= MAX_PAGES; page++) {
    const { items, meta } = await fetchProducts({
      page,
      limit: 100,
      soloDisponibles: 'true',
    });
    products.push(...items);
    if (page >= meta.totalPages) break;
  }
  return products;
}

function readAnswers(): GuideAnswers {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '{}') as GuideAnswers;
  } catch {
    return {};
  }
}

/**
 * Las respuestas se recuerdan al volver de una ficha, hasta cerrar la pestaña.
 * No van en la dirección porque incluyen el peso de la persona.
 */
export function useChairGuide() {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [answers, setAnswers] = useState<GuideAnswers>(readAnswers);

  useEffect(() => {
    void fetchAvailableProducts()
      .then(setProducts)
      .catch(() => setFailed(true));
  }, []);

  const save = (next: GuideAnswers) => {
    setAnswers(next);
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Sin almacenamiento, solo se pierde el recuerdo.
    }
  };

  const steps = getGuideSteps(products ?? [], answers);
  const answered = steps.findIndex((s) => answers[s.key] === undefined);
  const index = answered === -1 ? steps.length : answered;

  return {
    products,
    failed,
    answers,
    steps,
    /** Igual a `steps.length` cuando ya se respondió todo. */
    index,
    answer: (step: GuideStep, value: string | number) =>
      save({ ...answers, [step.key]: value }),
    back: () => save({ ...answers, [steps[index - 1].key]: undefined }),
    restart: () => save({}),
  };
}
