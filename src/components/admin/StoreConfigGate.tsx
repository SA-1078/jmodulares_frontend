import { useState, type ReactNode } from 'react';
import { Alert, Button, CircularProgress } from '@mui/material';
import { useStoreConfig } from '../../context/StoreConfigContext';

/** Sin la configuración real, guardar estos formularios la dejaría en blanco. */
export function StoreConfigGate({ children }: { children: ReactNode }) {
  const { status, refreshConfig } = useStoreConfig();
  const [retrying, setRetrying] = useState(false);

  if (status === 'ready') return children;
  if (status === 'loading') return <CircularProgress color="secondary" />;

  const retry = async () => {
    setRetrying(true);
    await refreshConfig();
    setRetrying(false);
  };
  return (
    <Alert
      severity="error"
      action={
        <Button color="inherit" disabled={retrying} onClick={() => void retry()}>
          Reintentar
        </Button>
      }
    >
      No pudimos cargar la configuración actual. Para no borrarla, no se puede
      editar hasta que cargue.
    </Alert>
  );
}
