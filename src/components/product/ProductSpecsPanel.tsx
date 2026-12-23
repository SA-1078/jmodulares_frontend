import { Box, Paper, Stack, Typography } from '@mui/material';
import type { Product } from '../../types/models';
import { DISPLAY_FONT } from '../../theme/theme';
import { getProductSpecs } from '../../utils/productSpecs';

export function ProductSpecsPanel({ product }: { product: Product }) {
  const rows = getProductSpecs(product);

  return (
    <Paper sx={{ p: 3.5, mt: 4, border: '1px solid var(--mui-palette-divider)' }} elevation={0}>
      <Typography variant="h5" sx={{ fontFamily: DISPLAY_FONT, fontWeight: 500, mb: 2.5 }}>
        Especificaciones técnicas y dimensiones
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
          gap: 2,
        }}
      >
        {rows.map((row) => (
          <Stack
            key={row.label}
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ py: 1, borderBottom: '1px dashed var(--mui-palette-divider)' }}
          >
            <Typography variant="body2" color="text.secondary">
              {row.label}
            </Typography>
            <Typography variant="body2" fontWeight={600}>
              {row.value}
            </Typography>
          </Stack>
        ))}
      </Box>

    </Paper>
  );
}
