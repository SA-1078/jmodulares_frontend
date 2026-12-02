import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { fetchStoreConfig } from '../api/catalog.api';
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

interface StoreConfigContextValue {
  config: StoreConfig;
  refreshConfig: () => Promise<void>;
}

const StoreConfigContext = createContext<StoreConfigContextValue>({
  config: EMPTY_STORE_CONFIG,
  refreshConfig: async () => {},
});

export function StoreConfigProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<StoreConfig>(EMPTY_STORE_CONFIG);

  async function refreshConfig() {
    try {
      const remote = await fetchStoreConfig();
      if (remote) setConfig(remote);
    } catch {
      setConfig(EMPTY_STORE_CONFIG);
    }
  }

  useEffect(() => {
    void refreshConfig();
  }, []);

  return (
    <StoreConfigContext.Provider value={{ config, refreshConfig }}>
      {children}
    </StoreConfigContext.Provider>
  );
}

export function useStoreConfig() {
  return useContext(StoreConfigContext);
}
