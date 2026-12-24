import axios from 'axios';

const DELAYS_MS = [1000, 3000];

/** El servidor respondió y rechazó la petición: repetirla daría lo mismo. */
const isRejected = (err: unknown) => {
  const status = axios.isAxiosError(err) ? err.response?.status : undefined;
  return status !== undefined && status < 500;
};

/** Repite una lectura si falla la red o el servidor. */
export async function withRetry<T>(load: () => Promise<T>): Promise<T> {
  for (const delay of DELAYS_MS) {
    try {
      return await load();
    } catch (err: unknown) {
      if (isRejected(err)) throw err;
      await new Promise((resolve) => window.setTimeout(resolve, delay));
    }
  }
  return load();
}
