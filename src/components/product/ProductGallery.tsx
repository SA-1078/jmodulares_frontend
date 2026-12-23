import { useState } from 'react';
import { Box, ButtonBase, IconButton, Stack } from '@mui/material';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import type { GalleryImage } from '../../utils/productGallery';
import { GalleryArrows } from './GalleryArrows';
import { ProductZoomDialog } from './ProductZoomDialog';

interface Props {
  images: GalleryImage[];
  index: number;
  onIndexChange: (index: number) => void;
}

export function ProductGallery({ images, index, onIndexChange }: Props) {
  const [zoomOpen, setZoomOpen] = useState(false);
  const current = images[index] ?? images[0];

  return (
    <Box>
      <Box
        sx={{
          position: 'relative',
          bgcolor: 'surface.photo',
          p: { xs: 1.5, sm: 3 },
          borderRadius: 6,
          border: '1px solid var(--mui-palette-divider)',
        }}
      >
        <ButtonBase
          onClick={() => setZoomOpen(true)}
          aria-label="Ampliar foto"
          sx={{ display: 'block', width: '100%', borderRadius: 4, cursor: 'zoom-in' }}
        >
          <Box
            component="img"
            src={current.url}
            alt={current.alt}
            sx={{
              display: 'block',
              width: '100%',
              aspectRatio: '1 / 1',
              objectFit: 'cover',
              borderRadius: 4,
            }}
          />
        </ButtonBase>
        <IconButton
          onClick={() => setZoomOpen(true)}
          aria-hidden
          tabIndex={-1}
          sx={{
            position: 'absolute',
            top: { xs: 22, sm: 34 },
            right: { xs: 22, sm: 34 },
            bgcolor: 'rgba(255, 255, 255, 0.9)',
            color: '#2C1A14',
            '&:hover': { bgcolor: '#FFF' },
          }}
        >
          <ZoomInIcon />
        </IconButton>
        <GalleryArrows
          count={images.length}
          index={index}
          onIndexChange={onIndexChange}
        />
      </Box>

      {images.length > 1 && (
        <Stack direction="row" spacing={1} sx={{ mt: 1.5, pb: 0.5, overflowX: 'auto' }}>
          {images.map((img, i) => (
            <ButtonBase
              key={img.url}
              onClick={() => onIndexChange(i)}
              aria-label={`Ver foto ${i + 1} de ${images.length}`}
              aria-current={i === index}
              sx={{
                flexShrink: 0,
                borderRadius: 2.5,
                overflow: 'hidden',
                border: '2px solid',
                borderColor: i === index ? 'secondary.main' : 'transparent',
              }}
            >
              <Box
                component="img"
                src={img.url}
                alt=""
                loading="lazy"
                sx={{ width: 68, height: 68, objectFit: 'cover' }}
              />
            </ButtonBase>
          ))}
        </Stack>
      )}

      <ProductZoomDialog
        open={zoomOpen}
        images={images}
        index={index}
        onIndexChange={onIndexChange}
        onClose={() => setZoomOpen(false)}
      />
    </Box>
  );
}
