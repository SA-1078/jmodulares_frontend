import { FormEvent, useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useStoreConfig } from '../../context/StoreConfigContext';
import { updateStoreConfigApi } from '../../api/admin.api';
import { useAdminAction } from '../../hooks/useAdminAction';

export function AdminLegalSettingsCard() {
  const { config, refreshConfig } = useStoreConfig();
  const [terminos, setTerminos] = useState('');
  const [privacidad, setPrivacidad] = useState('');
  const [garantia, setGarantia] = useState('');
  const [saved, setSaved] = useState(false);
  const { error, busy, run } = useAdminAction();

  useEffect(() => {
    setTerminos(config.politicas_legales?.terminos_condiciones || '');
    setPrivacidad(config.politicas_legales?.politica_privacidad || '');
    setGarantia(config.politicas_legales?.garantia_devoluciones || '');
  }, [config]);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaved(false);
    const payload = {
      politicas_legales: {
        terminos_condiciones: terminos.trim(),
        politica_privacidad: privacidad.trim(),
        garantia_devoluciones: garantia.trim(),
      },
    };
    const ok = await run(
      () => updateStoreConfigApi(payload),
      'No se pudieron guardar las políticas legales.',
    );
    if (!ok) return;
    await refreshConfig();
    setSaved(true);
  };

  return (
    <Paper variant="outlined" sx={{ p: 3.5 }}>
      <Typography variant="h5" sx={{ mb: 0.5 }}>
        Políticas Legales y Comerciales
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
        Personaliza tus textos legales (si los dejas vacíos, la tienda muestra automáticamente las plantillas base para Ecuador con los datos de tu negocio).
      </Typography>
      {saved && (
        <Alert severity="success" sx={{ mb: 2 }}>
          Políticas legales actualizadas en la tienda.
        </Alert>
      )}
      <Box component="form" onSubmit={handleSave}>
        <Stack spacing={2.5}>
          <TextField
            fullWidth
            multiline
            rows={4}
            label="Términos y Condiciones de Compra (/terminos)"
            value={terminos}
            onChange={(e) => setTerminos(e.target.value)}
          />
          <TextField
            fullWidth
            multiline
            rows={4}
            label="Política de Privacidad y Datos - LOPDP (/privacidad)"
            value={privacidad}
            onChange={(e) => setPrivacidad(e.target.value)}
          />
          <TextField
            fullWidth
            multiline
            rows={4}
            label="Política de Garantía, Cambios y Devoluciones (/garantia-devoluciones)"
            value={garantia}
            onChange={(e) => setGarantia(e.target.value)}
          />
          {error && <Alert severity="error">{error}</Alert>}
          <Box>
            <Button type="submit" variant="contained" color="secondary" disabled={busy}>
              Guardar políticas legales
            </Button>
          </Box>
        </Stack>
      </Box>
    </Paper>
  );
}
