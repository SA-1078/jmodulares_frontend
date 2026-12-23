import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Paper,
  Rating,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { addProductComment } from '../../api/catalog.api';
import type { CommentItem } from '../../types/models';
import { DISPLAY_FONT } from '../../theme/theme';
import { PrivacyNotice } from '../legal/PrivacyNotice';

interface ProductReviewsSectionProps {
  productId: number;
  comments: CommentItem[];
  summary: { promedio: number; total: number };
  onReviewAdded: () => void;
}

export function ProductReviewsSection({
  productId,
  comments,
  summary,
  onReviewAdded,
}: ProductReviewsSectionProps) {
  const [autor, setAutor] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    setSubmitting(true);
    setFeedback(null);
    try {
      const review = await addProductComment({
        id_producto: productId,
        autor_nombre: autor.trim() || 'Cliente verificado',
        calificacion: rating,
        comentario: text.trim(),
      });
      setAutor('');
      setText('');
      setFeedback(
        review.moderado === false
          ? '¡Gracias! Recibimos tu reseña. Se publicará cuando la revisemos.'
          : '¡Gracias! Tu reseña ha sido publicada.',
      );
      onReviewAdded();
    } catch {
      setFeedback('No se pudo publicar la reseña en este momento.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Paper sx={{ p: 3.5, mt: 4, border: '1px solid var(--mui-palette-divider)' }} elevation={0}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={1}
        sx={{ mb: 3 }}
      >
        <Typography variant="h5" sx={{ fontFamily: DISPLAY_FONT, fontWeight: 500 }}>
          Opiniones de clientes
        </Typography>
        <Stack direction="row" spacing={1} alignItems="center">
          <Rating value={summary.promedio} precision={0.1} readOnly />
          <Typography variant="body2" fontWeight={700}>
            {summary.promedio > 0 ? `${summary.promedio} / 5` : 'Sin reseñas aún'} ({summary.total})
          </Typography>
        </Stack>
      </Stack>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1.2fr 1fr' },
          gap: 4,
        }}
      >
        <Stack spacing={2}>
          {comments.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              Sé el primero en compartir tu experiencia con esta silla.
            </Typography>
          ) : (
            comments.map((c) => (
              <Box
                key={c.id_resena}
                sx={{ p: 2, bgcolor: 'surface.soft', borderRadius: 3 }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="subtitle2" fontWeight={700}>
                    {c.authorName}
                  </Typography>
                  <Rating value={c.calificacion} size="small" readOnly />
                </Stack>
                <Typography variant="body2" sx={{ mt: 0.75 }}>
                  {c.comentario}
                </Typography>
              </Box>
            ))
          )}
        </Stack>

        <Box component="form" onSubmit={handleSubmit}>
          <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1.5 }}>
            Escribe una reseña
          </Typography>
          {feedback && (
            <Alert severity="info" sx={{ mb: 2 }}>
              {feedback}
            </Alert>
          )}
          <Stack spacing={1.8}>
            <TextField
              size="small"
              label="Tu nombre"
              slotProps={{ htmlInput: { maxLength: 100 } }}
              value={autor}
              onChange={(e) => setAutor(e.target.value)}
            />
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="body2">Calificación:</Typography>
              <Rating
                value={rating}
                onChange={(_e, val) => setRating(val || 5)}
              />
            </Stack>
            <TextField
              multiline
              rows={3}
              label="Cuéntanos qué te pareció la silla"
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
      </Box>
    </Paper>
  );
}
