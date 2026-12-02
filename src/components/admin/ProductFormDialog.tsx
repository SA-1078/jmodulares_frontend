import { FormEvent, useEffect, useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  Grid2 as Grid,
  InputLabel,
  MenuItem,
  Select,
  Switch,
  TextField,
} from '@mui/material';
import type { Category, Product } from '../../types/models';
import { ProductImagesEditor, ImageDraft } from './ProductImagesEditor';
import { ProductVariantsEditor, VariantDraft } from './ProductVariantsEditor';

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
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [precioBase, setPrecioBase] = useState(150);
  const [precioOferta, setPrecioOferta] = useState('');
  const [material, setMaterial] = useState('Malla transpirable');
  const [pesoSoportado, setPesoSoportado] = useState('130');
  const [garantiaMeses, setGarantiaMeses] = useState('12');
  const [etiqueta, setEtiqueta] = useState('');
  const [idCategoria, setIdCategoria] = useState<number>(
    categories[0]?.id_categoria || 1,
  );
  const [esDestacado, setEsDestacado] = useState(false);
  const [images, setImages] = useState<ImageDraft[]>([]);
  const [variantes, setVariantes] = useState<VariantDraft[]>([]);

  useEffect(() => {
    if (product) {
      setNombre(product.nombre);
      setDescripcion(product.descripcion);
      setPrecioBase(Number(product.precio_base));
      setPrecioOferta(product.precio_oferta ? String(product.precio_oferta) : '');
      setMaterial(product.material);
      setPesoSoportado(product.peso_soportado_kg ? String(product.peso_soportado_kg) : '');
      setGarantiaMeses(String(product.garantia_meses ?? 12));
      setEtiqueta(product.etiqueta_promocion || '');
      setIdCategoria(product.id_categoria);
      setEsDestacado(product.es_destacado);

      const loadedImages: ImageDraft[] =
        product.imagenes && product.imagenes.length > 0
          ? product.imagenes.map((img, idx) => ({
              id_imagen: img.id_imagen,
              url: img.url,
              alt_text: img.alt_text || '',
              orden: img.orden ?? idx,
              es_principal: img.es_principal,
            }))
          : product.imagen_principal
            ? [
                {
                  url: product.imagen_principal,
                  alt_text: product.nombre,
                  orden: 0,
                  es_principal: true,
                },
              ]
            : [];
      setImages(loadedImages);

      setVariantes(
        product.variantes?.length
          ? product.variantes.map((v) => ({
              id_variante: v.id_variante,
              sku: v.sku,
              color_nombre: v.color_nombre,
              color_hex: v.color_hex,
              acabado: v.acabado || '',
              stock_actual: v.stock_actual,
              precio_variante: v.precio_variante,
            }))
          : [{ sku: 'JM-STD', color_nombre: 'Negro', color_hex: '#1F2937', stock_actual: 10 }],
      );
    } else {
      setNombre('');
      setDescripcion('');
      setPrecioBase(150);
      setPrecioOferta('');
      setMaterial('Malla transpirable');
      setPesoSoportado('130');
      setGarantiaMeses('12');
      setEtiqueta('');
      setIdCategoria(categories[0]?.id_categoria || 1);
      setEsDestacado(false);
      setImages([]);
      setVariantes([
        {
          sku: `JM-${Date.now().toString().slice(-4)}-NEG`,
          color_nombre: 'Negro',
          color_hex: '#1F2937',
          acabado: '',
          stock_actual: 10,
        },
      ]);
    }
  }, [product, categories, open]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const primaryImg =
      images.find((i) => i.es_principal)?.url || images[0]?.url || undefined;

    await onSave(
      {
        nombre,
        descripcion,
        precio_base: Number(precioBase),
        precio_oferta: precioOferta ? Number(precioOferta) : null,
        material,
        peso_soportado_kg: pesoSoportado ? Number(pesoSoportado) : null,
        garantia_meses: Number(garantiaMeses) || 12,
        etiqueta_promocion: etiqueta.trim() || null,
        id_categoria: Number(idCategoria),
        imagen_principal: primaryImg,
        es_destacado: esDestacado,
        imagenes: images.map((img, idx) => ({
          url: img.url,
          alt_text: img.alt_text || nombre,
          orden: idx,
          es_principal: img.es_principal,
        })),
        variantes: variantes.map((v) => ({
          ...v,
          acabado: v.acabado || null,
          stock_actual: Number(v.stock_actual),
          precio_variante: v.precio_variante ? Number(v.precio_variante) : null,
        })),
      },
      product?.id_producto,
    );
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle>
          {product ? 'Editar Silla, Imágenes y Variantes' : 'Nueva Silla'}
        </DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 8 }}>
              <TextField
                fullWidth
                required
                label="Nombre de la silla"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <FormControl fullWidth>
                <InputLabel>Categoría</InputLabel>
                <Select
                  label="Categoría"
                  value={idCategoria}
                  onChange={(e) => setIdCategoria(Number(e.target.value))}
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
                rows={2}
                label="Descripción"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 6, sm: 3 }}>
              <TextField
                fullWidth
                required
                type="number"
                label="Precio base ($)"
                value={precioBase}
                onChange={(e) => setPrecioBase(Number(e.target.value))}
              />
            </Grid>
            <Grid size={{ xs: 6, sm: 3 }}>
              <TextField
                fullWidth
                type="number"
                label="Precio oferta ($)"
                value={precioOferta}
                onChange={(e) => setPrecioOferta(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 6, sm: 3 }}>
              <TextField
                fullWidth
                type="number"
                label="Soporta (kg)"
                value={pesoSoportado}
                onChange={(e) => setPesoSoportado(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 6, sm: 3 }}>
              <TextField
                fullWidth
                type="number"
                label="Garantía (meses)"
                value={garantiaMeses}
                onChange={(e) => setGarantiaMeses(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Material"
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Etiqueta promo (ej: NUEVO, FAVORITO, -15%)"
                value={etiqueta}
                onChange={(e) => setEtiqueta(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={esDestacado}
                    onChange={(e) => setEsDestacado(e.target.checked)}
                    color="secondary"
                  />
                }
                label="Destacar como FAVORITO en portada"
              />
            </Grid>
          </Grid>

          <ProductImagesEditor images={images} onChange={setImages} />
          <ProductVariantsEditor variantes={variantes} onChange={setVariantes} />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={onClose}>Cancelar</Button>
          <Button type="submit" variant="contained" color="secondary">
            Guardar silla
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
