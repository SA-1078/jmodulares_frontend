import { Grid2 as Grid, MenuItem, TextField } from '@mui/material';
import {
  SPEC_FIELDS,
  type ProductFormState,
} from '../../../utils/productForm';
import type { ProductFieldsProps } from './ProductBasicFields';
import { ProductFormSection } from './ProductFormSection';

export function ProductSpecsFields({ form, onChange }: ProductFieldsProps) {
  return (
    <ProductFormSection
      title="Especificaciones"
      hint="Los campos vacíos no se muestran en la tienda."
    >
      <Grid size={{ xs: 12, sm: 4 }}>
        <TextField
          select
          fullWidth
          label="Soporte lumbar"
          value={form.soporte_lumbar}
          onChange={(e) =>
            onChange({
              soporte_lumbar: e.target
                .value as ProductFormState['soporte_lumbar'],
            })
          }
        >
          <MenuItem value="">Sin especificar</MenuItem>
          <MenuItem value="si">Sí, integrado</MenuItem>
          <MenuItem value="no">Estándar</MenuItem>
        </TextField>
      </Grid>
      {SPEC_FIELDS.map(({ key, label }) => (
        <Grid key={key} size={{ xs: 12, sm: 4 }}>
          <TextField
            fullWidth
            label={label}
            slotProps={{ htmlInput: { maxLength: 120 } }}
            value={form.especificaciones[key]}
            onChange={(e) =>
              onChange({
                especificaciones: {
                  ...form.especificaciones,
                  [key]: e.target.value,
                },
              })
            }
          />
        </Grid>
      ))}
    </ProductFormSection>
  );
}
