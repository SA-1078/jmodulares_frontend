import { Button, Container, Paper, Stack, Typography } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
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
