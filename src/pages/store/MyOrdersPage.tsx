import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import PictureAsPdfOutlinedIcon from '@mui/icons-material/PictureAsPdfOutlined';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  downloadInvoicePdfApi,
  fetchMyOrdersApi,
} from '../../api/orders.api';
import type { Order } from '../../types/models';
import { getOrderStatusChipColor } from '../../utils/orderStatus';

export function MyOrdersPage() {
  const { user, loading: authLoading, logout } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState('');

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
            <Paper key={order.id_venta} variant="outlined" sx={{ p: { xs: 2.25, sm: 3 } }}>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                justifyContent="space-between"
                alignItems={{ sm: 'center' }}
                spacing={1.25}
                sx={{ mb: 1.5 }}
              >
                <Typography variant="h6" fontWeight={700}>
                  {order.codigo_orden}
                </Typography>
                <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
                  <Chip
                    label={order.estado}
                    color={getOrderStatusChipColor(order.estado)}
                    size="small"
                  />
                  <Button
                    size="small"
                    variant="outlined"
                    component={RouterLink}
                    to={`/rastrear?codigo=${order.codigo_orden}`}
                    startIcon={<LocalShippingOutlinedIcon />}
                  >
                    Rastrear
                  </Button>
                  <Button
                    size="small"
                    variant="text"
                    startIcon={<PictureAsPdfOutlinedIcon />}
                    onClick={() =>
                      void downloadInvoicePdfApi(order.id_venta, order.codigo_orden)
                    }
                  >
                    PDF
                  </Button>
                </Stack>
              </Stack>
              <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1.5 }}>
                {new Date(order.fecha_venta).toLocaleDateString('es-EC')} · Pago:{' '}
                {order.metodo_pago} · Total: ${Number(order.total).toFixed(2)}
              </Typography>
              {order.detalles?.map((d) => (
                <Typography key={d.id_detalle} variant="body2">
                  • {d.cantidad}x {d.nombre_producto}{' '}
                  {d.color_seleccionado ? `(${d.color_seleccionado})` : ''} — $
                  {Number(d.subtotal).toFixed(2)}
                </Typography>
              ))}
            </Paper>
          ))}
        </Stack>
      )}
    </Container>
  );
}
