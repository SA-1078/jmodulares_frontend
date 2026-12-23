import { createStoredList, type StoredList } from './storedList';

const favoritesByUser = new Map<number, StoredList>();

/** Cada cuenta tiene su lista: el navegador puede ser compartido. */
export function favoritesOf(userId: number): StoredList {
  const existing = favoritesByUser.get(userId);
  if (existing) return existing;
  const created = createStoredList(`jm_favoritos_${userId}`, 60);
  favoritesByUser.set(userId, created);
  return created;
}

export const compareList = createStoredList('jm_comparar', 4);
/** Una más de las que se muestran, porque la silla abierta no se repite. */
export const recentlyViewed = createStoredList('jm_vistos', 5, {
  dropOldest: true,
});
