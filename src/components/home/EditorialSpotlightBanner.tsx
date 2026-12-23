import { Box, Button, Container, Grid2 as Grid, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import StarIcon from '@mui/icons-material/Star';
import { Link as RouterLink } from 'react-router-dom';
import type { Product } from '../../types/models';
import { resolveAssetUrl } from '../../api/http';
import { DISPLAY_FONT, SCRIPT_ACCENT_FONT } from '../../theme/theme';

interface EditorialSpotlightBannerProps {
  products: Product[];
}

const CARD_TRANSFORMS = [
  { rotate: '-3.5deg', mt: 4, zIndex: 1 },
  { rotate: '1.2deg', mt: 0, zIndex: 2 },
  { rotate: '-1.8deg', mt: 3, zIndex: 1 },
];

export function EditorialSpotlightBanner({
  products,
}: EditorialSpotlightBannerProps) {
  const showcase = products.slice(0, 3);

  return (
    <Box
      component="section"
      sx={{
        bgcolor: 'surface.spotlight',
        background:
          'radial-gradient(circle at 20% 25%, rgba(217, 107, 67, 0.16) 0%, transparent 48%), radial-gradient(circle at 80% 75%, rgba(227, 180, 111, 0.14) 0%, transparent 50%), #21130E',
        color: '#FAF5EC',
        py: { xs: 7, md: 9 },
        my: 2,
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 5, md: 6 }} alignItems="center">
          <Grid size={{ xs: 12, md: 5 }}>
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.75,
                color: '#E3B46F',
                mb: 1.5,
              }}
            >
              <StarIcon sx={{ fontSize: 14 }} />
              <Typography
                variant="overline"
                sx={{
                  fontWeight: 700,
                  letterSpacing: '0.18em',
                  fontSize: '0.72rem',
                  color: '#E3B46F',
                }}
              >
                COLECCIÓN DE AUTOR
              </Typography>
            </Box>

            <Typography
              sx={{
                fontFamily: SCRIPT_ACCENT_FONT,
                fontStyle: 'italic',
                fontWeight: 400,
                fontSize: { xs: '2.7rem', md: '3.6rem' },
                lineHeight: 0.98,
                color: '#E3B46F',
              }}
            >
              Diseño y confort
            </Typography>

            <Typography
              variant="h2"
              sx={{
                fontFamily: DISPLAY_FONT,
                fontStyle: 'italic',
                fontWeight: 500,
                fontSize: { xs: '2.1rem', md: '2.8rem' },
                lineHeight: 1.12,
                color: '#FAF5EC',
                mb: 2.5,
              }}
            >
              en JModulares
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: 'rgba(250, 245, 236, 0.78)',
                lineHeight: 1.7,
                mb: 3.5,
                maxWidth: 400,
              }}
            >
              Equipa tu oficina o home office con respaldo ergonómico real,
              garantía local y precios especiales por volumen en todo el país.
            </Typography>

            <Button
              component={RouterLink}
              to="/empresas"
              variant="contained"
              size="large"
              endIcon={<ArrowForwardIcon />}
              sx={{
                bgcolor: '#E3B46F',
                color: '#21130E',
                px: 3.5,
                py: 1.2,
                fontWeight: 700,
                '&:hover': {
                  bgcolor: '#F3C8A8',
                  color: '#21130E',
                },
              }}
            >
              Cotizar colección
            </Button>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: { xs: 1.5, sm: 2.25 },
                alignItems: 'center',
                maxWidth: 560,
                mx: 'auto',
              }}
            >
              {showcase.map((item, idx) => {
                const style = CARD_TRANSFORMS[idx] || CARD_TRANSFORMS[1];
                const img = resolveAssetUrl(
                  item.imagen_principal || item.variantes?.[0]?.imagen_url,
                );
                return (
                  <Box
                    key={item.id_producto}
                    component={RouterLink}
                    to={`/producto/${item.slug}`}
                    sx={{
                      display: 'block',
                      bgcolor: '#FAF5EC',
                      p: { xs: 0.6, sm: 0.9 },
                      borderRadius: 3,
                      transform: `rotate(${style.rotate})`,
                      mt: { xs: 0, sm: style.mt },
                      zIndex: style.zIndex,
                      boxShadow: '0 20px 44px rgba(0, 0, 0, 0.42)',
                      transition: 'transform 0.25s ease',
                      '&:hover': { transform: 'rotate(0deg) scale(1.03)', zIndex: 4 },
                    }}
                  >
                    <Box
                      component="img"
                      src={img}
                      alt={item.nombre}
                      sx={{
                        width: '100%',
                        aspectRatio: idx === 1 ? '3 / 4' : '3 / 3.6',
                        objectFit: 'cover',
                        borderRadius: 2.2,
                        display: 'block',
                      }}
                    />
                  </Box>
                );
              })}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
