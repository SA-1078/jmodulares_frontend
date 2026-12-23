import { Box, Button, IconButton, Link, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { Link as RouterLink } from 'react-router-dom';
import type { Product } from '../../types/models';
import { buildGallery } from '../../utils/productGallery';
import { compareList } from '../../utils/productLists';

export function CompareProductHeader({ product }: { product: Product }) {
  const to = `/producto/${product.slug}`;

  return (
    <Box sx={{ position: 'relative' }}>
      <IconButton
        size="small"
        aria-label={`Quitar ${product.nombre}`}
        onClick={() => compareList.remove([product.id_producto])}
        sx={{
          position: 'absolute',
          top: 6,
          right: 6,
          bgcolor: 'rgba(255, 255, 255, 0.94)',
          color: '#2C1A14',
          '&:hover': { bgcolor: '#FFFFFF' },
        }}
      >
        <CloseIcon fontSize="small" />
      </IconButton>
      <Box
        component="img"
        src={buildGallery(product)[0].url}
        alt=""
        sx={{
          width: '100%',
          aspectRatio: '1',
          objectFit: 'cover',
          borderRadius: 3,
          display: 'block',
        }}
      />
      <Link
        component={RouterLink}
        to={to}
        color="inherit"
        underline="hover"
        sx={{ display: 'block', fontWeight: 700, lineHeight: 1.3, mt: 1.5 }}
      >
        {product.nombre}
      </Link>
      <Typography variant="h6" fontWeight={800} sx={{ my: 0.5 }}>
        ${Number(product.precio_oferta ?? product.precio_base).toFixed(2)}
      </Typography>
      <Button
        component={RouterLink}
        to={to}
        variant="contained"
        color="secondary"
        size="small"
      >
        Elegir
      </Button>
    </Box>
  );
}
