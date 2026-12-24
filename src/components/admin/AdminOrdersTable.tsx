import {
  Button,
  IconButton,
  MenuItem,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import LinkIcon from '@mui/icons-material/Link';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { formatDeadline } from '../../utils/ecuadorDate';
import type { Order } from '../../types/models';
import {
  getAllowedNextStatuses,
  isDeletableOrderStatus,
  isPayableOrderStatus,
} from '../../utils/orderStatus';

interface AdminOrdersTableProps {
  orders: Order[];
  onStatusChange: (order: Order, nextStatus: string) => void;
  onSelectOrder: (order: Order) => void;
  onGeneratePayphoneLink: (order: Order) => void;
  onDeleteOrder: (order: Order) => void;
}

export function AdminOrdersTable({
  orders,
  onStatusChange,
  onSelectOrder,
  onGeneratePayphoneLink,
  onDeleteOrder,
}: AdminOrdersTableProps) {
  return (
    <Paper variant="outlined">
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Orden</TableCell>
              <TableCell>Cliente</TableCell>
              <TableCell>Entrega / Pago</TableCell>
              <TableCell align="right">Total</TableCell>
              <TableCell>Estado</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((order) => {
              const nextStatuses = getAllowedNextStatuses(
                order.estado,
                order.tipo_entrega,
              );
              const statusOptions = [order.estado, ...nextStatuses];
              const canPay = isPayableOrderStatus(order.estado);
              const canDelete = isDeletableOrderStatus(order.estado);

              return (
                <TableRow key={order.id_venta}>
                  <TableCell>
                    <Typography variant="subtitle2" fontWeight={700}>
                      {order.codigo_orden}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {new Date(order.fecha_venta).toLocaleDateString('es-EC')}
                    </Typography>
                    {order.vence_en && (
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        display="block"
                      >
                        Se cancela: {formatDeadline(order.vence_en)}
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight={600}>
                      {order.cliente_nombre}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {order.cliente_telefono} · {order.cliente_email}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="caption" display="block">
                      {order.tipo_entrega === 'RETIRO_LOCAL'
                        ? 'Retiro en tienda'
                        : `Envío (${order.ciudad || ''})`}
                    </Typography>
                    <Typography variant="caption" fontWeight={700}>
                      {order.metodo_pago}
                    </Typography>
                  </TableCell>
                  <TableCell align="right">
                    <strong>${Number(order.total).toFixed(2)}</strong>
                  </TableCell>
                  <TableCell>
                    <Select
                      size="small"
                      value={order.estado}
                      disabled={nextStatuses.length === 0}
                      onChange={(e) => onStatusChange(order, e.target.value)}
                    >
                      {statusOptions.map((st) => (
                        <MenuItem key={st} value={st}>
                          {st}
                        </MenuItem>
                      ))}
                    </Select>
                  </TableCell>
                  <TableCell align="right">
                    <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                      <IconButton
                        title="Ver detalle completo"
                        onClick={() => onSelectOrder(order)}
                      >
                        <VisibilityOutlinedIcon fontSize="small" />
                      </IconButton>
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<LinkIcon />}
                        disabled={!canPay}
                        onClick={() => onGeneratePayphoneLink(order)}
                      >
                        Payphone
                      </Button>
                      <IconButton
                        color="error"
                        disabled={!canDelete}
                        title={
                          canDelete
                            ? 'Eliminar registro'
                            : 'No se pueden eliminar pedidos pagados o reembolsados'
                        }
                        onClick={() => onDeleteOrder(order)}
                      >
                        <DeleteOutlineIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              );
            })}
            {orders.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No hay pedidos registrados que coincidan con el filtro.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
