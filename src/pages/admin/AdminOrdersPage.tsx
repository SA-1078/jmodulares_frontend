import { useEffect, useMemo, useState } from 'react';
import {
  Alert,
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
  TextField,
  Typography,
} from '@mui/material';
import LinkIcon from '@mui/icons-material/Link';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined';
import type { Order } from '../../types/models';
import {
  createPayphoneLinkApi,
  fetchAdminOrdersApi,
  updateOrderStatusApi,
} from '../../api/orders.api';
import { deleteOrderApi } from '../../api/admin-entities.api';
import { exportSalesCsvApi } from '../../api/account.api';
import { OrderDetailDialog } from '../../components/admin/OrderDetailDialog';

const ORDER_STATUSES = [
  'PENDIENTE_PAGO',
  'POR_COORDINAR_WHATSAPP',
  'PAGADO',
  'EN_PREPARACION',
  'ENVIADO',
  'ENTREGADO',
  'CANCELADO',
];

export function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [statusFilter, setStatusFilter] = useState('TODOS');
  const [search, setSearch] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [selected, setSelected] = useState<Order | null>(null);
  const [notice, setNotice] = useState('');

  const load = async () => {
    const res = await fetchAdminOrdersApi(1, 100);
    setOrders(res.items);
  };

  useEffect(() => {
    void load().catch(() => {});
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== 'TODOS' && o.estado !== statusFilter) return false;
      const day = new Date(o.fecha_venta).toISOString().slice(0, 10);
      if (fromDate && day < fromDate) return false;
      if (toDate && day > toDate) return false;
      if (!q) return true;
      return (
        o.codigo_orden.toLowerCase().includes(q) ||
        o.cliente_nombre.toLowerCase().includes(q) ||
        o.cliente_email.toLowerCase().includes(q)
      );
    });
  }, [orders, statusFilter, search, fromDate, toDate]);

  const handleStatusChange = async (id: number, estado: string) => {
    await updateOrderStatusApi(id, estado);
    setNotice(`Estado actualizado a ${estado}.`);
    await load();
  };

  const handleGeneratePayphoneLink = async (order: Order) => {
    const res = await createPayphoneLinkApi({ id_venta: order.id_venta });
    await navigator.clipboard?.writeText(res.paymentUrl).catch(() => {});
    setNotice(`Link Payphone para ${order.codigo_orden}: ${res.paymentUrl}`);
  };

  const handleDelete = async (order: Order) => {
    if (!window.confirm(`¿Eliminar el pedido ${order.codigo_orden} del historial?`)) {
      return;
    }
    await deleteOrderApi(order.id_venta);
    setNotice(`Pedido ${order.codigo_orden} eliminado.`);
    await load();
  };

  return (
    <Stack spacing={3}>
      <Stack
        direction={{ xs: 'column', lg: 'row' }}
        justifyContent="space-between"
        alignItems={{ lg: 'center' }}
        spacing={2}
      >
        <Typography variant="h3">Ventas e Historial de Pedidos</Typography>
        <Button
          variant="contained"
          color="secondary"
          startIcon={<DownloadOutlinedIcon />}
          onClick={() =>
            void exportSalesCsvApi({
              from: fromDate || undefined,
              to: toDate || undefined,
              estado: statusFilter !== 'TODOS' ? statusFilter : undefined,
            })
          }
        >
          Exportar CSV (Excel)
        </Button>
      </Stack>

      <Paper variant="outlined" sx={{ p: 2 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5}>
          <TextField
            size="small"
            fullWidth
            placeholder="Buscar orden, cliente o correo..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Select
            size="small"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            sx={{ minWidth: 190 }}
          >
            <MenuItem value="TODOS">Todos los estados</MenuItem>
            {ORDER_STATUSES.map((st) => (
              <MenuItem key={st} value={st}>
                {st}
              </MenuItem>
            ))}
          </Select>
          <TextField
            size="small"
            type="date"
            label="Desde"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            size="small"
            type="date"
            label="Hasta"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
          />
        </Stack>
      </Paper>

      {notice && <Alert severity="info">{notice}</Alert>}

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
              {filtered.map((order) => (
                <TableRow key={order.id_venta}>
                  <TableCell>
                    <Typography variant="subtitle2" fontWeight={700}>
                      {order.codigo_orden}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {new Date(order.fecha_venta).toLocaleDateString('es-EC')}
                    </Typography>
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
                      onChange={(e) =>
                        void handleStatusChange(order.id_venta, e.target.value)
                      }
                    >
                      {ORDER_STATUSES.map((st) => (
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
                        onClick={() => setSelected(order)}
                      >
                        <VisibilityOutlinedIcon fontSize="small" />
                      </IconButton>
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<LinkIcon />}
                        onClick={() => void handleGeneratePayphoneLink(order)}
                      >
                        Payphone
                      </Button>
                      <IconButton
                        color="error"
                        title="Eliminar registro"
                        onClick={() => void handleDelete(order)}
                      >
                        <DeleteOutlineIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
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

      <OrderDetailDialog order={selected} onClose={() => setSelected(null)} />
    </Stack>
  );
}
