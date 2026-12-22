import {
  Button,
  Grid2 as Grid,
  IconButton,
  Stack,
  TextField,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import type { VolumeTierDraft } from '../../../utils/productForm';
import { ProductFormSection } from './ProductFormSection';

interface Props {
  tiers: VolumeTierDraft[];
  onChange: (next: VolumeTierDraft[]) => void;
}

export function VolumePricesEditor({ tiers, onChange }: Props) {
  const update = (idx: number, patch: Partial<VolumeTierDraft>) =>
    onChange(tiers.map((t, i) => (i === idx ? { ...t, ...patch } : t)));

  return (
    <ProductFormSection
      title="Precios por volumen"
      hint="Se aplican solos en el carrito al llegar a la cantidad, y valen para todas las variantes."
    >
      {tiers.map((tier, idx) => (
        <Grid key={idx} size={{ xs: 12, sm: 6 }}>
          <Stack direction="row" spacing={1} alignItems="center">
            <TextField
              fullWidth
              required
              type="number"
              label="Desde (unidades)"
              slotProps={{ htmlInput: { min: 2, step: 1 } }}
              value={tier.min_cantidad}
              onChange={(e) => update(idx, { min_cantidad: e.target.value })}
            />
            <TextField
              fullWidth
              required
              type="number"
              label="Precio c/u ($)"
              slotProps={{ htmlInput: { min: 0.01, step: '0.01' } }}
              value={tier.precio_unitario}
              onChange={(e) => update(idx, { precio_unitario: e.target.value })}
            />
            <IconButton
              color="error"
              aria-label={`Quitar precio por volumen ${idx + 1}`}
              onClick={() => onChange(tiers.filter((_, i) => i !== idx))}
            >
              <DeleteOutlineIcon fontSize="small" />
            </IconButton>
          </Stack>
        </Grid>
      ))}
      <Grid size={{ xs: 12 }}>
        <Button
          size="small"
          startIcon={<AddIcon />}
          onClick={() =>
            onChange([...tiers, { min_cantidad: '', precio_unitario: '' }])
          }
        >
          Añadir precio por volumen
        </Button>
      </Grid>
    </ProductFormSection>
  );
}
