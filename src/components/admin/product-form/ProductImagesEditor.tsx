import { ChangeEvent, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  IconButton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import AddPhotoAlternateOutlinedIcon from '@mui/icons-material/AddPhotoAlternateOutlined';
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { uploadProductImage } from '../../../api/catalog.api';
import { resolveAssetUrl } from '../../../api/http';
import {
  IMAGE_ACCEPT,
  IMAGE_UPLOAD_ERROR,
  useAdminAction,
} from '../../../hooks/useAdminAction';

export interface ImageDraft {
  id_imagen?: number;
  url: string;
  alt_text?: string;
  orden: number;
  es_principal: boolean;
}

interface Props {
  images: ImageDraft[];
  onChange: (next: ImageDraft[]) => void;
}

export function ProductImagesEditor({ images, onChange }: Props) {
  const [newUrl, setNewUrl] = useState('');
  const { error, busy: uploading, run } = useAdminAction();

  const appendImage = (url: string) => {
    const trimmed = url.trim();
    if (!trimmed) return;
    const isFirst = images.length === 0;
    onChange([
      ...images,
      {
        url: trimmed,
        alt_text: '',
        orden: images.length,
        es_principal: isFirst,
      },
    ]);
    setNewUrl('');
  };

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const input = e.target;
    await run(
      async () => appendImage(await uploadProductImage(file)),
      IMAGE_UPLOAD_ERROR,
    );
    input.value = '';
  };

  const setPrimary = (idx: number) => {
    onChange(images.map((img, i) => ({ ...img, es_principal: i === idx })));
  };

  const removeAt = (idx: number) => {
    const next = images.filter((_, i) => i !== idx);
    if (next.length > 0 && !next.some((img) => img.es_principal)) {
      next[0] = { ...next[0], es_principal: true };
    }
    onChange(next.map((img, i) => ({ ...img, orden: i })));
  };

  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1.25 }}>
        Galería de Imágenes del Producto
      </Typography>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ mb: 2 }}>
        <TextField
          size="small"
          fullWidth
          label="Agregar imagen por URL"
          value={newUrl}
          onChange={(e) => setNewUrl(e.target.value)}
        />
        <Button
          variant="outlined"
          startIcon={<AddPhotoAlternateOutlinedIcon />}
          onClick={() => appendImage(newUrl)}
          sx={{ whiteSpace: 'nowrap' }}
        >
          Añadir URL
        </Button>
        <Button
          component="label"
          variant="contained"
          color="primary"
          startIcon={<CloudUploadOutlinedIcon />}
          disabled={uploading}
          sx={{ whiteSpace: 'nowrap' }}
        >
          {uploading ? 'Subiendo...' : 'Subir foto'}
          <input type="file" hidden accept={IMAGE_ACCEPT} onChange={handleUpload} />
        </Button>
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Stack spacing={1.2}>
        {images.map((img, idx) => (
          <Stack
            key={`${img.url}-${idx}`}
            direction="row"
            spacing={1.5}
            alignItems="center"
            sx={{ p: 1, bgcolor: 'surface.soft', borderRadius: 2 }}
          >
            <Box
              component="img"
              src={resolveAssetUrl(img.url)}
              alt={img.alt_text || 'Imagen producto'}
              sx={{ width: 52, height: 52, borderRadius: 1.5, objectFit: 'cover' }}
            />
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <TextField
                size="small"
                fullWidth
                placeholder="Texto alternativo (SEO)"
                slotProps={{ htmlInput: { maxLength: 180 } }}
                value={img.alt_text || ''}
                onChange={(e) =>
                  onChange(
                    images.map((x, i) =>
                      i === idx ? { ...x, alt_text: e.target.value } : x,
                    ),
                  )
                }
              />
            </Box>
            {img.es_principal ? (
              <Chip size="small" icon={<StarIcon />} label="Principal" color="secondary" />
            ) : (
              <IconButton
                size="small"
                title="Marcar como principal"
                onClick={() => setPrimary(idx)}
              >
                <StarBorderIcon fontSize="small" />
              </IconButton>
            )}
            <IconButton size="small" color="error" onClick={() => removeAt(idx)}>
              <DeleteOutlineIcon fontSize="small" />
            </IconButton>
          </Stack>
        ))}
        {images.length === 0 && (
          <Typography variant="caption" color="text.secondary">
            Aún no hay imágenes en la galería. Sube una foto o pega una URL arriba.
          </Typography>
        )}
      </Stack>
    </Box>
  );
}
