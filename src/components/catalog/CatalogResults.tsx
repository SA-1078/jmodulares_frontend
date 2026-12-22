import { Alert, Box, Button, Pagination, Skeleton, Stack, Typography } from '@mui/material';
import type { Product } from '../../types/models';
import { ProductCard } from './ProductCard';

interface Props {
  products: Product[];
  loading: boolean;
  failed: boolean;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onClear: () => void;
}

const GRID_SX = {
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
  gap: 2.5,
};

export function CatalogResults({
  products,
  loading,
  failed,
  page,
  totalPages,
  onPageChange,
  onClear,
}: Props) {
  if (failed) {
    return (
      <Alert severity="error">
        No pudimos cargar el catálogo. Revisa tu conexión y recarga la página.
      </Alert>
    );
  }
  if (loading && products.length === 0) {
    return (
      <Box sx={GRID_SX} aria-busy="true" aria-label="Cargando sillas">
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} variant="rounded" height={400} />
        ))}
      </Box>
    );
  }
  if (products.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h5" sx={{ mb: 1 }}>
          No encontramos sillas con esos filtros
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
          Prueba con otra categoría o quita algún filtro.
        </Typography>
        <Button variant="contained" color="secondary" onClick={onClear}>
          Ver todas las sillas
        </Button>
      </Box>
    );
  }

  return (
    <>
      <Box
        aria-busy={loading}
        sx={{ ...GRID_SX, opacity: loading ? 0.5 : 1, transition: 'opacity 0.15s' }}
      >
        {products.map((chair) => (
          <ProductCard key={chair.id_producto} product={chair} />
        ))}
      </Box>
      {totalPages > 1 && (
        <Stack alignItems="center" sx={{ mt: 5 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={(_e, val) => onPageChange(val)}
            color="primary"
          />
        </Stack>
      )}
    </>
  );
}
