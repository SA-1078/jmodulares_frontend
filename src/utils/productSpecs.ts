import type { Product } from '../types/models';

export interface ProductSpec {
  label: string;
  value: string;
}

/** Características con dato, en el orden en que se muestran. */
export function getProductSpecs(product: Product): ProductSpec[] {
  const specs = product.especificaciones || {};
  const dims = product.dimensiones || {};
  const cm = (value?: number) => (value ? `${value} cm` : '');
  const seatHeight = [
    ...new Set(
      [dims.altura_asiento_min_cm, dims.altura_asiento_max_cm].filter(Boolean),
    ),
  ].join(' a ');

  const rows: Array<[string, string | undefined]> = [
    ['Material principal', product.material],
    [
      'Peso soportado',
      product.peso_soportado_kg ? `${product.peso_soportado_kg} kg` : '',
    ],
    [
      'Soporte lumbar',
      specs.soporte_lumbar === undefined
        ? ''
        : specs.soporte_lumbar
          ? 'Sí, integrado'
          : 'Estándar',
    ],
    ['Reposabrazos', specs.reposabrazos],
    ['Reclinación', specs.reclinacion],
    ['Pistón', specs.piston],
    ['Base', specs.base],
    ['Ruedas', specs.ruedas],
    ['Altura del asiento', seatHeight && `${seatHeight} cm`],
    ['Alto total', cm(dims.alto_cm)],
    ['Ancho', cm(dims.ancho_cm)],
    ['Profundidad', cm(dims.profundo_cm)],
    ['Garantía', `${product.garantia_meses} meses`],
    [
      'Armado',
      product.requiere_armado
        ? 'Incluye kit y manual de armado'
        : 'Se entrega armada',
    ],
  ];
  return rows.flatMap(([label, value]) => (value ? [{ label, value }] : []));
}
