import { Box, Button, Container, Grid2 as Grid, Link, Stack, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { Link as RouterLink } from 'react-router-dom';
import { useStoreConfig } from '../../context/StoreConfigContext';
import { resolveAssetUrl } from '../../api/http';
import { DISPLAY_FONT, SCRIPT_ACCENT_FONT } from '../../theme/theme';

export function HeroSplitBanner() {
  const { config } = useStoreConfig();
  const hero = config.banners_home;
  const cleanPhone = (config.whatsapp_numero || '').replace(/\D/g, '');
  const heroImg = resolveAssetUrl(hero?.hero_imagen_url);

  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        bgcolor: 'surface.brand',
        background:
          'radial-gradient(circle at 82% 38%, rgba(217, 107, 67, 0.22) 0%, transparent 52%), var(--mui-palette-surface-brand)',
        color: '#FAF5EC',
        overflow: 'hidden',
        pt: { xs: 5, md: 7.5 },
        pb: { xs: 8, md: 10 },
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 5, md: 6 }} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              variant="overline"
              sx={{
                display: 'block',
                color: 'rgba(250, 245, 236, 0.7)',
                fontWeight: 600,
                letterSpacing: '0.18em',
                fontSize: '0.72rem',
                mb: 2,
              }}
            >
              {hero?.hero_badge || `${config.nombre_tienda || 'JMODULARES'} · ECUADOR`}
            </Typography>

            <Typography
              variant="h1"
              sx={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 500,
                fontSize: { xs: '2.45rem', sm: '3.1rem', md: '3.55rem' },
                lineHeight: 1.07,
                color: '#FAF5EC',
                letterSpacing: '-0.015em',
              }}
            >
              {hero?.hero_titulo || 'Sillas pensadas para trabajar y vivir mejor'}
            </Typography>

            <Typography
              sx={{
                fontFamily: SCRIPT_ACCENT_FONT,
                fontStyle: 'italic',
                fontWeight: 400,
                fontSize: { xs: '2rem', sm: '2.4rem', md: '2.75rem' },
                lineHeight: 1.15,
                color: '#F3C8A8',
                pl: { xs: 1.5, sm: 3.5 },
                mt: 0.75,
                mb: 2.5,
              }}
            >
              hechas para tu espacio
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: 'rgba(250, 245, 236, 0.8)',
                lineHeight: 1.7,
                mb: 4,
                maxWidth: 460,
                fontSize: '0.98rem',
              }}
            >
              {hero?.hero_subtitulo ||
                'Sillas ergonómicas, ejecutivas y de diseño en Ecuador. Paga en línea con Payphone o coordina directo por WhatsApp.'}
            </Typography>

            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2.5}
              alignItems={{ xs: 'flex-start', sm: 'center' }}
            >
              <Button
                component={RouterLink}
                to={hero?.hero_cta_url || '/tienda'}
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  bgcolor: '#FAF5EC',
                  color: '#2C1A14',
                  px: 3.5,
                  py: 1.25,
                  fontWeight: 600,
                  '&:hover': {
                    bgcolor: '#F3C8A8',
                    color: '#2C1A14',
                  },
                }}
              >
                {hero?.hero_cta_texto || 'Explorar sillas'}
              </Button>

              <Link
                href="#favoritas"
                underline="always"
                sx={{
                  color: '#FAF5EC',
                  fontSize: '0.92rem',
                  fontWeight: 500,
                  textUnderlineOffset: '6px',
                  textDecorationColor: 'rgba(250, 245, 236, 0.45)',
                  '&:hover': { color: '#F3C8A8', textDecorationColor: '#F3C8A8' },
                }}
              >
                Ver las favoritas
              </Link>

              {cleanPhone && (
                <Link
                  href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                    'Hola, deseo asesoría para elegir una silla.',
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  underline="none"
                  sx={{
                    color: '#F3C8A8',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.6,
                    '&:hover': { color: '#FFFFFF' },
                  }}
                >
                  <WhatsAppIcon sx={{ fontSize: 17 }} /> Asesoría
                </Link>
              )}
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                position: 'relative',
                maxWidth: 500,
                mx: 'auto',
                py: 1.5,
              }}
            >
              <Box
                aria-hidden="true"
                sx={{
                  position: 'absolute',
                  inset: { xs: '6px', md: '4px' },
                  borderRadius: '26px',
                  border: '1px solid rgba(243, 200, 168, 0.28)',
                  transform: 'rotate(-2.4deg)',
                  pointerEvents: 'none',
                }}
              />
              <Box
                sx={{
                  position: 'relative',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  bgcolor: '#3D261E',
                  aspectRatio: '4 / 3.15',
                  transform: { xs: 'none', md: 'rotate(1.6deg)' },
                  boxShadow: '0 26px 60px rgba(15, 7, 4, 0.42)',
                }}
              >
                {heroImg && (
                  <Box
                    component="img"
                    src={heroImg}
                    alt={hero?.hero_titulo || 'Silla destacada JModulares'}
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                )}
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Borde geométrico de rombos estilo editorial, en paleta cálida JModulares */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 20,
          backgroundColor: '#FAF5EC',
          backgroundImage:
            'linear-gradient(135deg, var(--mui-palette-surface-brand) 25%, transparent 25%), linear-gradient(225deg, var(--mui-palette-surface-brand) 25%, transparent 25%), linear-gradient(45deg, #E2BFA1 25%, transparent 25%), linear-gradient(315deg, #E2BFA1 25%, #FAF5EC 25%)',
          backgroundPosition: '10px 0, 10px 0, 0 0, 0 0',
          backgroundSize: '20px 20px',
          backgroundRepeat: 'repeat-x',
        }}
      />
    </Box>
  );
}
