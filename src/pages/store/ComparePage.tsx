import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Stack,
  Typography,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { EmptyList } from '../../components/catalog/EmptyList';
import { CompareTable } from '../../components/compare/CompareTable';
import { SeoHead } from '../../components/seo/SeoHead';
import { useListedProducts } from '../../hooks/useListedProducts';
import { compareList } from '../../utils/productLists';

export function ComparePage() {
  const { products, loading, failed } = useListedProducts(compareList);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
      <SeoHead title="Comparar sillas | JModulares" noindex />
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ sm: 'center' }}
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Typography
          variant="h2"
          component="h1"
          sx={{ fontSize: { xs: '2rem', md: '2.75rem' } }}
        >
          Comparar sillas
        </Typography>
        {products.length > 0 && (
          <Stack direction="row" spacing={1}>
            {products.length < compareList.max && (
              <Button component={RouterLink} to="/tienda" variant="outlined">
                Añadir otra
              </Button>
            )}
            <Button onClick={() => compareList.replace([])}>Vaciar</Button>
          </Stack>
        )}
      </Stack>

      {failed && (
        <Alert severity="error" sx={{ mb: 3 }}>
          No pudimos cargar la comparación. Recarga la página para intentarlo de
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
          title="No hay sillas para comparar"
          text={`Pulsa las flechas en la foto de una silla. Puedes elegir hasta ${compareList.max}.`}
        />
      )}
      {!loading && products.length > 0 && <CompareTable products={products} />}
    </Container>
  );
}
