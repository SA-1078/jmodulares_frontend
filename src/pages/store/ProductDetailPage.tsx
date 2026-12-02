import { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Breadcrumbs,
  CircularProgress,
  Container,
  Grid2 as Grid,
  Link,
  Typography,
} from '@mui/material';
import { Link as RouterLink, useNavigate, useParams } from 'react-router-dom';
import { CommentItem, Product, ProductVariant } from '../../types/models';
import { fetchProductBySlug, fetchProductComments } from '../../api/catalog.api';
import { resolveAssetUrl } from '../../api/http';
import { useCart } from '../../context/CartContext';
import { useStoreConfig } from '../../context/StoreConfigContext';
import { SeoHead } from '../../components/seo/SeoHead';
import { ProductPurchasePanel } from '../../components/catalog/ProductPurchasePanel';
import { ProductSpecsPanel } from '../../components/catalog/ProductSpecsPanel';
import { ProductReviewsSection } from '../../components/catalog/ProductReviewsSection';

export function ProductDetailPage() {
  const { slug = '' } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { config } = useStoreConfig();

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    null,
  );
  const [qty, setQty] = useState(1);
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [summary, setSummary] = useState({ promedio: 0, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadComments = useCallback((productId: number) => {
    void fetchProductComments(productId).then((res) => {
      setComments(res.items);
      setSummary(res.summary);
    });
  }, []);

  useEffect(() => {
    setLoading(true);
    setError('');
    void fetchProductBySlug(slug)
      .then((data) => {
        setProduct(data);
        setSelectedVariant(data.variantes?.[0] || null);
        loadComments(data.id_producto);
      })
      .catch(() => setError('No encontramos la silla solicitada.'))
      .finally(() => setLoading(false));
  }, [slug, loadComments]);

  if (loading) {
    return (
      <Box sx={{ py: 12, textAlign: 'center' }}>
        <CircularProgress color="secondary" />
      </Box>
    );
  }

  if (error || !product) {
    return (
      <Container maxWidth="md" sx={{ py: 8 }}>
        <Alert severity="warning">{error || 'Silla no encontrada'}</Alert>
      </Container>
    );
  }

  const activePrice = Number(
    selectedVariant?.precio_variante ??
      product.precio_oferta ??
      product.precio_base,
  );
  const imgSrc = resolveAssetUrl(
    selectedVariant?.imagen_url ||
      product.imagen_principal ||
      product.imagenes?.[0]?.url,
  );
  const stock = selectedVariant?.stock_actual ?? 0;

  const cleanWa = (config.whatsapp_numero || '').replace(/\D/g, '');
  const waText = encodeURIComponent(
    `Hola ${config.nombre_tienda}, me interesa comprar:\n• ${qty}x ${product.nombre}\n• Color/Variante: ${selectedVariant?.color_nombre || 'Estándar'} (SKU: ${selectedVariant?.sku || 'N/A'})\n• Precio unitario: $${activePrice.toFixed(2)}\n• Link: ${window.location.href}`,
  );

  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.nombre,
    description: product.descripcion,
    image: imgSrc,
    sku: selectedVariant?.sku || product.sku_base || String(product.id_producto),
    offers: {
      '@type': 'Offer',
      priceCurrency: 'USD',
      price: activePrice.toFixed(2),
      availability:
        stock > 0
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
    },
    ...(summary.total > 0
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: summary.promedio,
            reviewCount: summary.total,
          },
        }
      : {}),
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <SeoHead
        title={product.meta_title || `${product.nombre} | ${config.nombre_tienda}`}
        description={product.meta_description || product.descripcion.slice(0, 155)}
        image={imgSrc}
        jsonLd={jsonLd}
      />

      <Breadcrumbs sx={{ mb: 3 }}>
        <Link component={RouterLink} to="/" underline="hover" color="inherit">
          Inicio
        </Link>
        <Link component={RouterLink} to="/tienda" underline="hover" color="inherit">
          Tienda
        </Link>
        <Typography color="text.primary">{product.nombre}</Typography>
      </Breadcrumbs>

      <Grid container spacing={5}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Box
            sx={{
              bgcolor: '#F8EAE2',
              p: 3,
              borderRadius: 6,
              border: '1px solid #EFE4D6',
            }}
          >
            <Box
              component="img"
              src={imgSrc}
              alt={product.nombre}
              sx={{
                width: '100%',
                aspectRatio: '1 / 1',
                objectFit: 'cover',
                borderRadius: 4,
              }}
            />
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <ProductPurchasePanel
            product={product}
            selectedVariant={selectedVariant}
            onSelectVariant={(v) => {
              setSelectedVariant(v);
              setQty(1);
            }}
            qty={qty}
            onQtyChange={setQty}
            activePrice={activePrice}
            ivaPorcentaje={Number(config.iva_porcentaje || 15)}
            whatsappHref={`https://wa.me/${cleanWa}?text=${waText}`}
            onAddToCart={() =>
              selectedVariant && addItem(product, selectedVariant, qty)
            }
            onBuyWithPayphone={() => {
              if (!selectedVariant) return;
              addItem(product, selectedVariant, qty);
              navigate('/checkout');
            }}
          />
        </Grid>
      </Grid>

      <ProductSpecsPanel product={product} />

      <ProductReviewsSection
        productId={product.id_producto}
        comments={comments}
        summary={summary}
        onReviewAdded={() => loadComments(product.id_producto)}
      />
    </Container>
  );
}
