import { useEffect, useState, type KeyboardEvent } from 'react';
import { Box, Dialog, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import type { GalleryImage } from '../../utils/productGallery';
import { GalleryArrows } from './GalleryArrows';

interface Props {
  open: boolean;
  images: GalleryImage[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

/** Foto a pantalla completa; un toque la amplía al doble y se desplaza. */
export function ProductZoomDialog({
  open,
  images,
  index,
  onIndexChange,
  onClose,
}: Props) {
  const [zoomed, setZoomed] = useState(false);
  const current = images[index] ?? images[0];

  useEffect(() => {
    setZoomed(false);
  }, [index, open]);

  const handleKey = (e: KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (step) onIndexChange((index + step + images.length) % images.length);
  };

  return (
    <Dialog
      fullScreen
      open={open}
      onClose={onClose}
      onKeyDown={handleKey}
      slotProps={{
        paper: {
          'aria-label': `Foto ampliada: ${current.alt}`,
          sx: { bgcolor: '#1B0F0B', borderRadius: 0 },
        },
      }}
    >
      <Box sx={{ flex: 1, minHeight: 0, overflow: 'auto', display: 'flex' }}>
        <Box
          component="img"
          src={current.url}
          alt={current.alt}
          onClick={() => setZoomed((z) => !z)}
          sx={{
            m: 'auto',
            width: zoomed ? '200%' : '100%',
            height: zoomed ? 'auto' : '100%',
            maxWidth: 'none',
            flexShrink: 0,
            objectFit: 'contain',
            cursor: zoomed ? 'zoom-out' : 'zoom-in',
          }}
        />
      </Box>
      <GalleryArrows
        count={images.length}
        index={index}
        onIndexChange={onIndexChange}
      />
      <IconButton
        onClick={onClose}
        aria-label="Cerrar foto ampliada"
        sx={{
          position: 'absolute',
          top: 16,
          right: 16,
          bgcolor: '#FFFFFF',
          color: '#2C1A14',
          '&:hover': { bgcolor: '#F8EAE2' },
        }}
      >
        <CloseIcon />
      </IconButton>
    </Dialog>
  );
}
