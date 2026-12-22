const STORAGE_KEY = 'jm_recarga';
const RETRY_AFTER_MS = 30_000;

/**
 * Tras publicar una versión, una pestaña abierta pide archivos que ya no
 * existen. Recargar trae los nuevos; la marca evita recargar sin parar.
 */
export function reloadOnStaleChunk() {
  window.addEventListener('vite:preloadError', () => {
    try {
      const last = Number(sessionStorage.getItem(STORAGE_KEY));
      if (Date.now() - last < RETRY_AFTER_MS) return;
      sessionStorage.setItem(STORAGE_KEY, String(Date.now()));
      window.location.reload();
    } catch {
      // Sin almacenamiento no se puede evitar el bucle: queda el aviso.
    }
  });
}
