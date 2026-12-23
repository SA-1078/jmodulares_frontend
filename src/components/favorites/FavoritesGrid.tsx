import { Alert, Box, CircularProgress, Grid2 as Grid } from '@mui/material';
import { useListedProducts } from '../../hooks/useListedProducts';
import type { StoredList } from '../../utils/storedList';
import { EmptyList } from '../catalog/EmptyList';
import { ProductCard } from '../catalog/ProductCard';

export function FavoritesGrid({ list }: { list: StoredList }) {
  const { products, loading, failed } = useListedProducts(list);

  return (
    <>
      {failed && (
        <Alert severity="error" sx={{ mb: 3 }}>
          No pudimos cargar tus favoritos. Recarga la página para intentarlo de
          nuevo.
        </Alert>
      )}
      {loading && (
        <Box sx={{ py: 6, textAlign: 'center' }}>
          <CircularProgress color="secondary" />
        </Box>
      )}
      {!loading && !failed && products.length === 0 && (
        <EmptyList
          title="Aún no guardas ninguna silla"
          text="Pulsa el corazón de las que te gusten para encontrarlas aquí."
        />
      )}
      <Grid container spacing={{ xs: 2, md: 3 }}>
        {products.map((item) => (
          <Grid key={item.id_producto} size={{ xs: 12, sm: 6, md: 3 }}>
            <ProductCard product={item} />
          </Grid>
        ))}
      </Grid>
    </>
  );
}
