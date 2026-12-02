import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid2 as Grid,
  TextField,
} from '@mui/material';
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined';
import type { Category } from '../../types/models';
import { uploadProductImage } from '../../api/catalog.api';

interface Props {
  open: boolean;
  category: Category | null;
  onClose: () => void;
  onSave: (payload: Partial<Category>, id?: number) => Promise<void>;
}

export function CategoryFormDialog({ open, category, onClose, onSave }: Props) {
  const [nombre, setNombre] = useState('');
  const [slug, setSlug] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [imagenUrl, setImagenUrl] = useState('');
  const [colorFondo, setColorFondo] = useState('#E86F42');
  const [colorTexto, setColorTexto] = useState('#2C1A14');
  const [orden, setOrden] = useState('0');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (category) {
      setNombre(category.nombre);
      setSlug(category.slug);
      setDescripcion(category.descripcion || '');
      setImagenUrl(category.imagen_url || '');
      setColorFondo(category.color_fondo || '#E86F42');
      setColorTexto(category.color_texto || '#2C1A14');
      setOrden(String(category.orden ?? 0));
    } else {
      setNombre('');
      setSlug('');
      setDescripcion('');
      setImagenUrl('');
      setColorFondo('#E86F42');
      setColorTexto('#2C1A14');
      setOrden('0');
    }
  }, [category, open]);

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadProductImage(file);
      setImagenUrl(url);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await onSave(
      {
        nombre,
        slug: slug.trim() || undefined,
        descripcion: descripcion.trim() || undefined,
        imagen_url: imagenUrl.trim() || undefined,
        color_fondo: colorFondo,
        color_texto: colorTexto,
        orden: Number(orden) || 0,
      },
      category?.id_categoria,
    );
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle>
          {category ? 'Editar Categoría' : 'Nueva Categoría'}
        </DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 8 }}>
              <TextField
                fullWidth
                required
                label="Nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                fullWidth
                type="number"
                label="Orden"
                value={orden}
                onChange={(e) => setOrden(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Slug (opcional, se genera automático)"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                multiline
                rows={2}
                label="Descripción corta para el carrusel"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 8 }}>
              <TextField
                fullWidth
                label="URL de imagen"
                value={imagenUrl}
                onChange={(e) => setImagenUrl(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <Button
                component="label"
                variant="outlined"
                fullWidth
                startIcon={<CloudUploadOutlinedIcon />}
                disabled={uploading}
                sx={{ height: 56 }}
              >
                {uploading ? 'Subiendo...' : 'Subir'}
                <input type="file" hidden accept="image/*" onChange={handleUpload} />
              </Button>
            </Grid>
            <Grid size={{ xs: 6 }}>
              <TextField
                fullWidth
                type="color"
                label="Color de fondo tarjeta"
                value={colorFondo}
                onChange={(e) => setColorFondo(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 6 }}>
              <TextField
                fullWidth
                type="color"
                label="Color de texto"
                value={colorTexto}
                onChange={(e) => setColorTexto(e.target.value)}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={onClose}>Cancelar</Button>
          <Button type="submit" variant="contained" color="secondary">
            Guardar categoría
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
