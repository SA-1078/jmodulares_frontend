import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid2 as Grid,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import PictureAsPdfOutlinedIcon from '@mui/icons-material/PictureAsPdfOutlined';
import type { Order } from '../../types/models';
import { downloadInvoicePdfApi } from '../../api/orders.api';

interface Props {
  order: Order | null;
  onClose: () => void;
}

export function OrderDetailDialog({ order, onClose }: Props) {
  if (!order) return null;

  return (
    <Dialog open={Boolean(order)} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <span>Pedido {order.codigo_orden}</span>
          <Chip label={order.estado} color="secondary" size="small" />
        </Stack>
      </DialogTitle>
      <DialogContent dividers>
        <Grid container spacing={2} sx={{ mb: 2.5 }}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant="overline" color="text.secondary">
              Cliente y Facturación
            </Typography>
            <Typography variant="body2" fontWeight={700}>
              {order.cliente_nombre}
            </Typography>
            <Typography variant="body2">
              {order.cliente_email} · {order.cliente_telefono}
            </Typography>
            {order.cliente_identificacion && (
              <Typography variant="caption" display="block" color="text.secondary">
                {order.cliente_tipo_id || 'ID'}: {order.cliente_identificacion}
                {order.cliente_razon_social ? ` — ${order.cliente_razon_social}` : ''}
              </Typography>
            )}
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant="overline" color="text.secondary">
              Entrega y Pago
            </Typography>
            <Typography variant="body2">
              <strong>Modalidad:</strong>{' '}
              {order.tipo_entrega === 'RETIRO_LOCAL' ? 'Retiro en local' : 'Envío a domicilio'}
            </Typography>
            {order.direccion_entrega && (
              <Typography variant="body2">
                {order.direccion_entrega} ({order.ciudad}, {order.provincia})
              </Typography>
            )}
            <Typography variant="body2">
              <strong>Pago:</strong> {order.metodo_pago} ·{' '}
              {new Date(order.fecha_venta).toLocaleString('es-EC')}
            </Typography>
          </Grid>
        </Grid>

        {order.notas_pedido && (
          <Box sx={{ p: 1.5, mb: 2, bgcolor: 'surface.soft', borderRadius: 2 }}>
            <Typography variant="caption" fontWeight={700} display="block">
              Notas del cliente:
            </Typography>
            <Typography variant="body2">{order.notas_pedido}</Typography>
          </Box>
        )}

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Silla</TableCell>
              <TableCell>SKU / Color</TableCell>
              <TableCell align="right">Cant.</TableCell>
              <TableCell align="right">P. Unit.</TableCell>
              <TableCell align="right">Subtotal</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {(order.detalles || []).map((d) => (
              <TableRow key={d.id_detalle}>
                <TableCell>{d.nombre_producto}</TableCell>
                <TableCell>
                  {d.sku_variante || '-'} · {d.color_seleccionado || '-'}
                </TableCell>
                <TableCell align="right">{d.cantidad}</TableCell>
                <TableCell align="right">${Number(d.precio_unitario).toFixed(2)}</TableCell>
                <TableCell align="right">${Number(d.subtotal).toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <Divider sx={{ my: 2 }} />

        <Stack spacing={0.5} alignItems="flex-end">
          <Typography variant="body2">Subtotal: ${Number(order.subtotal).toFixed(2)}</Typography>
          {Number(order.descuento) > 0 && (
            <Typography variant="body2" color="success.main">
              Descuento: -${Number(order.descuento).toFixed(2)}
            </Typography>
          )}
          <Typography variant="body2">Envío: ${Number(order.costo_envio).toFixed(2)}</Typography>
          <Typography variant="body2">IVA: ${Number(order.impuesto_iva).toFixed(2)}</Typography>
          <Typography variant="h6" fontWeight={700}>
            Total: ${Number(order.total).toFixed(2)}
          </Typography>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button
          onClick={() =>
            void downloadInvoicePdfApi(order.id_venta, order.codigo_orden)
          }
          startIcon={<PictureAsPdfOutlinedIcon />}
        >
          Comprobante PDF
        </Button>
        <Button variant="contained" onClick={onClose}>
          Cerrar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
