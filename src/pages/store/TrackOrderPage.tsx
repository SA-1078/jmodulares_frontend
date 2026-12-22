import { FormEvent, useCallback, useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { Link as RouterLink, useSearchParams } from 'react-router-dom';
import {
  fetchMyOrdersApi,
  trackOrderApi,
} from '../../api/orders.api';
import type { Order } from '../../types/models';
import { SeoHead } from '../../components/seo/SeoHead';
import { getApiErrorMessage } from '../../api/http';
import { useAuth } from '../../context/AuthContext';
import { OrderTrackingCard } from '../../components/orders/OrderTrackingCard';

export function TrackOrderPage() {
  const { user, loading: authLoading } = useAuth();
  const [searchParams] = useSearchParams();
  const [codigo, setCodigo] = useState(searchParams.get('codigo') || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [order, setOrder] = useState<Order | null>(null);
  const [myOrders, setMyOrders] = useState<Order[]>([]);

  const lookupOrder = useCallback(async (orderCode: string) => {
    const clean = orderCode.trim();
    if (!clean) return;
    setLoading(true);
    setError('');
    setOrder(null);
    try {
      const data = await trackOrderApi(clean);
      setOrder(data);
    } catch (err: unknown) {
      setError(
        getApiErrorMessage(
          err,
          'No encontramos ese código de pedido dentro de tu cuenta.',
        ),
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!user) return;
    void fetchMyOrdersApi().then(setMyOrders).catch(() => {});
    const initialCode = searchParams.get('codigo');
    if (initialCode) {
      setCodigo(initialCode);
      void lookupOrder(initialCode);
    }
  }, [user, searchParams, lookupOrder]);

  const handleTrack = async (e: FormEvent) => {
    e.preventDefault();
    await lookupOrder(codigo);
  };

  if (authLoading) {
    return (
      <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
        <CircularProgress color="secondary" />
      </Container>
    );
  }

  if (!user) {
    return (
      <Container maxWidth="sm" sx={{ py: { xs: 5, sm: 10 } }}>
        <SeoHead
          title="Rastrear Pedido | JModulares"
          description="Inicia sesión para consultar el estado de tus pedidos en JModulares."
        />
        <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 4 }, textAlign: 'center' }}>
          <LockOutlinedIcon sx={{ fontSize: 40, color: 'secondary.main', mb: 1 }} />
          <Typography variant="h4" sx={{ mb: 1.5 }}>
            Inicia sesión para rastrear tu pedido
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Por tu privacidad y seguridad, solo puedes consultar el seguimiento de los pedidos vinculados a tu cuenta.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} justifyContent="center">
            <Button
              component={RouterLink}
              to="/login"
              variant="contained"
              color="secondary"
            >
              Iniciar sesión
            </Button>
            <Button
              component={RouterLink}
              to="/login?modo=registro"
              variant="outlined"
            >
              Registrarse
            </Button>
          </Stack>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, sm: 6 } }}>
      <SeoHead
        title="Rastrear Pedido | JModulares"
        description="Consulta el estado de tus pedidos en JModulares."
      />

      <Typography
        variant="h2"
        sx={{ textAlign: 'center', mb: 1, fontSize: { xs: '1.9rem', sm: '2.5rem' } }}
      >
        Rastrear mis pedidos
      </Typography>
      <Typography
        variant="body1"
        color="text.secondary"
        sx={{ textAlign: 'center', mb: { xs: 3, sm: 4 }, wordBreak: 'break-word' }}
      >
        Ingresa tu código de orden o selecciona cualquiera de tus compras registradas en <strong>{user.email}</strong>.
      </Typography>

      <Paper variant="outlined" sx={{ p: { xs: 2.25, sm: 3.5 }, mb: 3 }}>
        <Box component="form" onSubmit={handleTrack}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              label="Código de orden"
              placeholder="JM-2026-3NBQ94"
              required
              fullWidth
              value={codigo}
              onChange={(e) => setCodigo(e.target.value)}
            />
            <Button
              type="submit"
              variant="contained"
              color="secondary"
              disabled={loading}
              startIcon={<SearchIcon />}
              sx={{ minWidth: { xs: '100%', sm: 160 } }}
            >
              Consultar
            </Button>
          </Stack>
        </Box>

        {myOrders.length > 0 && (
          <Box sx={{ mt: 2.5 }}>
            <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1 }}>
              Tus pedidos recientes:
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {myOrders.slice(0, 8).map((o) => (
                <Chip
                  key={o.id_venta}
                  label={`${o.codigo_orden} (${o.estado})`}
                  clickable
                  color={order?.codigo_orden === o.codigo_orden ? 'secondary' : 'default'}
                  onClick={() => {
                    setCodigo(o.codigo_orden);
                    void lookupOrder(o.codigo_orden);
                  }}
                />
              ))}
            </Stack>
          </Box>
        )}
      </Paper>

      {error && <Alert severity="warning" sx={{ mb: 3 }}>{error}</Alert>}

      {order && <OrderTrackingCard order={order} />}
    </Container>
  );
}
