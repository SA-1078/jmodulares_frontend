import { Button, Container, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { SeoHead } from '../../components/seo/SeoHead';

export function NotFoundPage() {
  return (
    <Container maxWidth="sm" sx={{ py: { xs: 8, md: 12 }, textAlign: 'center' }}>
      <SeoHead title="Página no encontrada | JModulares" noindex />
      <Typography
        variant="h1"
        sx={{ fontSize: { xs: '2.25rem', md: '3rem' }, mb: 2 }}
      >
        No encontramos esta página
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Puede que el enlace esté mal escrito o que la página ya no exista.
      </Typography>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={1.5}
        justifyContent="center"
      >
        <Button
          component={RouterLink}
          to="/tienda"
          variant="contained"
          color="secondary"
          size="large"
        >
          Ver todas las sillas
        </Button>
        <Button component={RouterLink} to="/" variant="outlined" size="large">
          Ir al inicio
        </Button>
        <Button component={RouterLink} to="/contacto" size="large">
          Contacto
        </Button>
      </Stack>
    </Container>
  );
}
