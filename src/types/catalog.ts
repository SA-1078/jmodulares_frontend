export interface CatalogFacets {
  precio: { min: number; max: number };
  colores: Array<{ nombre: string; hex: string }>;
  materiales: string[];
}

export interface CatalogFilters {
  categoria: string;
  search: string;
  color: string;
  material: string;
  minPrecio?: number;
  maxPrecio?: number;
  disponibles: boolean;
  ofertas: boolean;
  sort: string;
  pagina: number;
}
