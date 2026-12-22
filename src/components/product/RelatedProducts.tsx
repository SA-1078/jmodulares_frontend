import { Box, Grid2 as Grid, Typography } from '@mui/material';
import type { Product } from '../../types/models';
import { useRelatedProducts } from '../../hooks/useRelatedProducts';
import { ProductCard } from '../catalog/ProductCard';

export function RelatedProducts({ product }: { product: Product }) {
  const related = useRelatedProducts(product);
  if (related.length === 0) return null;

  return (
    <Box component="section" sx={{ mt: 6 }}>
      <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
        También te puede interesar
      </Typography>
      <Grid container spacing={{ xs: 2, md: 3 }}>
        {related.map((item) => (
          <Grid key={item.id_producto} size={{ xs: 12, sm: 6, md: 3 }}>
            <ProductCard product={item} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
