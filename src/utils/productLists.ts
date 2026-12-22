import { createStoredList } from './storedList';

export const favorites = createStoredList('jm_favoritos', 60);
export const compareList = createStoredList('jm_comparar', 4);
/** Una más de las que se muestran, porque la silla abierta no se repite. */
export const recentlyViewed = createStoredList('jm_vistos', 5, {
  dropOldest: true,
});
