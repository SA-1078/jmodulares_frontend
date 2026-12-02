import { useEffect, useState } from 'react';
import {
  Button,
  Chip,
  Grid2 as Grid,
  Paper,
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
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined';
import { fetchDashboardStatsApi, fetchLowStockApi } from '../../api/admin.api';
import {
  exportSalesCsvApi,
  fetchSalesAnalyticsApi,
} from '../../api/account.api';
import type {
  DashboardStats,
  ProductVariant,
  SalesAnalytics,
} from '../../types/models';
import { AdminAnalyticsCharts } from '../../components/admin/AdminAnalyticsCharts';

function daysAgoIso(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().slice(0, 10);
}

export function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [analytics, setAnalytics] = useState<SalesAnalytics | null>(null);
  const [lowStock, setLowStock] = useState<ProductVariant[]>([]);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  useEffect(() => {
    void fetchDashboardStatsApi().then(setStats).catch(() => {});
    void fetchLowStockApi().then(setLowStock).catch(() => {});
  }, []);

  useEffect(() => {
    void fetchSalesAnalyticsApi({
      from: from || undefined,
      to: to || undefined,
    })
      .then(setAnalytics)
      .catch(() => {});
  }, [from, to]);

  const applyPreset = (days: number | null) => {
    if (days === null) {
      setFrom('');
      setTo('');
    } else {
      setFrom(daysAgoIso(days));
      setTo(new Date().toISOString().slice(0, 10));
    }
  };

  const cards = [
    {
      label: 'Ingresos periodo',
      value: `$${Number(analytics?.summary.totalRevenue ?? stats?.totalRevenue ?? 0).toFixed(2)}`,
    },
    {
      label: 'Pedidos periodo',
      value: `${analytics?.summary.confirmedOrders ?? 0} / ${analytics?.summary.totalOrders ?? stats?.totalSalesCount ?? 0}`,
    },
    {
      label: 'Ticket promedio',
      value: `$${Number(analytics?.summary.averageOrderValue ?? stats?.averageOrderValue ?? 0).toFixed(2)}`,
    },
    {
      label: 'SKUs / Stock bajo',
      value: `${stats?.totalInventoryItems ?? 0} (${stats?.lowStockItems ?? 0} alertas)`,
    },
  ];

  return (
    <Stack spacing={3.5}>
      <Stack
        direction={{ xs: 'column', lg: 'row' }}
        justifyContent="space-between"
        alignItems={{ lg: 'center' }}
        spacing={2}
      >
        <Typography variant="h3">Panel Administrativo y Reportes</Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap alignItems="center">
          <Button size="small" variant="outlined" onClick={() => applyPreset(7)}>
            7 días
          </Button>
          <Button size="small" variant="outlined" onClick={() => applyPreset(30)}>
            30 días
          </Button>
          <Button size="small" variant="outlined" onClick={() => applyPreset(null)}>
            Todo
          </Button>
          <TextField
            size="small"
            type="date"
            label="Desde"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            size="small"
            type="date"
            label="Hasta"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <Button
            variant="contained"
            color="secondary"
            startIcon={<DownloadOutlinedIcon />}
            onClick={() =>
              void exportSalesCsvApi({
                from: from || undefined,
                to: to || undefined,
              })
            }
          >
            Exportar CSV
          </Button>
        </Stack>
      </Stack>

      <Grid container spacing={2.5}>
        {cards.map((c) => (
          <Grid key={c.label} size={{ xs: 12, sm: 6, lg: 3 }}>
            <Paper variant="outlined" sx={{ p: 3 }}>
              <Typography variant="caption" color="text.secondary" fontWeight={700}>
                {c.label}
              </Typography>
              <Typography variant="h4" sx={{ mt: 1, color: 'primary.main' }}>
                {c.value}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <AdminAnalyticsCharts analytics={analytics} />

      <Paper variant="outlined" sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>
          Variantes con stock bajo
        </Typography>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>SKU</TableCell>
                <TableCell>Silla</TableCell>
                <TableCell>Color</TableCell>
                <TableCell align="right">Stock actual</TableCell>
                <TableCell align="right">Mínimo</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {lowStock.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    Todo el inventario tiene niveles saludables.
                  </TableCell>
                </TableRow>
              ) : (
                lowStock.map((v) => (
                  <TableRow key={v.id_variante}>
                    <TableCell>{v.sku}</TableCell>
                    <TableCell>{v.producto?.nombre || `Silla #${v.id_producto}`}</TableCell>
                    <TableCell>{v.color_nombre}</TableCell>
                    <TableCell align="right">
                      <Chip label={v.stock_actual} color="error" size="small" />
                    </TableCell>
                    <TableCell align="right">{v.stock_minimo_alerta}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Stack>
  );
}
