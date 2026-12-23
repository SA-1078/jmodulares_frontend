import { type ComponentType, lazy } from 'react';

/** Página que se descarga al visitarla; `name` es el componente exportado. */
export function lazyPage<K extends string, P>(
  load: () => Promise<Record<K, ComponentType<P>>>,
  name: K,
) {
  return lazy(async () => ({ default: (await load())[name] }));
}
