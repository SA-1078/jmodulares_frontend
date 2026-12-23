import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AddIcon from '@mui/icons-material/Add';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import { Link as RouterLink } from 'react-router-dom';
import { Product } from '../../types/models';
import { resolveAssetUrl } from '../../api/http';
import { useCart } from '../../context/CartContext';
import { DISPLAY_FONT } from '../../theme/theme';
import { ProductCardActions } from './ProductCardActions';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const activeVariants = (product.variantes || []).filter((v) => v.activo !== false);
  const firstVariant = activeVariants[0];
  const hasMultipleVariants = activeVariants.length > 1;

  const currentPrice = Number(product.precio_oferta ?? product.precio_base);
  const hasDiscount =
    product.precio_oferta !== null &&
    product.precio_oferta !== undefined &&
    Number(product.precio_oferta) < Number(product.precio_base);

  const imgSrc = resolveAssetUrl(
    product.imagen_principal ||
      firstVariant?.imagen_url ||
      product.imagenes?.[0]?.url,
  );

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 14px 34px rgba(44, 26, 20, 0.1)',
        },
      }}
    >
      {(product.etiqueta_promocion || product.es_destacado) && (
        <Chip
          label={product.etiqueta_promocion || 'FAVORITO'}
          size="small"
          sx={{
            position: 'absolute',
            top: 14,
            left: 14,
            zIndex: 2,
            bgcolor: 'primary.main',
            color: 'primary.contrastText',
            fontWeight: 700,
            fontSize: '0.7rem',
            letterSpacing: '0.04em',
            transform: 'rotate(-4deg)',
          }}
        />
      )}

      <ProductCardActions product={product} />

      <Box
        component={RouterLink}
        to={`/producto/${product.slug}`}
        sx={{
          bgcolor: 'surface.photo',
          p: 2.2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textDecoration: 'none',
        }}
      >
        <Box
          component="img"
          src={imgSrc}
          alt={product.nombre}
          sx={{
            // La proporción va en la foto: una vertical no estira la tarjeta.
            width: '100%',
            aspectRatio: '1 / 0.95',
            objectFit: 'cover',
            borderRadius: 3,
          }}
        />
      </Box>

      <CardContent
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          p: 2.25,
        }}
      >
        <Box>
          <Typography
            variant="overline"
            sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: '0.08em' }}
          >
            {product.categoria?.nombre || 'SILLAS'}
          </Typography>

          <Typography
            component={RouterLink}
            to={`/producto/${product.slug}`}
            variant="subtitle1"
            sx={{
              display: 'block',
              fontFamily: DISPLAY_FONT,
              fontWeight: 600,
              color: 'text.primary',
              textDecoration: 'none',
              lineHeight: 1.25,
              mt: 0.25,
              mb: 0.75,
            }}
          >
            {product.nombre}
          </Typography>

          <Stack direction="row" spacing={0.6} alignItems="center" sx={{ mb: 1.25 }}>
            <VerifiedOutlinedIcon sx={{ fontSize: 15, color: '#6B8E4E' }} />
            <Typography variant="caption" color="text.secondary" noWrap>
              {product.material}
              {product.peso_soportado_kg ? ` · ${product.peso_soportado_kg} kg` : ''}
            </Typography>
          </Stack>

          {activeVariants.length > 0 && (
            <Stack direction="row" spacing={0.75} sx={{ mb: 1.5 }}>
              {activeVariants.slice(0, 5).map((v) => (
                <Tooltip key={v.id_variante} title={v.color_nombre}>
                  <Box
                    sx={{
                      width: 16,
                      height: 16,
                      borderRadius: '50%',
                      bgcolor: v.color_hex,
                      border: '2px solid var(--mui-palette-background-paper)',
                      boxShadow: '0 0 0 1px var(--mui-palette-surface-outline)',
                    }}
                  />
                </Tooltip>
              ))}
            </Stack>
          )}
        </Box>

        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-end"
          spacing={1}
        >
          <Box>
            {hasMultipleVariants && (
              <Typography variant="caption" color="text.secondary" display="block">
                desde
              </Typography>
            )}
            {hasDiscount && (
              <Typography
                variant="caption"
                sx={{
                  textDecoration: 'line-through',
                  color: 'text.secondary',
                  display: 'block',
                  lineHeight: 1,
                }}
              >
                ${Number(product.precio_base).toFixed(2)}
              </Typography>
            )}
            <Typography variant="h6" fontWeight={800} color="primary.main">
              ${currentPrice.toFixed(2)}
            </Typography>
          </Box>

          {hasMultipleVariants || !firstVariant ? (
            <Button
              component={RouterLink}
              to={`/producto/${product.slug}`}
              variant="outlined"
              color="primary"
              size="small"
              endIcon={<ArrowForwardIcon fontSize="small" />}
            >
              Elegir
            </Button>
          ) : (
            <Button
              variant="contained"
              color="secondary"
              size="small"
              startIcon={<AddIcon fontSize="small" />}
              disabled={firstVariant.stock_actual <= 0}
              onClick={() => addItem(product, firstVariant, 1)}
            >
              {firstVariant.stock_actual > 0 ? 'Agregar' : 'Agotado'}
            </Button>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
