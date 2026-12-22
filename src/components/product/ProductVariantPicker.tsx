import { Box, Chip, Stack, Typography } from '@mui/material';
import type { ProductVariant } from '../../types/models';

interface Props {
  variants: ProductVariant[];
  selected: ProductVariant | null;
  onSelect: (variant: ProductVariant) => void;
}

export function ProductVariantPicker({ variants, selected, onSelect }: Props) {
  if (variants.length === 0) return null;
  return (
    <Box>
      <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1 }}>
        Color: {selected?.color_nombre}
        <Typography component="span" variant="caption" color="text.secondary">
          {' '}
          · SKU {selected?.sku}
        </Typography>
      </Typography>
      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
        {variants.map((v) => {
          const isSelected = selected?.id_variante === v.id_variante;
          return (
            <Chip
              key={v.id_variante}
              clickable
              onClick={() => onSelect(v)}
              aria-pressed={isSelected}
              icon={
                <Box
                  sx={{
                    width: 14,
                    height: 14,
                    borderRadius: '50%',
                    bgcolor: v.color_hex,
                    ml: 1,
                    border: '1px solid #ccc',
                  }}
                />
              }
              label={
                v.stock_actual > 0 ? v.color_nombre : `${v.color_nombre} (agotado)`
              }
              variant={isSelected ? 'filled' : 'outlined'}
              color={isSelected ? 'primary' : 'default'}
            />
          );
        })}
      </Stack>
    </Box>
  );
}
