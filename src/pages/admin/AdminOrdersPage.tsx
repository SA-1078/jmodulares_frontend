import { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Button,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined';
import type { Order } from '../../types/models';
import {
  createPayphoneLinkApi,
  fetchAdminOrdersApi,
  updateOrderStatusApi,
} from '../../api/orders.api';
import { deleteOrderApi } from '../../api/admin-entities.api';
import { exportSalesCsvApi } from '../../api/account.api';
import { getApiErrorMessage } from '../../api/http';
import { OrderDetailDialog } from '../../components/admin/OrderDetailDialog';
import { OrderStatusActionDialog } from '../../components/admin/OrderStatusActionDialog';
import { AdminOrdersTable } from '../../components/admin/AdminOrdersTable';
import {
  ALL_ORDER_STATUSES,
  isDeletableOrderStatus,
  requiresTransitionReason,
} from '../../utils/orderStatus';
import { toEcuadorDay } from '../../utils/ecuadorDate';

export function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [statusFilter, setStatusFilter] = useState('TODOS');
  const [search, setSearch] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [selected, setSelected] = useState<Order | null>(null);
  const [pendingAction, setPendingAction] = useState<{
    order: Order;
    targetStatus: 'CANCELADO' | 'REEMBOLSADO';
  } | null>(null);
  const [submittingAction, setSubmittingAction] = useState(false);
  const [notice, setNotice] = useState<{
    severity: 'info' | 'error';
    text: string;
  } | null>(null);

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
      const day = toEcuadorDay(o.fecha_venta);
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

  const handleStatusChange = async (order: Order, nextStatus: string) => {
    if (nextStatus === order.estado) return;
    if (requiresTransitionReason(nextStatus)) {
      setPendingAction({
        order,
        targetStatus: nextStatus as 'CANCELADO' | 'REEMBOLSADO',
      });
      return;
    }
    try {
      await updateOrderStatusApi(order.id_venta, nextStatus);
      setNotice({
        severity: 'info',
        text: `Orden ${order.codigo_orden} actualizada a ${nextStatus}.`,
      });
      await load();
    } catch (err: unknown) {
      setNotice({
        severity: 'error',
        text: getApiErrorMessage(err, 'Transición de estado no permitida.'),
      });
    }
  };

  const handleConfirmReasonAction = async (payload: {
    motivo_cambio: string;
    restaurar_stock?: boolean;
  }) => {
    if (!pendingAction) return;
    setSubmittingAction(true);
    try {
      await updateOrderStatusApi(
        pendingAction.order.id_venta,
        pendingAction.targetStatus,
        payload,
      );
      setNotice({
        severity: 'info',
        text: `Orden ${pendingAction.order.codigo_orden} marcada como ${pendingAction.targetStatus}.`,
      });
      setPendingAction(null);
      await load();
    } catch (err: unknown) {
      setNotice({
        severity: 'error',
        text: getApiErrorMessage(err, 'No se pudo actualizar el estado.'),
      });
    } finally {
      setSubmittingAction(false);
    }
  };

  const handleGeneratePayphoneLink = async (order: Order) => {
    try {
      const res = await createPayphoneLinkApi({ id_venta: order.id_venta });
      await navigator.clipboard?.writeText(res.paymentUrl).catch(() => {});
      setNotice({
        severity: 'info',
        text: `Link Payphone para ${order.codigo_orden}: ${res.paymentUrl}`,
      });
    } catch (err: unknown) {
      setNotice({
        severity: 'error',
        text: getApiErrorMessage(err, 'No se pudo generar el link de Payphone.'),
      });
    }
  };

  const handleDelete = async (order: Order) => {
    if (!isDeletableOrderStatus(order.estado)) return;
    if (!window.confirm(`¿Eliminar el pedido ${order.codigo_orden} del historial?`)) {
      return;
    }
    try {
      await deleteOrderApi(order.id_venta);
      setNotice({
        severity: 'info',
        text: `Pedido ${order.codigo_orden} eliminado.`,
      });
      await load();
    } catch (err: unknown) {
      setNotice({
        severity: 'error',
        text: getApiErrorMessage(err, 'No se pudo eliminar el pedido.'),
      });
    }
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
            sx={{ minWidth: { xs: '100%', md: 190 } }}
          >
            <MenuItem value="TODOS">Todos los estados</MenuItem>
            {ALL_ORDER_STATUSES.map((st) => (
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

      {notice && (
        <Alert severity={notice.severity} onClose={() => setNotice(null)}>
          {notice.text}
        </Alert>
      )}

      <AdminOrdersTable
        orders={filtered}
        onStatusChange={(order, next) => void handleStatusChange(order, next)}
        onSelectOrder={setSelected}
        onGeneratePayphoneLink={(order) => void handleGeneratePayphoneLink(order)}
        onDeleteOrder={(order) => void handleDelete(order)}
      />

      <OrderDetailDialog order={selected} onClose={() => setSelected(null)} />
      <OrderStatusActionDialog
        order={pendingAction?.order || null}
        targetStatus={pendingAction?.targetStatus || null}
        submitting={submittingAction}
        onClose={() => setPendingAction(null)}
        onConfirm={handleConfirmReasonAction}
      />
    </Stack>
  );
}
