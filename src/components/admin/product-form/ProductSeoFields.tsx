import { Grid2 as Grid, TextField } from '@mui/material';
import type { ProductFieldsProps } from './ProductBasicFields';
import { ProductFormSection } from './ProductFormSection';

export function ProductSeoFields({ form, onChange }: ProductFieldsProps) {
  return (
    <ProductFormSection
      title="Cómo aparece en Google"
      hint="Si los dejas vacíos se usan el nombre y la descripción de la silla."
    >
      <Grid size={{ xs: 12 }}>
        <TextField
          fullWidth
          label="Título para buscadores"
          helperText={`${form.meta_title.length}/160 · recomendado: hasta 60`}
          slotProps={{ htmlInput: { maxLength: 160 } }}
          value={form.meta_title}
          onChange={(e) => onChange({ meta_title: e.target.value })}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          fullWidth
          multiline
          minRows={2}
          label="Descripción para buscadores"
          helperText={`${form.meta_description.length}/320 · recomendado: hasta 155`}
          slotProps={{ htmlInput: { maxLength: 320 } }}
          value={form.meta_description}
          onChange={(e) => onChange({ meta_description: e.target.value })}
        />
      </Grid>
    </ProductFormSection>
  );
}
