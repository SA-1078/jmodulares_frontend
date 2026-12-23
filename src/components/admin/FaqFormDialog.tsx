import { FormEvent, useState } from 'react';
import {
  Alert,
  Autocomplete,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Stack,
  Switch,
  TextField,
} from '@mui/material';
import { createFaqApi, updateFaqApi } from '../../api/faq.api';
import { useAdminAction } from '../../hooks/useAdminAction';
import type { Faq } from '../../types/faq';

interface Props {
  /** null para crear una pregunta nueva. */
  editing: Faq | null;
  categories: string[];
  nextOrder: number;
  onClose: () => void;
  onSaved: () => void;
}

/** Se monta al abrirse, así que los campos parten de la pregunta recibida. */
export function FaqFormDialog({
  editing,
  categories,
  nextOrder,
  onClose,
  onSaved,
}: Props) {
  const [pregunta, setPregunta] = useState(editing?.pregunta ?? '');
  const [respuesta, setRespuesta] = useState(editing?.respuesta ?? '');
  const [categoria, setCategoria] = useState(editing?.categoria ?? '');
  const [orden, setOrden] = useState(String(editing?.orden ?? nextOrder));
  const [activo, setActivo] = useState(editing?.activo ?? true);
  const { error, busy, run } = useAdminAction();

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    const payload = {
      pregunta: pregunta.trim(),
      respuesta: respuesta.trim(),
      categoria: categoria.trim() || null,
      orden: Number(orden) || 0,
      activo,
    };
    const saved = await run(async () => {
      if (!payload.pregunta || !payload.respuesta) {
        throw new Error('Texto vacío');
      }
      await (editing
        ? updateFaqApi(editing.id_faq, payload)
        : createFaqApi(payload));
    }, 'No se pudo guardar. Comprueba que la pregunta y la respuesta tengan texto.');
    if (saved) onSaved();
  };

  return (
    <Dialog open onClose={onClose} maxWidth="sm" fullWidth>
      <Box component="form" onSubmit={handleSave}>
        <DialogTitle>
          {editing ? 'Editar pregunta' : 'Nueva pregunta'}
        </DialogTitle>
        <DialogContent dividers>
          <Stack spacing={2}>
            <TextField
              required
              label="Pregunta"
              slotProps={{ htmlInput: { maxLength: 500 } }}
              value={pregunta}
              onChange={(e) => setPregunta(e.target.value)}
            />
            <TextField
              required
              multiline
              minRows={4}
              maxRows={10}
              label="Respuesta"
              value={respuesta}
              onChange={(e) => setRespuesta(e.target.value)}
            />
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Autocomplete
                freeSolo
                fullWidth
                options={categories}
                inputValue={categoria}
                onInputChange={(_e, value) => setCategoria(value)}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Categoría"
                    helperText="Agrupa las preguntas en la página"
                    inputProps={{ ...params.inputProps, maxLength: 100 }}
                  />
                )}
              />
              <TextField
                type="number"
                label="Orden"
                helperText="Menor va primero"
                slotProps={{ htmlInput: { min: 0, max: 9999, step: 1 } }}
                value={orden}
                onChange={(e) => setOrden(e.target.value)}
                sx={{ minWidth: 150 }}
              />
            </Stack>
            <FormControlLabel
              control={
                <Switch
                  color="secondary"
                  checked={activo}
                  onChange={(e) => setActivo(e.target.checked)}
                />
              }
              label="Publicada en la tienda"
            />
          </Stack>
        </DialogContent>
        {error && <Alert severity="error">{error}</Alert>}
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={onClose}>Cancelar</Button>
          <Button
            type="submit"
            variant="contained"
            color="secondary"
            disabled={busy}
          >
            {busy ? 'Guardando...' : 'Guardar pregunta'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
