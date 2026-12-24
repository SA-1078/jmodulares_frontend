import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Rating,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { addProductComment } from '../../api/catalog.api';
import { getApiErrorMessage } from '../../api/http';
import { useAuth } from '../../context/AuthContext';
import { PrivacyNotice } from '../legal/PrivacyNotice';

interface Props {
  productId: number;
  onReviewAdded: () => void;
}

export function ReviewForm({ productId, onReviewAdded }: Props) {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const [rating, setRating] = useState<number>(5);
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    severity: 'success' | 'error';
    text: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    setSubmitting(true);
    setFeedback(null);
    try {
      const review = await addProductComment({
        id_producto: productId,
        calificacion: rating,
        comentario: text.trim(),
      });
      setText('');
      setFeedback({
        severity: 'success',
        text:
          review.moderado === false
            ? '¡Gracias! Recibimos tu reseña. Se publicará cuando la revisemos.'
            : '¡Gracias! Tu reseña ha sido publicada.',
      });
      onReviewAdded();
    } catch (err: unknown) {
      setFeedback({
        severity: 'error',
        text: getApiErrorMessage(
          err,
          'No se pudo publicar la reseña en este momento.',
        ),
      });
    } finally {
      setSubmitting(false);
    }
  }

  if (!user) {
    return (
      <Box>
        <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1 }}>
          Escribe una reseña
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Inicia sesión para contar qué te pareció esta silla.
        </Typography>
        <Button
          variant="outlined"
          component={RouterLink}
          to={`/login?redirect=${pathname}`}
        >
          Iniciar sesión
        </Button>
      </Box>
    );
  }

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1.5 }}>
        Escribe una reseña
      </Typography>
      {feedback && (
        <Alert severity={feedback.severity} sx={{ mb: 2 }}>
          {feedback.text}
        </Alert>
      )}
      <Stack spacing={1.8}>
        <Stack direction="row" spacing={1} alignItems="center">
          <Typography variant="body2">Calificación:</Typography>
          <Rating value={rating} onChange={(_e, val) => setRating(val || 5)} />
        </Stack>
        <TextField
          multiline
          rows={3}
          label="Cuéntanos qué te pareció la silla"
          slotProps={{ htmlInput: { maxLength: 2000 } }}
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
        />
        <PrivacyNotice purpose="Tu nombre y tu comentario se publicarán en esta página." />
        <Button type="submit" variant="contained" disabled={submitting}>
          Publicar reseña
        </Button>
      </Stack>
    </Box>
  );
}
