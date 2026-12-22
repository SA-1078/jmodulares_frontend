import {
  Alert,
  Box,
  Button,
  Chip,
  Divider,
  Paper,
  Stack,
  Step,
  StepLabel,
  Stepper,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import PictureAsPdfOutlinedIcon from '@mui/icons-material/PictureAsPdfOutlined';
import { downloadInvoicePdfApi } from '../../api/orders.api';
import type { Order } from '../../types/models';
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

export function OrderTrackingCard({ order }: { order: Order }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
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
  );
}
