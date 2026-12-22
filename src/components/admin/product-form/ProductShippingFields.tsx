import {
  FormControlLabel,
  Grid2 as Grid,
  Switch,
  TextField,
} from '@mui/material';
import { DIMENSION_FIELDS } from '../../../utils/productForm';
import { DEFAULT_WEIGHT_KG } from '../../../utils/shipping';
import type { ProductFieldsProps } from './ProductBasicFields';
import { ProductFormSection } from './ProductFormSection';

export function ProductShippingFields({ form, onChange }: ProductFieldsProps) {
  return (
    <ProductFormSection
      title="Envío y medidas"
      hint={`El peso define el costo del envío. Si lo dejas vacío se calcula con ${DEFAULT_WEIGHT_KG} kg.`}
    >
      <Grid size={{ xs: 6, sm: 4 }}>
        <TextField
          fullWidth
          type="number"
          label="Peso de envío (kg)"
          slotProps={{ htmlInput: { min: 0.1, max: 9999, step: 'any' } }}
          value={form.peso_envio_kg}
          onChange={(e) => onChange({ peso_envio_kg: e.target.value })}
        />
      </Grid>
      {DIMENSION_FIELDS.map(({ key, label }) => (
        <Grid key={key} size={{ xs: 6, sm: 4 }}>
          <TextField
            fullWidth
            type="number"
            label={label}
            slotProps={{ htmlInput: { min: 1, step: 'any' } }}
            value={form.dimensiones[key]}
            onChange={(e) =>
              onChange({
                dimensiones: { ...form.dimensiones, [key]: e.target.value },
              })
            }
          />
        </Grid>
      ))}
      <Grid size={{ xs: 12 }}>
        <FormControlLabel
          control={
            <Switch
              checked={form.requiere_armado}
              onChange={(e) => onChange({ requiere_armado: e.target.checked })}
              color="secondary"
            />
          }
          label="El cliente debe armarla"
        />
      </Grid>
    </ProductFormSection>
  );
}
