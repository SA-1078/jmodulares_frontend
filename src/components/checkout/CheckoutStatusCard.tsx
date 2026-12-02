import { Button, Container, Paper, Stack, Typography } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { Link as RouterLink } from 'react-router-dom';

export function CheckoutAuthRequired() {
  return (
    <Container maxWidth="sm" sx={{ py: 10 }}>
      <Paper variant="outlined" sx={{ p: 4, textAlign: 'center' }}>
        <LockOutlinedIcon sx={{ fontSize: 40, color: 'secondary.main', mb: 1 }} />
        <Typography variant="h4" sx={{ mb: 1.5 }}>
          Inicia sesión para finalizar tu compra
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Para proteger tus pedidos, comprobantes y seguimiento, debes ingresar con tu cuenta antes de pagar.
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} justifyContent="center">
          <Button
            component={RouterLink}
            to="/login?redirect=/checkout"
            variant="contained"
            color="secondary"
          >
            Iniciar sesión
          </Button>
          <Button
            component={RouterLink}
            to="/login?modo=registro&redirect=/checkout"
            variant="outlined"
          >
            Crear cuenta
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
}

export function CheckoutCompletedCard({
  codigoOrden,
  whatsappUrl,
}: {
  codigoOrden: string;
  whatsappUrl?: string;
}) {
  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h4" sx={{ mb: 1.5 }}>
          ¡Pedido registrado!
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          Tu código de seguimiento es <strong>{codigoOrden}</strong>.
        </Typography>
        <Stack spacing={1.5}>
          {whatsappUrl && (
            <Button
              variant="contained"
              color="success"
              size="large"
              startIcon={<WhatsAppIcon />}
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              Abrir WhatsApp con mi pedido
            </Button>
          )}
          <Button
            component={RouterLink}
            to={`/rastrear?codigo=${codigoOrden}`}
            variant="outlined"
          >
            Rastrear mi pedido
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
}
