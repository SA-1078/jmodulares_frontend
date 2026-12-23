import { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import {
  createFaqApi,
  deleteFaqApi,
  fetchAllFaqsApi,
  updateFaqApi,
} from '../../api/faq.api';
import { FaqFormDialog } from '../../components/admin/FaqFormDialog';
import { FaqTable } from '../../components/admin/FaqTable';
import { useAuth } from '../../context/AuthContext';
import { useAdminAction } from '../../hooks/useAdminAction';
import type { Faq } from '../../types/faq';
import { SUGGESTED_FAQS } from '../../utils/faq';

const LOAD_ERROR = 'No se pudieron cargar las preguntas. Recarga la página.';

export function AdminFaqPage() {
  const { user } = useAuth();
  const [faqs, setFaqs] = useState<Faq[] | null>(null);
  const [dialog, setDialog] = useState<{ faq: Faq | null } | null>(null);
  const [loadError, setLoadError] = useState('');
  const { error, busy, run, clearError } = useAdminAction();

  const load = useCallback(async () => {
    try {
      setFaqs(await fetchAllFaqsApi());
      setLoadError('');
    } catch {
      setLoadError(LOAD_ERROR);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const act = async (action: () => Promise<unknown>, fallback: string) => {
    await run(action, fallback);
    await load();
  };

  const handleDelete = (faq: Faq) => {
    if (!window.confirm(`¿Eliminar la pregunta "${faq.pregunta}"?`)) return;
    void act(
      () => deleteFaqApi(faq.id_faq),
      'No se pudo eliminar la pregunta.',
    );
  };

  const addSuggestions = () =>
    act(async () => {
      for (const faq of SUGGESTED_FAQS) await createFaqApi(faq);
    }, 'No se pudieron crear todas las sugerencias.');

  const openDialog = (faq: Faq | null) => {
    clearError();
    setDialog({ faq });
  };

  const categories = [
    ...new Set((faqs ?? []).flatMap((f) => (f.categoria ? [f.categoria] : []))),
  ];
  const nextOrder = Math.max(0, ...(faqs ?? []).map((f) => f.orden)) + 1;

  return (
    <Stack spacing={3}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={2}
      >
        <Box>
          <Typography variant="h3">Preguntas frecuentes</Typography>
          <Typography variant="body2" color="text.secondary">
            Las publicadas aparecen en la tienda, agrupadas por categoría.
          </Typography>
        </Box>
        <Button
          variant="contained"
          color="secondary"
          startIcon={<AddIcon />}
          onClick={() => openDialog(null)}
        >
          Nueva pregunta
        </Button>
      </Stack>

      {(loadError || error) && (
        <Alert severity="error">{loadError || error}</Alert>
      )}
      {!faqs && !loadError && <CircularProgress color="secondary" />}
      {faqs?.length === 0 && (
        <Paper variant="outlined" sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" sx={{ mb: 1 }}>
            Todavía no hay preguntas
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Puedes empezar con {SUGGESTED_FAQS.length} borradores sobre pagos,
            envíos y garantía. No se publican hasta que los revises y actives.
          </Typography>
          <Button
            variant="outlined"
            disabled={busy}
            onClick={() => void addSuggestions()}
          >
            {busy ? 'Creando...' : 'Crear borradores'}
          </Button>
        </Paper>
      )}
      {faqs && faqs.length > 0 && (
        <FaqTable
          faqs={faqs}
          busy={busy}
          canDelete={user?.rol === 'admin'}
          onToggle={(faq) =>
            void act(
              () => updateFaqApi(faq.id_faq, { activo: !faq.activo }),
              'No se pudo cambiar la publicación.',
            )
          }
          onEdit={openDialog}
          onDelete={handleDelete}
        />
      )}

      {dialog && (
        <FaqFormDialog
          editing={dialog.faq}
          categories={categories}
          nextOrder={nextOrder}
          onClose={() => setDialog(null)}
          onSaved={() => {
            setDialog(null);
            void load();
          }}
        />
      )}
    </Stack>
  );
}
