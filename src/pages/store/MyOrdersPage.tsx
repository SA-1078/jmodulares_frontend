import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { fetchMyOrdersApi } from '../../api/orders.api';
import { MyOrderCard } from '../../components/orders/MyOrderCard';
import type { Order } from '../../types/models';
import { usePayphonePayment } from '../../hooks/usePayphonePayment';

export function MyOrdersPage() {
  const { user, loading: authLoading, logout } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState('');
  const { paying, payError, pay } = usePayphonePayment();

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate('/login');
      return;
    }
    void fetchMyOrdersApi()
      .then(setOrders)
      .catch(() => setError('No se pudo cargar tu historial de pedidos.'));
  }, [user, authLoading, navigate]);

  if (authLoading) {
    return (
      <Container maxWidth="md" sx={{ py: 10, textAlign: 'center' }}>
        <CircularProgress color="secondary" />
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, sm: 6 } }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Box>
          <Typography variant="h3">Mis pedidos</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ wordBreak: 'break-word' }}>
            Hola, {user?.nombre} ({user?.email})
          </Typography>
        </Box>
        <Button
          variant="outlined"
          onClick={() => {
            logout();
            navigate('/');
          }}
        >
          Cerrar sesión
        </Button>
      </Stack>

      {error && <Alert severity="warning" sx={{ mb: 2 }}>{error}</Alert>}
      {payError && <Alert severity="error" sx={{ mb: 2 }}>{payError}</Alert>}

      {orders.length === 0 ? (
        <Paper variant="outlined" sx={{ p: { xs: 3, sm: 4 }, textAlign: 'center' }}>
          <Typography variant="h6" sx={{ mb: 1.5 }}>
            Aún no tienes compras registradas en tu cuenta
          </Typography>
          <Button component={RouterLink} to="/tienda" variant="contained" color="secondary">
            Ir al catálogo
          </Button>
        </Paper>
      ) : (
        <Stack spacing={2}>
          {orders.map((order) => (
            <MyOrderCard
              key={order.id_venta}
              order={order}
              paying={paying}
              onPay={() => void pay(order.id_venta)}
            />
          ))}
        </Stack>
      )}
    </Container>
  );
}
