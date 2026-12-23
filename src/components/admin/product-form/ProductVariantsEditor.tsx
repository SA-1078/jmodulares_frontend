import {
  Button,
  Grid2 as Grid,
  IconButton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';

export interface VariantDraft {
  id_variante?: number;
  sku: string;
  color_nombre: string;
  color_hex: string;
  acabado?: string | null;
  stock_actual: number;
  /** Stock al abrir el formulario; solo en variantes que ya existen. */
  stock_anterior?: number;
  precio_variante?: number | null;
}

interface Props {
  variantes: VariantDraft[];
  onChange: (next: VariantDraft[]) => void;
}

export function ProductVariantsEditor({ variantes, onChange }: Props) {
  const updateField = (
    idx: number,
    patch: Partial<VariantDraft>,
  ) => {
    onChange(variantes.map((x, i) => (i === idx ? { ...x, ...patch } : x)));
  };

  return (
    <>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mt: 3, mb: 1.5 }}
      >
        <Typography variant="subtitle1" fontWeight={700}>
          Variantes (SKU / Color / Acabado / Precio / Stock)
        </Typography>
        <Button
          size="small"
          startIcon={<AddIcon />}
          onClick={() =>
            onChange([
              ...variantes,
              {
                sku: `JM-${Date.now().toString().slice(-4)}-${variantes.length + 1}`,
                color_nombre: 'Gris',
                color_hex: '#6B7280',
                acabado: '',
                stock_actual: 5,
                precio_variante: null,
              },
            ])
          }
        >
          Añadir variante
        </Button>
      </Stack>

      <Stack spacing={1.5}>
        {variantes.map((v, idx) => (
          <Grid container spacing={1} alignItems="center" key={idx}>
            <Grid size={{ xs: 6, sm: 2.5 }}>
              <TextField
                size="small"
                fullWidth
                label="SKU"
                slotProps={{ htmlInput: { maxLength: 80 } }}
                value={v.sku}
                onChange={(e) => updateField(idx, { sku: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 6, sm: 2.2 }}>
              <TextField
                size="small"
                fullWidth
                label="Color"
                slotProps={{ htmlInput: { maxLength: 60 } }}
                value={v.color_nombre}
                onChange={(e) => updateField(idx, { color_nombre: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 3, sm: 1.2 }}>
              <TextField
                size="small"
                fullWidth
                type="color"
                label="Hex"
                value={v.color_hex}
                onChange={(e) => updateField(idx, { color_hex: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 9, sm: 2.3 }}>
              <TextField
                size="small"
                fullWidth
                label="Acabado"
                slotProps={{ htmlInput: { maxLength: 100 } }}
                value={v.acabado || ''}
                onChange={(e) => updateField(idx, { acabado: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 5, sm: 1.6 }}>
              <TextField
                size="small"
                fullWidth
                type="number"
                label="$ Var."
                value={v.precio_variante ?? ''}
                onChange={(e) =>
                  updateField(idx, {
                    precio_variante: e.target.value ? Number(e.target.value) : null,
                  })
                }
              />
            </Grid>
            <Grid size={{ xs: 5, sm: 1.4 }}>
              <TextField
                size="small"
                fullWidth
                type="number"
                label="Stock"
                value={v.stock_actual}
                onChange={(e) =>
                  updateField(idx, { stock_actual: Number(e.target.value) })
                }
              />
            </Grid>
            <Grid size={{ xs: 2, sm: 0.8 }}>
              <IconButton
                color="error"
                disabled={variantes.length <= 1}
                onClick={() => onChange(variantes.filter((_, i) => i !== idx))}
              >
                <DeleteOutlineIcon fontSize="small" />
              </IconButton>
            </Grid>
          </Grid>
        ))}
      </Stack>
    </>
  );
}
