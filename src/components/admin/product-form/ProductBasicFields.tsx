import {
  FormControl,
  FormControlLabel,
  Grid2 as Grid,
  InputLabel,
  MenuItem,
  Select,
  Switch,
  TextField,
} from '@mui/material';
import type { Category } from '../../../types/models';
import type { ProductFormState } from '../../../utils/productForm';

export interface ProductFieldsProps {
  form: ProductFormState;
  onChange: (patch: Partial<ProductFormState>) => void;
}

const NUMBER_FIELDS = [
  { key: 'precio_base', label: 'Precio base ($)', step: '0.01', required: true },
  { key: 'precio_oferta', label: 'Precio oferta ($)', step: '0.01' },
  { key: 'peso_soportado_kg', label: 'Soporta (kg)', step: '1' },
  { key: 'garantia_meses', label: 'Garantía (meses)', step: '1' },
] as const;

export function ProductBasicFields({
  form,
  categories,
  onChange,
}: ProductFieldsProps & { categories: Category[] }) {
  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, sm: 8 }}>
        <TextField
          fullWidth
          required
          label="Nombre de la silla"
          slotProps={{ htmlInput: { maxLength: 160 } }}
          value={form.nombre}
          onChange={(e) => onChange({ nombre: e.target.value })}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 4 }}>
        <FormControl fullWidth>
          <InputLabel>Categoría</InputLabel>
          <Select
            label="Categoría"
            value={form.id_categoria}
            onChange={(e) => onChange({ id_categoria: Number(e.target.value) })}
          >
            {categories.map((c) => (
              <MenuItem key={c.id_categoria} value={c.id_categoria}>
                {c.nombre}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          fullWidth
          required
          multiline
          minRows={2}
          maxRows={6}
          label="Descripción"
          value={form.descripcion}
          onChange={(e) => onChange({ descripcion: e.target.value })}
        />
      </Grid>
      {NUMBER_FIELDS.map((field) => (
        <Grid key={field.key} size={{ xs: 6, sm: 3 }}>
          <TextField
            fullWidth
            type="number"
            required={'required' in field}
            label={field.label}
            slotProps={{ htmlInput: { min: 0, step: field.step } }}
            value={form[field.key]}
            onChange={(e) => onChange({ [field.key]: e.target.value })}
          />
        </Grid>
      ))}
      <Grid size={{ xs: 12, sm: 6 }}>
        <TextField
          fullWidth
          label="Material"
          slotProps={{ htmlInput: { maxLength: 100 } }}
          value={form.material}
          onChange={(e) => onChange({ material: e.target.value })}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <TextField
          fullWidth
          label="Etiqueta promo (ej: NUEVO, FAVORITO, -15%)"
          slotProps={{ htmlInput: { maxLength: 40 } }}
          value={form.etiqueta_promocion}
          onChange={(e) => onChange({ etiqueta_promocion: e.target.value })}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <FormControlLabel
          control={
            <Switch
              checked={form.es_destacado}
              onChange={(e) => onChange({ es_destacado: e.target.checked })}
              color="secondary"
            />
          }
          label="Destacar como FAVORITO en portada"
        />
      </Grid>
    </Grid>
  );
}
