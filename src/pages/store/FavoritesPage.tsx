import {
  Alert,
  Box,
  CircularProgress,
  Container,
  Grid2 as Grid,
  Typography,
} from '@mui/material';
import { EmptyList } from '../../components/catalog/EmptyList';
import { ProductCard } from '../../components/catalog/ProductCard';
import { SeoHead } from '../../components/seo/SeoHead';
import { useListedProducts } from '../../hooks/useListedProducts';
import { favorites } from '../../utils/productLists';

export function FavoritesPage() {
  const { products, loading, failed } = useListedProducts(favorites);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
      <SeoHead title="Mis favoritos | JModulares" noindex />
      <Typography
        variant="h2"
        component="h1"
        sx={{ fontSize: { xs: '2rem', md: '2.75rem' }, mb: 1 }}
      >
        Mis favoritos
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Se guardan solo en este navegador.
      </Typography>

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
    </Container>
  );
}
