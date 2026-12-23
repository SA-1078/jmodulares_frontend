import { useSyncExternalStore } from 'react';

export interface StoredList {
  max: number;
  getIds: () => number[];
  subscribe: (listener: () => void) => () => void;
  add: (id: number) => void;
  remove: (ids: number[]) => void;
  toggle: (id: number) => void;
  replace: (ids: number[]) => void;
}

function readIds(key: string): number[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    if (!Array.isArray(saved)) return [];
    return saved.filter((id): id is number => Number.isInteger(id) && id > 0);
  } catch {
    return [];
  }
}

/**
 * Lista de ids de producto guardada en este navegador, la más reciente primero.
 * Al llenarse descarta la más antigua o, si no, ignora las nuevas.
 */
export function createStoredList(
  key: string,
  max: number,
  { dropOldest = false } = {},
): StoredList {
  let ids = readIds(key).slice(0, max);
  const listeners = new Set<() => void>();
  const notify = () => listeners.forEach((listener) => listener());

  const replace = (next: number[]) => {
    ids = [...new Set(next)].slice(0, max);
    try {
      localStorage.setItem(key, JSON.stringify(ids));
    } catch {
      // Sin almacenamiento, la lista dura lo que dure la página.
    }
    notify();
  };
  const add = (id: number) => {
    const others = ids.filter((other) => other !== id);
    if (others.length >= max && !dropOldest) return;
    replace([id, ...others]);
  };
  const remove = (removed: number[]) =>
    replace(ids.filter((id) => !removed.includes(id)));

  // Mantiene iguales las pestañas abiertas; `key` es null al vaciar todo.
  window.addEventListener('storage', (event) => {
    if (event.key !== key && event.key !== null) return;
    ids = readIds(key).slice(0, max);
    notify();
  });

  return {
    max,
    getIds: () => ids,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    add,
    remove,
    replace,
    toggle: (id) => (ids.includes(id) ? remove([id]) : add(id)),
  };
}

export function useStoredIds(list: StoredList): number[] {
  return useSyncExternalStore(list.subscribe, list.getIds);
}
