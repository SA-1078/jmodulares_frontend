import {
  Alert,
  Button,
  CircularProgress,
  Container,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

/** El pedido ya existe: solo se reintenta el pago, sin volver a crearlo. */
export function CheckoutPayphoneCard({
  codigoOrden,
  loading,
  error,
  onRetry,
}: {
  codigoOrden: string;
  loading: boolean;
  error: string;
  onRetry: () => void;
}) {
  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h4" sx={{ mb: 1.5 }}>
          Pedido {codigoOrden} registrado
        </Typography>
        {loading ? (
          <Stack spacing={2} alignItems="center">
            <CircularProgress color="secondary" />
            <Typography color="text.secondary">Abriendo Payphone...</Typography>
          </Stack>
        ) : (
          <Stack spacing={1.5}>
            {error && <Alert severity="error">{error}</Alert>}
            <Typography variant="body2" color="text.secondary">
              Tu pedido está guardado y pendiente de pago. No hace falta crearlo
              otra vez: puedes pagarlo ahora o más tarde desde Mis pedidos.
            </Typography>
            <Button
              variant="contained"
              color="secondary"
              size="large"
              onClick={onRetry}
            >
              Pagar con Payphone
            </Button>
            <Button component={RouterLink} to="/mis-pedidos" variant="outlined">
              Ver mis pedidos
            </Button>
          </Stack>
        )}
      </Paper>
    </Container>
  );
}
