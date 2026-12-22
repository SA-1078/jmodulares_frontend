import type { ProductQueryParams } from '../api/catalog.api';
import type { CatalogFilters } from '../types/catalog';

export const DEFAULT_SORT = 'recientes';
const PAGE_SIZE = 12;

const toPrice = (text: string | null): number | undefined => {
  const value = Number(text);
  return text && Number.isFinite(value) && value >= 0 ? value : undefined;
};

/** Los filtros viven en la URL: así se comparten y funciona el botón Atrás. */
export function parseCatalogFilters(params: URLSearchParams): CatalogFilters {
  const page = Number(params.get('pagina'));
  return {
    categoria: params.get('categoria') || '',
    search: params.get('search') || '',
    color: params.get('color') || '',
    material: params.get('material') || '',
    minPrecio: toPrice(params.get('minPrecio')),
    maxPrecio: toPrice(params.get('maxPrecio')),
    disponibles: params.get('disponibles') === 'true',
    ofertas:
      (params.get('enOferta') || params.get('ofertas') || '') === 'true',
    sort: params.get('sort') || DEFAULT_SORT,
    pagina: Number.isInteger(page) && page > 0 ? page : 1,
  };
}

export function toCatalogSearchParams(
  filters: CatalogFilters,
): URLSearchParams {
  const entries: Record<string, string | number | undefined> = {
    categoria: filters.categoria,
    search: filters.search,
    color: filters.color,
    material: filters.material,
    minPrecio: filters.minPrecio,
    maxPrecio: filters.maxPrecio,
    disponibles: filters.disponibles ? 'true' : '',
    enOferta: filters.ofertas ? 'true' : '',
    sort: filters.sort === DEFAULT_SORT ? '' : filters.sort,
    pagina: filters.pagina > 1 ? filters.pagina : '',
  };
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(entries)) {
    if (value !== undefined && value !== '') params.set(key, String(value));
  }
  return params;
}

export function toProductQuery(filters: CatalogFilters): ProductQueryParams {
  return {
    page: filters.pagina,
    limit: PAGE_SIZE,
    categoriaSlug: filters.categoria || undefined,
    search: filters.search || undefined,
    color: filters.color || undefined,
    material: filters.material || undefined,
    minPrecio: filters.minPrecio,
    maxPrecio: filters.maxPrecio,
    soloDisponibles: filters.disponibles ? 'true' : undefined,
    enOferta: filters.ofertas ? 'true' : undefined,
    sort: filters.sort,
  };
}

export interface ActiveFilter {
  key: string;
  label: string;
  /** Cambio que quita este filtro. */
  clear: Partial<CatalogFilters>;
}

/** Filtros del panel que están puestos; categoría y búsqueda ya se ven aparte. */
export function getActiveFilters(filters: CatalogFilters): ActiveFilter[] {
  const { minPrecio: min, maxPrecio: max } = filters;
  const active: ActiveFilter[] = [];
  if (min !== undefined || max !== undefined) {
    const label =
      min !== undefined && max !== undefined
        ? `$${min} a $${max}`
        : min !== undefined
          ? `Desde $${min}`
          : `Hasta $${max}`;
    active.push({
      key: 'precio',
      label,
      clear: { minPrecio: undefined, maxPrecio: undefined },
    });
  }
  if (filters.color) {
    active.push({ key: 'color', label: filters.color, clear: { color: '' } });
  }
  if (filters.material) {
    active.push({
      key: 'material',
      label: filters.material,
      clear: { material: '' },
    });
  }
  if (filters.ofertas) {
    active.push({ key: 'ofertas', label: 'En oferta', clear: { ofertas: false } });
  }
  if (filters.disponibles) {
    active.push({
      key: 'disponibles',
      label: 'Con stock',
      clear: { disponibles: false },
    });
  }
  return active;
}

export const NO_FILTERS: Partial<CatalogFilters> = {
  search: '',
  color: '',
  material: '',
  minPrecio: undefined,
  maxPrecio: undefined,
  disponibles: false,
  ofertas: false,
};
