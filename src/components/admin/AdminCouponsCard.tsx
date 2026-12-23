import { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  IconButton,
  Paper,
  Stack,
  Switch,
  Tab,
  Tabs,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import type { Coupon } from '../../types/models';
import {
  deleteCouponApi,
  fetchCouponsApi,
} from '../../api/admin.api';
import { updateCouponApi } from '../../api/admin-entities.api';
import {
  getCouponExpirationDay,
  getCouponState,
} from '../../utils/couponExpiration';
import { useAdminAction } from '../../hooks/useAdminAction';
import { CouponFormDialog } from './CouponFormDialog';

export function AdminCouponsCard() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [tab, setTab] = useState<'todos' | 'activos' | 'pasados'>('todos');
  const [dialog, setDialog] = useState<{ coupon: Coupon | null } | null>(null);
  const { error, run, clearError } = useAdminAction();

  const load = async () => {
    setCoupons(await fetchCouponsApi().catch(() => []));
  };

  useEffect(() => {
    void load();
  }, []);

  const filtered = useMemo(
    () =>
      coupons.filter((c) => {
        const { isActiveNow } = getCouponState(c);
        if (tab === 'activos') return isActiveNow;
        if (tab === 'pasados') return !isActiveNow;
        return true;
      }),
    [coupons, tab],
  );

  const openDialog = (coupon: Coupon | null) => {
    clearError();
    setDialog({ coupon });
  };

  const toggleActive = async (c: Coupon) => {
    await run(
      () => updateCouponApi(c.id_cupon, { activo: !c.activo }),
      'No se pudo cambiar el estado del cupón.',
    );
    await load();
  };

  const handleDelete = async (c: Coupon) => {
    await run(
      () => deleteCouponApi(c.id_cupon),
      'No se pudo eliminar el cupón.',
    );
    await load();
  };

  return (
    <Paper variant="outlined" sx={{ p: 3, height: '100%' }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
        <Typography variant="h5">Cupones e Historial ({coupons.length})</Typography>
        <Button
          size="small"
          variant="contained"
          color="secondary"
          startIcon={<AddIcon />}
          onClick={() => openDialog(null)}
        >
          Nuevo cupón
        </Button>
      </Stack>

      <Tabs
        value={tab}
        onChange={(_e, val: 'todos' | 'activos' | 'pasados') => setTab(val)}
        sx={{ mb: 2, minHeight: 36 }}
      >
        <Tab value="todos" label={`Todos (${coupons.length})`} sx={{ minHeight: 36, py: 0.5 }} />
        <Tab
          value="activos"
          label={`Activos (${coupons.filter((c) => getCouponState(c).isActiveNow).length})`}
          sx={{ minHeight: 36, py: 0.5 }}
        />
        <Tab
          value="pasados"
          label={`Pasados (${coupons.filter((c) => !getCouponState(c).isActiveNow).length})`}
          sx={{ minHeight: 36, py: 0.5 }}
        />
      </Tabs>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Stack spacing={1.2}>
        {filtered.map((c) => {
          const state = getCouponState(c);
          return (
            <Stack
              key={c.id_cupon}
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              spacing={1}
              sx={{ p: 1.4, bgcolor: 'surface.soft', borderRadius: 2 }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
                  <Typography variant="body2" fontWeight={700}>
                    {c.codigo}
                  </Typography>
                  <Chip size="small" label={state.label} color={state.color} />
                </Stack>
                <Typography variant="caption" color="text.secondary" display="block">
                  {c.tipo === 'PORCENTAJE' ? `${c.valor}% OFF` : `$${Number(c.valor).toFixed(2)} OFF`}
                  {' · '}Mín: ${Number(c.compra_minima).toFixed(2)}
                  {' · '}Usos: {c.usos_actuales}
                  {c.usos_maximos ? `/${c.usos_maximos}` : ''}
                  {c.fecha_expiracion
                    ? ` · Vence: ${getCouponExpirationDay(c.fecha_expiracion).split('-').reverse().join('/')}`
                    : ''}
                </Typography>
              </Box>

              <Stack direction="row" alignItems="center" spacing={0.25}>
                <Switch
                  size="small"
                  color="secondary"
                  checked={c.activo}
                  onChange={() => void toggleActive(c)}
                />
                <IconButton size="small" onClick={() => openDialog(c)}>
                  <EditOutlinedIcon fontSize="small" />
                </IconButton>
                <IconButton
                  size="small"
                  color="error"
                  onClick={() => void handleDelete(c)}
                >
                  <DeleteOutlineIcon fontSize="small" />
                </IconButton>
              </Stack>
            </Stack>
          );
        })}
        {filtered.length === 0 && (
          <Typography variant="caption" color="text.secondary" sx={{ py: 2, textAlign: 'center' }}>
            No hay cupones en esta vista.
          </Typography>
        )}
      </Stack>

      {dialog && (
        <CouponFormDialog
          editing={dialog.coupon}
          onClose={() => setDialog(null)}
          onSaved={() => {
            setDialog(null);
            void load();
          }}
        />
      )}
    </Paper>
  );
}
