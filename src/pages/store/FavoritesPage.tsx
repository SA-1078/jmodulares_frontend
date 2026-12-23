import { Box, CircularProgress, Container, Typography } from '@mui/material';
import { Navigate } from 'react-router-dom';
import { FavoritesGrid } from '../../components/favorites/FavoritesGrid';
import { SeoHead } from '../../components/seo/SeoHead';
import { useAuth } from '../../context/AuthContext';
import { useFavorites } from '../../hooks/useFavorites';

export function FavoritesPage() {
  const { loading } = useAuth();
  const favorites = useFavorites();

  if (!favorites && !loading) {
    return <Navigate to="/login?redirect=/favoritos" replace />;
  }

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

      {favorites ? (
        <FavoritesGrid list={favorites} />
      ) : (
        <Box sx={{ py: 6, textAlign: 'center' }}>
          <CircularProgress color="secondary" />
        </Box>
      )}
    </Container>
  );
}
