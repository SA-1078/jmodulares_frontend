import { useEffect } from 'react';
import {
  Alert,
  Box,
  Breadcrumbs,
  Button,
  CircularProgress,
  Container,
  Link,
  Typography,
} from '@mui/material';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { ProductDetailView } from '../../components/product/ProductDetailView';
import { ProductReviewsSection } from '../../components/product/ProductReviewsSection';
import { ProductSpecsPanel } from '../../components/product/ProductSpecsPanel';
import { RecentlyViewed } from '../../components/product/RecentlyViewed';
import { RelatedProducts } from '../../components/product/RelatedProducts';
import { useProductDetail } from '../../hooks/useProductDetail';
import { recentlyViewed } from '../../utils/productLists';

export function ProductDetailPage() {
  const { slug = '' } = useParams();
  const detail = useProductDetail(slug);
  const { product } = detail;
  const productId = product?.id_producto;

  useEffect(() => {
    if (productId) recentlyViewed.add(productId);
  }, [productId]);

  if (detail.loading) {
    return (
      <Box sx={{ minHeight: '80vh', py: 12, textAlign: 'center' }}>
        <CircularProgress color="secondary" />
      </Box>
    );
  }

  if (!product) {
    return (
      <Container maxWidth="md" sx={{ py: 8 }}>
        <Alert
          severity="warning"
          action={
            <Button component={RouterLink} to="/tienda" color="inherit" size="small">
              Ver catálogo
            </Button>
          }
        >
          {detail.error || 'Silla no encontrada'}
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Breadcrumbs sx={{ mb: 3, '& .MuiBreadcrumbs-ol': { flexWrap: 'wrap' } }}>
        <Link component={RouterLink} to="/" underline="hover" color="inherit">
          Inicio
        </Link>
        <Link component={RouterLink} to="/tienda" underline="hover" color="inherit">
          Tienda
        </Link>
        <Typography color="text.primary">{product.nombre}</Typography>
      </Breadcrumbs>

      <ProductDetailView
        key={product.id_producto}
        product={product}
        selectedVariant={detail.selectedVariant}
        onSelectVariant={detail.setSelectedVariant}
        summary={detail.summary}
      />
      <ProductSpecsPanel product={product} />
      <RelatedProducts product={product} />
      <RecentlyViewed excludeId={product.id_producto} />
      <ProductReviewsSection
        productId={product.id_producto}
        comments={detail.comments}
        summary={detail.summary}
        onReviewAdded={detail.reloadComments}
      />
    </Container>
  );
}
