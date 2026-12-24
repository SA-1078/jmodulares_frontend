import { useState } from 'react';
import {
  Box,
  Button,
  Chip,
  Collapse,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import PictureAsPdfOutlinedIcon from '@mui/icons-material/PictureAsPdfOutlined';
import { Link as RouterLink } from 'react-router-dom';
import { downloadInvoicePdfApi } from '../../api/orders.api';
import type { Order } from '../../types/models';
import { getOrderStatusChipColor } from '../../utils/orderStatus';
import { BankTransferDetails } from '../checkout/BankTransferDetails';

interface Props {
  order: Order;
  paying: boolean;
  onPay: () => void;
}

export function MyOrderCard({ order, paying, onPay }: Props) {
  const [showBank, setShowBank] = useState(false);
  const awaitingTransfer =
    order.metodo_pago === 'TRANSFERENCIA' && order.estado === 'PENDIENTE_PAGO';

  return (
    <Paper variant="outlined" sx={{ p: { xs: 2.25, sm: 3 } }}>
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
          {order.metodo_pago === 'PAYPHONE' &&
            order.estado === 'PENDIENTE_PAGO' && (
              <Button
                size="small"
                variant="contained"
                color="secondary"
                disabled={paying}
                onClick={onPay}
              >
                Pagar
              </Button>
            )}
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
      {awaitingTransfer && (
        <Box sx={{ mt: 2 }}>
          <Button
            size="small"
            variant="outlined"
            startIcon={<AccountBalanceOutlinedIcon />}
            aria-expanded={showBank}
            onClick={() => setShowBank((v) => !v)}
          >
            {showBank ? 'Ocultar datos de pago' : 'Ver datos para transferir'}
          </Button>
          <Collapse in={showBank} unmountOnExit>
            <Box sx={{ mt: 1.5, maxWidth: 460 }}>
              <BankTransferDetails
                codigoOrden={order.codigo_orden}
                total={order.total}
                venceEn={order.vence_en}
              />
            </Box>
          </Collapse>
        </Box>
      )}
    </Paper>
  );
}
