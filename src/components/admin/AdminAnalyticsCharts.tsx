import {
  Box,
  Chip,
  Grid2 as Grid,
  LinearProgress,
  Paper,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
import type { SalesAnalytics } from '../../types/models';

interface Props {
  analytics: SalesAnalytics | null;
}

const PAYMENT_COLORS: Record<string, string> = {
  PAYPHONE: '#D96B43',
  WHATSAPP: '#25A35A',
  TRANSFERENCIA: 'surface.chartTransfer',
};

export function AdminAnalyticsCharts({ analytics }: Props) {
  const periods = analytics?.revenueByPeriod || [];
  const topProducts = analytics?.topProducts || [];
  const byPayment = analytics?.byPaymentMethod || [];
  const byStatus = analytics?.byStatus || [];

  const maxPeriodRevenue = Math.max(
    ...periods.map((p) => p.ingresos),
    1,
  );
  const maxProductUnits = Math.max(
    ...topProducts.map((p) => p.unidades),
    1,
  );
  const totalPaymentRevenue = Math.max(
    byPayment.reduce((acc, item) => acc + item.ingresos, 0),
    1,
  );

  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, lg: 7 }}>
        <Paper variant="outlined" sx={{ p: 3, height: '100%' }}>
          <Typography variant="h5" sx={{ mb: 0.5 }}>
            Ingresos confirmados por fecha
          </Typography>
          <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 2.5 }}>
            Pedidos pagados, en preparación, enviados o entregados dentro del periodo seleccionado.
          </Typography>

          {periods.length === 0 ? (
            <Box
              sx={{
                py: 6,
                textAlign: 'center',
                bgcolor: 'surface.soft',
                borderRadius: 2,
              }}
            >
              <Typography variant="body2" color="text.secondary">
                Aún no hay ventas confirmadas en el rango de fechas seleccionado.
              </Typography>
            </Box>
          ) : (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'flex-end',
                gap: 1.5,
                height: 220,
                pt: 3,
                px: 1,
                overflowX: 'auto',
                borderBottom: '1px solid var(--mui-palette-divider)',
              }}
            >
              {periods.map((p) => {
                const pct = Math.max((p.ingresos / maxPeriodRevenue) * 100, 6);
                return (
                  <Tooltip
                    key={p.fecha}
                    title={`${p.fecha}: $${p.ingresos.toFixed(2)} (${p.pedidos} pedido${p.pedidos === 1 ? '' : 's'})`}
                  >
                    <Stack
                      alignItems="center"
                      justifyContent="flex-end"
                      sx={{
                        flex: '1 0 46px',
                        maxWidth: 72,
                        height: '100%',
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{ fontSize: '0.68rem', fontWeight: 700, mb: 0.5 }}
                      >
                        ${p.ingresos.toFixed(0)}
                      </Typography>
                      <Box
                        sx={{
                          width: '100%',
                          height: `${pct}%`,
                          bgcolor: '#D96B43',
                          borderRadius: '8px 8px 0 0',
                          transition: 'height 0.3s ease, background-color 0.2s ease',
                          '&:hover': { bgcolor: 'primary.main' },
                        }}
                      />
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ fontSize: '0.66rem', mt: 0.75 }}
                      >
                        {p.fecha.slice(5)}
                      </Typography>
                    </Stack>
                  </Tooltip>
                );
              })}
            </Box>
          )}
        </Paper>
      </Grid>

      <Grid size={{ xs: 12, lg: 5 }}>
        <Paper variant="outlined" sx={{ p: 3, height: '100%' }}>
          <Typography variant="h5" sx={{ mb: 2 }}>
            Top 5 sillas más vendidas
          </Typography>
          {topProducts.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              Sin ventas registradas en este periodo.
            </Typography>
          ) : (
            <Stack spacing={2}>
              {topProducts.map((prod) => (
                <Box key={prod.nombre}>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                    <Typography variant="body2" fontWeight={600} noWrap sx={{ maxWidth: '65%' }}>
                      {prod.nombre}
                    </Typography>
                    <Typography variant="caption" fontWeight={700}>
                      {prod.unidades} uds · ${prod.ingresos.toFixed(2)}
                    </Typography>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={(prod.unidades / maxProductUnits) * 100}
                    color="secondary"
                    sx={{ height: 8, borderRadius: 99, bgcolor: 'surface.tint' }}
                  />
                </Box>
              ))}
            </Stack>
          )}
        </Paper>
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <Paper variant="outlined" sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Desglose por método de pago
          </Typography>
          {byPayment.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              Sin pagos confirmados en este periodo.
            </Typography>
          ) : (
            <Stack spacing={1.75}>
              {byPayment.map((item) => {
                const share = Math.round(
                  (item.ingresos / totalPaymentRevenue) * 100,
                );
                return (
                  <Box key={item.metodo}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                      <Typography variant="body2" fontWeight={700}>
                        {item.metodo}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {item.pedidos} pedidos · ${item.ingresos.toFixed(2)} ({share}%)
                      </Typography>
                    </Stack>
                    <Box sx={{ height: 8, bgcolor: 'surface.tint', borderRadius: 99, overflow: 'hidden' }}>
                      <Box
                        sx={{
                          width: `${share}%`,
                          height: '100%',
                          bgcolor: PAYMENT_COLORS[item.metodo] || 'primary.main',
                        }}
                      />
                    </Box>
                  </Box>
                );
              })}
            </Stack>
          )}
        </Paper>
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <Paper variant="outlined" sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Pedidos por estado
          </Typography>
          {byStatus.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              No hay pedidos en este rango.
            </Typography>
          ) : (
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {byStatus.map((s) => (
                <Chip
                  key={s.estado}
                  label={`${s.estado}: ${s.total}`}
                  color={
                    s.estado === 'CANCELADO'
                      ? 'error'
                      : ['PAGADO', 'ENTREGADO'].includes(s.estado)
                        ? 'success'
                        : 'default'
                  }
                  variant="outlined"
                />
              ))}
            </Stack>
          )}
        </Paper>
      </Grid>
    </Grid>
  );
}
