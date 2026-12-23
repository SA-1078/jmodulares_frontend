import { useCallback, useState } from 'react';
import { getApiErrorMessage } from '../api/http';

export const IMAGE_ACCEPT = 'image/jpeg,image/png,image/webp';
export const IMAGE_UPLOAD_ERROR =
  'No se pudo subir la imagen. Usa un archivo JPG, PNG o WebP de menos de 4 MB.';

/** Ejecuta una acción del panel y expone el error para mostrarlo en pantalla. */
export function useAdminAction() {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  /** Devuelve true si la acción terminó bien. */
  const run = useCallback(
    async (action: () => Promise<unknown>, fallback: string) => {
      setBusy(true);
      setError('');
      try {
        await action();
        return true;
      } catch (err: unknown) {
        setError(getApiErrorMessage(err, fallback));
        return false;
      } finally {
        setBusy(false);
      }
    },
    [],
  );
  const clearError = useCallback(() => setError(''), []);

  return { error, busy, run, clearError };
}
