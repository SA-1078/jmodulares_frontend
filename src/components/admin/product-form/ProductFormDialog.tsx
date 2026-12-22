import { FormEvent, useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from '@mui/material';
import type { Category, Product } from '../../../types/models';
import { useAdminAction } from '../../../hooks/useAdminAction';
import {
  toProductForm,
  toProductPayload,
  validateProductForm,
  type ProductFormState,
} from '../../../utils/productForm';
import { ProductBasicFields } from './ProductBasicFields';
import { ProductImagesEditor } from './ProductImagesEditor';
import { ProductSeoFields } from './ProductSeoFields';
import { ProductShippingFields } from './ProductShippingFields';
import { ProductSpecsFields } from './ProductSpecsFields';
import { ProductVariantsEditor } from './ProductVariantsEditor';
import { VolumePricesEditor } from './VolumePricesEditor';

interface Props {
  open: boolean;
  product: Product | null;
  categories: Category[];
  onClose: () => void;
  onSave: (payload: Record<string, unknown>, id?: number) => Promise<void>;
}

export function ProductFormDialog({
  open,
  product,
  categories,
  onClose,
  onSave,
}: Props) {
  const defaultCategoryId = categories[0]?.id_categoria || 1;
  const [form, setForm] = useState<ProductFormState>(() =>
    toProductForm(product, defaultCategoryId),
  );
  const [invalid, setInvalid] = useState('');
  const { error, busy: saving, run, clearError } = useAdminAction();

  useEffect(() => {
    clearError();
    setInvalid('');
    setForm(toProductForm(product, defaultCategoryId));
  }, [product, defaultCategoryId, open, clearError]);

  const patchForm = (patch: Partial<ProductFormState>) =>
    setForm((prev) => ({ ...prev, ...patch }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    clearError();
    const problem = validateProductForm(form);
    setInvalid(problem);
    if (problem) return;
    const saved = await run(
      () => onSave(toProductPayload(form), product?.id_producto),
      'No se pudo guardar la silla.',
    );
    if (saved) onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      {/* El formulario es la columna del diálogo: así el contenido se desplaza
          y el botón de guardar queda siempre a la vista. */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}
      >
        <DialogTitle>{product ? 'Editar silla' : 'Nueva silla'}</DialogTitle>
        <DialogContent dividers>
          <ProductBasicFields
            form={form}
            categories={categories}
            onChange={patchForm}
          />
          <ProductImagesEditor
            images={form.imagenes}
            onChange={(imagenes) => patchForm({ imagenes })}
          />
          <ProductVariantsEditor
            variantes={form.variantes}
            onChange={(variantes) => patchForm({ variantes })}
          />
          <VolumePricesEditor
            tiers={form.precios_volumen}
            onChange={(precios_volumen) => patchForm({ precios_volumen })}
          />
          <ProductShippingFields form={form} onChange={patchForm} />
          <ProductSpecsFields form={form} onChange={patchForm} />
          <ProductSeoFields form={form} onChange={patchForm} />
        </DialogContent>
        {(invalid || error) && (
          <Alert severity="error">{invalid || error}</Alert>
        )}
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={onClose}>Cancelar</Button>
          <Button
            type="submit"
            variant="contained"
            color="secondary"
            disabled={saving}
          >
            {saving ? 'Guardando...' : 'Guardar silla'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
