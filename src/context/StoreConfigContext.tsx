import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { fetchStoreConfig } from '../api/catalog.api';
import { withRetry } from '../utils/retry';
import type { StoreConfig } from '../types/models';

const EMPTY_STORE_CONFIG: StoreConfig = {
  nombre_tienda: '',
  slogan: '',
  cintillo_superior: '',
  whatsapp_numero: '',
  email_contacto: '',
  direccion_local: '',
  horario_atencion: '',
  iva_porcentaje: 15,
  envio_gratis_desde: 0,
  datos_bancarios: null,
  redes_sociales: null,
  banners_home: null,
};

/** `failed` solo si nunca cargó: después se conserva la última conocida. */
type StoreConfigStatus = 'loading' | 'ready' | 'failed';

interface StoreConfigContextValue {
  config: StoreConfig;
  status: StoreConfigStatus;
  refreshConfig: () => Promise<void>;
}

const StoreConfigContext = createContext<StoreConfigContextValue>({
  config: EMPTY_STORE_CONFIG,
  status: 'loading',
  refreshConfig: async () => {},
});

export function StoreConfigProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<StoreConfig>(EMPTY_STORE_CONFIG);
  const [status, setStatus] = useState<StoreConfigStatus>('loading');

  async function refreshConfig() {
    try {
      const remote = await withRetry(fetchStoreConfig);
      setConfig(remote);
      setStatus('ready');
    } catch {
      setStatus((prev) => (prev === 'ready' ? prev : 'failed'));
    }
  }

  useEffect(() => {
    void refreshConfig();
  }, []);

  return (
    <StoreConfigContext.Provider value={{ config, status, refreshConfig }}>
      {children}
    </StoreConfigContext.Provider>
  );
}

export function useStoreConfig() {
  return useContext(StoreConfigContext);
}
