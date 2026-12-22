import { Box, Grid2 as Grid, Typography } from '@mui/material';
import { useListedProducts } from '../../hooks/useListedProducts';
import { recentlyViewed } from '../../utils/productLists';
import { ProductCard } from '../catalog/ProductCard';

const SHOWN = 4;

/** Últimas sillas abiertas en este navegador, sin contar la actual. */
export function RecentlyViewed({ excludeId }: { excludeId?: number }) {
  const products = useListedProducts(recentlyViewed)
    .products.filter((p) => p.id_producto !== excludeId)
    .slice(0, SHOWN);
  if (products.length === 0) return null;

  return (
    <Box component="section" sx={{ mt: 6 }}>
      <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
        Vistas recientemente
      </Typography>
      <Grid container spacing={{ xs: 2, md: 3 }}>
        {products.map((item) => (
          <Grid key={item.id_producto} size={{ xs: 12, sm: 6, md: 3 }}>
            <ProductCard product={item} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
