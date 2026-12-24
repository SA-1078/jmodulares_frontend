import { Box, Paper, Rating, Stack, Typography } from '@mui/material';
import type { CommentItem } from '../../types/models';
import { DISPLAY_FONT } from '../../theme/theme';
import { ReviewForm } from './ReviewForm';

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

        <ReviewForm productId={productId} onReviewAdded={onReviewAdded} />
      </Box>
    </Paper>
  );
}
