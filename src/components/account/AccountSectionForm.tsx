import type { FormEvent, ReactNode } from 'react';
import { Alert, Box, Button, Stack, Typography } from '@mui/material';

interface Props {
  title: string;
  description: string;
  message?: { type: 'success' | 'error'; text: string } | null;
  submitLabel: string;
  saving: boolean;
  canSubmit: boolean;
  hint?: string;
  onSubmit: () => void;
  children: ReactNode;
}

/** Título, campos y botón comunes a todas las secciones de la cuenta. */
export function AccountSectionForm({
  title,
  description,
  message,
  submitLabel,
  saving,
  canSubmit,
  hint,
  onSubmit,
  children,
}: Props) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (canSubmit && !saving) onSubmit();
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Typography variant="h5" component="h2" sx={{ mb: 0.5 }}>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        {description}
      </Typography>
      <Stack spacing={2.5}>{children}</Stack>
      {message && (
        <Alert severity={message.type} sx={{ mt: 3 }}>
          {message.text}
        </Alert>
      )}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        alignItems={{ xs: 'stretch', sm: 'center' }}
        sx={{ mt: 3 }}
      >
        <Button
          type="submit"
          variant="contained"
          color="secondary"
          disabled={!canSubmit || saving}
        >
          {saving ? 'Guardando...' : submitLabel}
        </Button>
        {hint && (
          <Typography variant="body2" color="text.secondary">
            {hint}
          </Typography>
        )}
      </Stack>
    </Box>
  );
}
