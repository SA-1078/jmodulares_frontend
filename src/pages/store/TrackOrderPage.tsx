import { FormEvent, useCallback, useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  Divider,
  Paper,
  Stack,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import PictureAsPdfOutlinedIcon from '@mui/icons-material/PictureAsPdfOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { Link as RouterLink, useSearchParams } from 'react-router-dom';
import {
  downloadInvoicePdfApi,
  fetchMyOrdersApi,
  trackOrderApi,
} from '../../api/orders.api';
import type { Order } from '../../types/models';
import { SeoHead } from '../../components/seo/SeoHead';
import { getApiErrorMessage } from '../../api/http';
import { useAuth } from '../../context/AuthContext';
import { getOrderStatusChipColor } from '../../utils/orderStatus';

const DELIVERY_STEPS = [
  { key: 'PENDIENTE_PAGO', label: 'Registrado' },
  { key: 'PAGADO', label: 'Pagado' },
  { key: 'EN_PREPARACION', label: 'Preparación' },
  { key: 'ENVIADO', label: 'Enviado' },
  { key: 'ENTREGADO', label: 'Entregado' },
];

const PICKUP_STEPS = [
  { key: 'PENDIENTE_PAGO', label: 'Registrado' },
  { key: 'PAGADO', label: 'Pagado' },
  { key: 'EN_PREPARACION', label: 'Preparación' },
  { key: 'ENTREGADO', label: 'Entregado' },
];

function getActiveStep(estado: string, isPickup: boolean): number {
  if (estado === 'POR_COORDINAR_WHATSAPP') return 0;
  const steps = isPickup ? PICKUP_STEPS : DELIVERY_STEPS;
  const idx = steps.findIndex((s) => s.key === estado);
  return idx >= 0 ? idx : 0;
}

export function TrackOrderPage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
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
              placeholder="JM-2026-000000"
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

      {order && (
        <Paper variant="outlined" sx={{ p: { xs: 2.25, sm: 4 } }}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            alignItems={{ sm: 'center' }}
            spacing={1.5}
            sx={{ mb: 3 }}
          >
            <Box>
              <Typography variant="h5" fontWeight={700} sx={{ fontSize: { xs: '1.25rem', sm: '1.5rem' } }}>
                Orden {order.codigo_orden}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {new Date(order.fecha_venta).toLocaleString('es-EC')} ·{' '}
                {order.tipo_entrega === 'RETIRO_LOCAL'
                  ? 'Retiro en tienda'
                  : `Envío a ${order.ciudad || ''}`}
              </Typography>
            </Box>
            <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
              <Chip
                label={order.estado}
                color={getOrderStatusChipColor(order.estado)}
              />
              <Button
                size="small"
                variant="outlined"
                startIcon={<PictureAsPdfOutlinedIcon />}
                onClick={() =>
                  void downloadInvoicePdfApi(order.id_venta, order.codigo_orden)
                }
              >
                PDF
              </Button>
            </Stack>
          </Stack>

          {order.estado === 'CANCELADO' ? (
            <Alert severity="error" sx={{ my: 2 }}>
              Este pedido fue cancelado antes de completarse el pago.
            </Alert>
          ) : order.estado === 'REEMBOLSADO' ? (
            <Alert severity="warning" sx={{ my: 2 }}>
              Este pedido fue reembolsado. Si necesitas asistencia adicional, contáctanos por WhatsApp.
            </Alert>
          ) : (
            <Stepper
              activeStep={getActiveStep(
                order.estado,
                order.tipo_entrega === 'RETIRO_LOCAL',
              )}
              orientation={isMobile ? 'vertical' : 'horizontal'}
              alternativeLabel={!isMobile}
              sx={{ my: { xs: 2, sm: 3 } }}
            >
              {(order.tipo_entrega === 'RETIRO_LOCAL'
                ? PICKUP_STEPS
                : DELIVERY_STEPS
              ).map((step) => (
                <Step key={step.key}>
                  <StepLabel>{step.label}</StepLabel>
                </Step>
              ))}
            </Stepper>
          )}

          <Divider sx={{ my: 2.5 }} />

          <Stack spacing={1.2}>
            {order.detalles?.map((d) => (
              <Stack
                key={d.id_detalle}
                direction="row"
                justifyContent="space-between"
                alignItems="flex-start"
                spacing={2}
              >
                <Typography variant="body2" sx={{ minWidth: 0 }}>
                  {d.cantidad}x {d.nombre_producto}{' '}
                  {d.color_seleccionado ? `(${d.color_seleccionado})` : ''}
                </Typography>
                <Typography variant="body2" fontWeight={700} sx={{ flexShrink: 0 }}>
                  ${Number(d.subtotal).toFixed(2)}
                </Typography>
              </Stack>
            ))}
          </Stack>

          <Divider sx={{ my: 2 }} />
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="subtitle1" fontWeight={700}>
              Total
            </Typography>
            <Typography variant="h6" color="primary.main" fontWeight={800}>
              ${Number(order.total).toFixed(2)}
            </Typography>
          </Stack>
        </Paper>
      )}
    </Container>
  );
}
