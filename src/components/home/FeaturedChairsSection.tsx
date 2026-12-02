import { Box, Button, Container, Stack, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link as RouterLink } from 'react-router-dom';
import type { Product } from '../../types/models';
import { ProductCard } from '../catalog/ProductCard';
import { DISPLAY_FONT } from '../../theme/theme';

interface FeaturedChairsSectionProps {
  products: Product[];
}

export function FeaturedChairsSection({ products }: FeaturedChairsSectionProps) {
  return (
    <Box component="section" id="favoritas" sx={{ py: { xs: 6, md: 8 } }}>
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'flex-end' }}
          spacing={3}
          sx={{ mb: 5 }}
        >
          <Box sx={{ maxWidth: 460 }}>
            <Typography
              variant="overline"
              sx={{
                display: 'block',
                color: 'text.secondary',
                fontWeight: 700,
                letterSpacing: '0.16em',
                fontSize: '0.72rem',
                mb: 1,
              }}
            >
              BEST SELLERS
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 500,
                fontSize: { xs: '2.1rem', md: '2.9rem' },
                lineHeight: 1.1,
                color: 'primary.main',
              }}
            >
              Sillas más vendidas
            </Typography>
          </Box>

          <Typography
            variant="body1"
            sx={{
              color: 'text.secondary',
              maxWidth: 360,
              lineHeight: 1.65,
              fontSize: '0.96rem',
            }}
          >
            Los modelos ergonómicos y ejecutivos que más piden nuestros clientes
            en Ecuador. Pruébalas y elige la tuya.
          </Typography>
        </Stack>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(4, 1fr)',
            },
            gap: 2.5,
          }}
        >
          {products.map((chair) => (
            <ProductCard key={chair.id_producto} product={chair} />
          ))}
        </Box>

        <Box sx={{ textAlign: 'center', mt: 5 }}>
          <Button
            component={RouterLink}
            to="/tienda"
            variant="outlined"
            color="primary"
            size="large"
            endIcon={<ArrowForwardIcon />}
            sx={{
              px: 4,
              py: 1.15,
              borderColor: 'rgba(44, 26, 20, 0.35)',
              '&:hover': {
                borderColor: 'primary.main',
                bgcolor: 'rgba(44, 26, 20, 0.04)',
              },
            }}
          >
            Ver todo el catálogo
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
