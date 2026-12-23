import { FormEvent, useState } from 'react';
import {
  Alert,
  Button,
  Grid2 as Grid,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import { useLeadSubmit } from '../../hooks/useLeadSubmit';
import {
  buildQuoteLead,
  EMPTY_QUOTE,
  type QuoteForm as QuoteFormState,
} from '../../utils/quote';
import { PrivacyNotice } from '../legal/PrivacyNotice';

const TEXT_FIELDS: Array<{
  key: keyof QuoteFormState;
  label: string;
  required?: boolean;
  type?: string;
  autoComplete?: string;
  helperText?: string;
  input: Record<string, unknown>;
}> = [
  {
    key: 'empresa',
    label: 'Empresa',
    required: true,
    autoComplete: 'organization',
    input: { maxLength: 80 },
  },
  {
    key: 'ruc',
    label: 'RUC (opcional)',
    helperText: '13 dígitos',
    input: {
      maxLength: 13,
      inputMode: 'numeric',
      pattern: '[0-9]{13}',
      title: 'El RUC tiene 13 dígitos',
    },
  },
  {
    key: 'contacto',
    label: 'Tu nombre',
    required: true,
    autoComplete: 'name',
    input: { maxLength: 80 },
  },
  {
    key: 'telefono',
    label: 'Teléfono / WhatsApp',
    required: true,
    type: 'tel',
    autoComplete: 'tel',
    input: { maxLength: 20 },
  },
  {
    key: 'email',
    label: 'Correo electrónico',
    required: true,
    type: 'email',
    autoComplete: 'email',
    input: { maxLength: 120 },
  },
  {
    key: 'ciudad',
    label: 'Ciudad de entrega',
    required: true,
    input: { maxLength: 80 },
  },
  {
    key: 'cantidad',
    label: 'Número de sillas',
    required: true,
    type: 'number',
    input: { min: 1, max: 100000, step: 1 },
  },
];

/** `models` son los nombres de sillas que se pueden elegir. */
export function QuoteForm({ models }: { models: string[] }) {
  const [form, setForm] = useState<QuoteFormState>(EMPTY_QUOTE);
  const { sending, done, error, submit } = useLeadSubmit();
  const set = (key: keyof QuoteFormState, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (await submit(buildQuoteLead(form))) setForm(EMPTY_QUOTE);
  };

  return (
    <Paper
      id="cotizar"
      component="form"
      variant="outlined"
      onSubmit={handleSubmit}
      sx={{ p: { xs: 2.5, sm: 4 }, scrollMarginTop: 90 }}
    >
      <Typography variant="h4" component="h2" sx={{ mb: 2.5 }}>
        Pide tu cotización
      </Typography>
      <Grid container spacing={2}>
        {TEXT_FIELDS.map((field) => (
          <Grid key={field.key} size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label={field.label}
              required={field.required}
              type={field.type}
              autoComplete={field.autoComplete}
              helperText={field.helperText}
              slotProps={{ htmlInput: field.input }}
              value={form[field.key]}
              onChange={(e) => set(field.key, e.target.value)}
            />
          </Grid>
        ))}
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            select
            fullWidth
            label="Modelo de interés"
            value={form.modelo}
            onChange={(e) => set('modelo', e.target.value)}
          >
            <MenuItem value="">Aún no lo sé</MenuItem>
            {models.map((name) => (
              <MenuItem key={name} value={name}>
                {name}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            multiline
            minRows={3}
            label="Detalles (opcional)"
            placeholder="Fecha de entrega, colores, tipo de oficina..."
            slotProps={{ htmlInput: { maxLength: 1500 } }}
            value={form.detalles}
            onChange={(e) => set('detalles', e.target.value)}
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <PrivacyNotice purpose="Usaremos tus datos para preparar y enviarte la cotización." />
        </Grid>
      </Grid>
      {done && (
        <Alert severity="success" sx={{ mt: 2 }}>
          Recibimos tu solicitud. Un asesor te contactará con la cotización.
        </Alert>
      )}
      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}
      <Button
        type="submit"
        variant="contained"
        color="secondary"
        size="large"
        disabled={sending}
        sx={{ mt: 2.5 }}
      >
        {sending ? 'Enviando...' : 'Solicitar cotización'}
      </Button>
    </Paper>
  );
}
