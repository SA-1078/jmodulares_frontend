import { Link as RouterLink } from 'react-router-dom';
import { Box, Container, Link, Stack, Typography } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import { useStoreConfig } from '../../context/StoreConfigContext';
import { DISPLAY_FONT } from '../../theme/theme';

export function Footer() {
  const { config } = useStoreConfig();
  const cleanWa = (config.whatsapp_numero || '').replace(/\D/g, '');

  return (
    <Box
      component="footer"
      sx={{
        mt: 10,
        bgcolor: 'surface.brand',
        color: '#FAF5EC',
        borderRadius: { xs: '24px 24px 0 0', md: '36px 36px 0 0' },
        pt: 7,
        pb: { xs: 10, sm: 4 },
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1.6fr 1fr 1fr 1.2fr' },
            gap: 4,
          }}
        >
          <Box>
            <Typography
              variant="h5"
              sx={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 500,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                mb: 1.5,
              }}
            >
              {config.nombre_tienda}
            </Typography>
            <Typography
              variant="h4"
              sx={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 500,
                color: '#F3C8A8',
                lineHeight: 1.15,
                mb: 2,
              }}
            >
              Confort real para tu espalda.
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(250,245,236,0.75)' }}>
              {config.slogan}
            </Typography>
          </Box>

          <Box>
            <Typography
              variant="overline"
              sx={{ color: '#F3C8A8', fontWeight: 700, display: 'block', mb: 1.5 }}
            >
              Explora
            </Typography>
            <Stack spacing={1}>
              <Link component={RouterLink} to="/tienda" color="inherit" underline="hover">
                Toda la tienda
              </Link>
              <Link component={RouterLink} to="/elegir-silla" color="inherit" underline="hover">
                ¿Qué silla necesito?
              </Link>
              <Link component={RouterLink} to="/tienda?categoria=ergonomicas" color="inherit" underline="hover">
                Sillas Ergonómicas
              </Link>
              <Link component={RouterLink} to="/tienda?categoria=ejecutivas" color="inherit" underline="hover">
                Sillas Ejecutivas
              </Link>
              <Link component={RouterLink} to="/empresas" color="inherit" underline="hover">
                Cotización Empresas
              </Link>
            </Stack>
          </Box>

          <Box>
            <Typography
              variant="overline"
              sx={{ color: '#F3C8A8', fontWeight: 700, display: 'block', mb: 1.5 }}
            >
              Atajos
            </Typography>
            <Stack spacing={1}>
              <Link component={RouterLink} to="/rastrear" color="inherit" underline="hover">
                Rastrear pedido
              </Link>
              <Link component={RouterLink} to="/checkout" color="inherit" underline="hover">
                Finalizar pedido
              </Link>
              <Link component={RouterLink} to="/mis-pedidos" color="inherit" underline="hover">
                Mis pedidos
              </Link>
              <Link component={RouterLink} to="/preguntas-frecuentes" color="inherit" underline="hover">
                Preguntas frecuentes
              </Link>
              <Link component={RouterLink} to="/contacto" color="inherit" underline="hover">
                Contacto
              </Link>
            </Stack>
          </Box>

          <Box>
            <Typography
              variant="overline"
              sx={{ color: '#F3C8A8', fontWeight: 700, display: 'block', mb: 1.5 }}
            >
              Hablemos
            </Typography>
            <Stack spacing={1.2}>
              <Stack direction="row" spacing={1} alignItems="center">
                <EmailOutlinedIcon fontSize="small" />
                <Typography variant="body2">{config.email_contacto}</Typography>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <WhatsAppIcon fontSize="small" />
                <Link
                  href={`https://wa.me/${cleanWa}`}
                  target="_blank"
                  rel="noreferrer"
                  color="inherit"
                  underline="hover"
                >
                  +{cleanWa}
                </Link>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <LocationOnOutlinedIcon fontSize="small" />
                <Typography variant="body2">{config.direccion_local}</Typography>
              </Stack>
            </Stack>
          </Box>
        </Box>

        <Box
          sx={{
            mt: 5,
            pt: 3,
            borderTop: '1px solid rgba(250,245,236,0.14)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 1,
          }}
        >
          <Typography variant="caption" sx={{ color: 'rgba(250,245,236,0.65)' }}>
            © {new Date().getFullYear()} {config.nombre_tienda}. Todos los derechos reservados.
          </Typography>
          <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
            <Link component={RouterLink} to="/terminos" color="inherit" underline="hover" variant="caption">
              Términos y condiciones
            </Link>
            <Link component={RouterLink} to="/privacidad" color="inherit" underline="hover" variant="caption">
              Privacidad (LOPDP)
            </Link>
            <Link component={RouterLink} to="/garantia-devoluciones" color="inherit" underline="hover" variant="caption">
              Garantía y devoluciones
            </Link>
          </Stack>
          <Typography variant="caption" sx={{ color: '#F3C8A8' }}>
            Pagos con Payphone y compras directas por WhatsApp en Ecuador
          </Typography>
        </Box>
        <Typography
          variant="caption"
          component="p"
          sx={{ mt: 3, textAlign: 'center', color: 'rgba(250,245,236,0.65)' }}
        >
          Desarrollado por TitoTech Team.
        </Typography>
      </Container>
    </Box>
  );
}
