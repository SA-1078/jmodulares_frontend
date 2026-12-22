import { Box, Chip, Stack, Typography } from '@mui/material';
import type { Product } from '../../types/models';

interface Props {
  tiers: Product['precios_volumen'];
  qty: number;
  stock: number;
  onPickQty: (qty: number) => void;
}

export function VolumePriceOptions({ tiers, qty, stock, onPickQty }: Props) {
  if (!tiers?.length) return null;
  const sorted = [...tiers].sort((a, b) => a.min_cantidad - b.min_cantidad);
  const applied = sorted.filter((t) => qty >= t.min_cantidad).pop();

  return (
    <Box>
      <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1 }}>
        Llevando más, pagas menos
      </Typography>
      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
        {sorted.map((tier) => (
          <Chip
            key={tier.min_cantidad}
            clickable
            disabled={tier.min_cantidad > stock}
            onClick={() => onPickQty(tier.min_cantidad)}
            color="secondary"
            variant={applied === tier ? 'filled' : 'outlined'}
            label={`Desde ${tier.min_cantidad}: $${Number(tier.precio_unitario).toFixed(2)} c/u`}
          />
        ))}
      </Stack>
    </Box>
  );
}
