import { useAuth } from '../context/AuthContext';
import { favoritesOf } from '../utils/productLists';
import type { StoredList } from '../utils/storedList';

/** Favoritos de la cuenta con sesión iniciada; `null` si no hay sesión. */
export function useFavorites(): StoredList | null {
  const { user } = useAuth();
  return user ? favoritesOf(user.id_usuario) : null;
}
