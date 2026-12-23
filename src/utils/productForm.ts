import type { Product } from '../types/models';
import type { ImageDraft } from '../components/admin/product-form/ProductImagesEditor';
import type { VariantDraft } from '../components/admin/product-form/ProductVariantsEditor';

export interface VolumeTierDraft {
  min_cantidad: string;
  precio_unitario: string;
}

/** Los números se guardan como texto para poder dejar un campo vacío. */
export interface ProductFormState {
  nombre: string;
  descripcion: string;
  precio_base: string;
  precio_oferta: string;
  material: string;
  peso_soportado_kg: string;
  garantia_meses: string;
  etiqueta_promocion: string;
  id_categoria: number;
  es_destacado: boolean;
  peso_envio_kg: string;
  requiere_armado: boolean;
  dimensiones: Record<DimensionKey, string>;
  soporte_lumbar: '' | 'si' | 'no';
  especificaciones: Record<SpecKey, string>;
  precios_volumen: VolumeTierDraft[];
  meta_title: string;
  meta_description: string;
  imagenes: ImageDraft[];
  variantes: VariantDraft[];
}

export const DIMENSION_FIELDS = [
  { key: 'alto_cm', label: 'Alto total (cm)' },
  { key: 'ancho_cm', label: 'Ancho (cm)' },
  { key: 'profundo_cm', label: 'Profundidad (cm)' },
  { key: 'altura_asiento_min_cm', label: 'Asiento, altura mín. (cm)' },
  { key: 'altura_asiento_max_cm', label: 'Asiento, altura máx. (cm)' },
] as const;
type DimensionKey = (typeof DIMENSION_FIELDS)[number]['key'];

export const SPEC_FIELDS = [
  { key: 'reposabrazos', label: 'Reposabrazos' },
  { key: 'reclinacion', label: 'Reclinación' },
  { key: 'piston', label: 'Pistón' },
  { key: 'base', label: 'Base' },
  { key: 'ruedas', label: 'Ruedas' },
] as const;
type SpecKey = (typeof SPEC_FIELDS)[number]['key'];

const toText = (value: unknown): string =>
  value === null || value === undefined ? '' : String(value);
const toNumber = (text: string): number | null =>
  text.trim() === '' ? null : Number(text);

function mapKeys<K extends string>(
  fields: ReadonlyArray<{ key: K }>,
  source: Partial<Record<K, unknown>> | null | undefined,
): Record<K, string> {
  return Object.fromEntries(
    fields.map(({ key }) => [key, toText(source?.[key])]),
  ) as Record<K, string>;
}

function toImageDrafts(product: Product): ImageDraft[] {
  if (product.imagenes?.length) {
    return product.imagenes.map((img, idx) => ({
      id_imagen: img.id_imagen,
      url: img.url,
      alt_text: img.alt_text || '',
      orden: img.orden ?? idx,
      es_principal: img.es_principal,
    }));
  }
  if (!product.imagen_principal) return [];
  return [
    {
      url: product.imagen_principal,
      alt_text: product.nombre,
      orden: 0,
      es_principal: true,
    },
  ];
}

function toVariantDrafts(product: Product | null): VariantDraft[] {
  if (product?.variantes?.length) {
    return product.variantes.map((v) => ({
      id_variante: v.id_variante,
      sku: v.sku,
      color_nombre: v.color_nombre,
      color_hex: v.color_hex,
      acabado: v.acabado || '',
      stock_actual: v.stock_actual,
      stock_anterior: v.stock_actual,
      precio_variante: v.precio_variante,
    }));
  }
  return [
    {
      sku: `JM-${Date.now().toString().slice(-4)}-NEG`,
      color_nombre: 'Negro',
      color_hex: '#1F2937',
      acabado: '',
      stock_actual: 10,
    },
  ];
}

export function toProductForm(
  product: Product | null,
  defaultCategoryId: number,
): ProductFormState {
  const lumbar = product?.especificaciones?.soporte_lumbar;
  return {
    nombre: product?.nombre ?? '',
    descripcion: product?.descripcion ?? '',
    precio_base: toText(product ? Number(product.precio_base) : 150),
    precio_oferta: product?.precio_oferta
      ? String(Number(product.precio_oferta))
      : '',
    material: product?.material ?? 'Malla transpirable',
    peso_soportado_kg: product ? toText(product.peso_soportado_kg) : '130',
    garantia_meses: toText(product?.garantia_meses ?? 12),
    etiqueta_promocion: product?.etiqueta_promocion ?? '',
    id_categoria: product?.id_categoria ?? defaultCategoryId,
    es_destacado: product?.es_destacado ?? false,
    peso_envio_kg: product?.peso_envio_kg
      ? String(Number(product.peso_envio_kg))
      : '',
    requiere_armado: product?.requiere_armado ?? true,
    dimensiones: mapKeys(DIMENSION_FIELDS, product?.dimensiones),
    soporte_lumbar: lumbar === undefined ? '' : lumbar ? 'si' : 'no',
    especificaciones: mapKeys(SPEC_FIELDS, product?.especificaciones),
    precios_volumen: (product?.precios_volumen ?? []).map((t) => ({
      min_cantidad: String(t.min_cantidad),
      precio_unitario: String(t.precio_unitario),
    })),
    meta_title: product?.meta_title ?? '',
    meta_description: product?.meta_description ?? '',
    imagenes: product ? toImageDrafts(product) : [],
    variantes: toVariantDrafts(product),
  };
}

/** Devuelve el primer problema que el navegador no detecta, o ''. */
export function validateProductForm(form: ProductFormState): string {
  const quantities = form.precios_volumen.map((t) => Number(t.min_cantidad));
  if (new Set(quantities).size !== quantities.length) {
    return 'Hay dos precios por volumen con la misma cantidad mínima.';
  }
  const currentPrice = Number(form.precio_oferta || form.precio_base);
  const tooHigh = form.precios_volumen.some(
    (t) => Number(t.precio_unitario) >= currentPrice,
  );
  if (tooHigh) {
    return `Cada precio por volumen debe ser menor que el precio actual ($${currentPrice.toFixed(2)}).`;
  }
  const { altura_asiento_min_cm: min, altura_asiento_max_cm: max } =
    form.dimensiones;
  if (min && max && Number(min) > Number(max)) {
    return 'La altura mínima del asiento no puede superar a la máxima.';
  }
  return '';
}

const nullIfEmpty = (value: object) =>
  Object.keys(value).length > 0 ? value : null;

export function toProductPayload(
  form: ProductFormState,
): Record<string, unknown> {
  const dimensiones = Object.fromEntries(
    Object.entries(form.dimensiones)
      .filter(([, v]) => v.trim() !== '')
      .map(([k, v]) => [k, Number(v)]),
  );
  const especificaciones = {
    ...(form.soporte_lumbar
      ? { soporte_lumbar: form.soporte_lumbar === 'si' }
      : {}),
    ...Object.fromEntries(
      Object.entries(form.especificaciones)
        .map(([k, v]) => [k, v.trim()])
        .filter(([, v]) => v !== ''),
    ),
  };
  const tiers = form.precios_volumen
    .map((t) => ({
      min_cantidad: Number(t.min_cantidad),
      precio_unitario: Number(t.precio_unitario),
    }))
    .sort((a, b) => a.min_cantidad - b.min_cantidad);

  return {
    nombre: form.nombre,
    descripcion: form.descripcion,
    precio_base: Number(form.precio_base),
    precio_oferta: Number(form.precio_oferta) || null,
    material: form.material,
    peso_soportado_kg: toNumber(form.peso_soportado_kg),
    garantia_meses: toNumber(form.garantia_meses) ?? 12,
    etiqueta_promocion: form.etiqueta_promocion.trim() || null,
    id_categoria: form.id_categoria,
    es_destacado: form.es_destacado,
    peso_envio_kg: toNumber(form.peso_envio_kg),
    requiere_armado: form.requiere_armado,
    dimensiones: nullIfEmpty(dimensiones),
    especificaciones: nullIfEmpty(especificaciones),
    precios_volumen: tiers.length > 0 ? tiers : null,
    meta_title: form.meta_title.trim() || null,
    meta_description: form.meta_description.trim() || null,
    imagen_principal:
      form.imagenes.find((i) => i.es_principal)?.url || form.imagenes[0]?.url,
    imagenes: form.imagenes.map((img, idx) => ({
      url: img.url,
      alt_text: img.alt_text || form.nombre,
      orden: idx,
      es_principal: img.es_principal,
    })),
    variantes: form.variantes.map((v) => ({
      ...v,
      acabado: v.acabado || null,
      stock_actual: Number(v.stock_actual),
      precio_variante: v.precio_variante ? Number(v.precio_variante) : null,
    })),
  };
}
