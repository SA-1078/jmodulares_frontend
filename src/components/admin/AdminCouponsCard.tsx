import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Grid2 as Grid,
  IconButton,
  MenuItem,
  Paper,
  Select,
  Stack,
  Switch,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import type { Coupon } from '../../types/models';
import {
  createCouponApi,
  deleteCouponApi,
  fetchCouponsApi,
} from '../../api/admin.api';
import { updateCouponApi } from '../../api/admin-entities.api';

function getCouponState(c: Coupon): {
  isActiveNow: boolean;
  label: string;
  color: 'success' | 'warning' | 'default' | 'error';
} {
  const expired =
    Boolean(c.fecha_expiracion) &&
    new Date(c.fecha_expiracion as string).getTime() < Date.now();
  const exhausted =
    c.usos_maximos !== null &&
    c.usos_maximos !== undefined &&
    c.usos_actuales >= c.usos_maximos;

  if (!c.activo) return { isActiveNow: false, label: 'Inactivo', color: 'default' };
  if (expired) return { isActiveNow: false, label: 'Expirado', color: 'error' };
  if (exhausted) return { isActiveNow: false, label: 'Agotado', color: 'warning' };
  return { isActiveNow: true, label: 'Activo', color: 'success' };
}

export function AdminCouponsCard() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [tab, setTab] = useState<'todos' | 'activos' | 'pasados'>('todos');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Coupon | null>(null);

  const [codigo, setCodigo] = useState('');
  const [tipo, setTipo] = useState<'PORCENTAJE' | 'MONTO_FIJO'>('PORCENTAJE');
  const [valor, setValor] = useState('10');
  const [compraMinima, setCompraMinima] = useState('0');
  const [usosMaximos, setUsosMaximos] = useState('');
  const [fechaExp, setFechaExp] = useState('');
  const [activo, setActivo] = useState(true);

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
    setEditing(coupon);
    if (coupon) {
      setCodigo(coupon.codigo);
      setTipo(coupon.tipo);
      setValor(String(coupon.valor));
      setCompraMinima(String(coupon.compra_minima ?? 0));
      setUsosMaximos(coupon.usos_maximos ? String(coupon.usos_maximos) : '');
      setFechaExp(
        coupon.fecha_expiracion ? coupon.fecha_expiracion.slice(0, 10) : '',
      );
      setActivo(coupon.activo);
    } else {
      setCodigo('');
      setTipo('PORCENTAJE');
      setValor('10');
      setCompraMinima('0');
      setUsosMaximos('');
      setFechaExp('');
      setActivo(true);
    }
    setOpen(true);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    const payload = {
      codigo: codigo.trim().toUpperCase(),
      tipo,
      valor: Number(valor),
      compra_minima: Number(compraMinima) || 0,
      usos_maximos: usosMaximos ? Number(usosMaximos) : null,
      fecha_expiracion: fechaExp ? new Date(`${fechaExp}T23:59:59Z`).toISOString() : null,
      activo,
    };
    if (editing) {
      await updateCouponApi(editing.id_cupon, payload);
    } else {
      await createCouponApi(payload);
    }
    setOpen(false);
    await load();
  };

  const toggleActive = async (c: Coupon) => {
    await updateCouponApi(c.id_cupon, { activo: !c.activo });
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
              sx={{ p: 1.4, bgcolor: '#FAF5EC', borderRadius: 2 }}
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
                    ? ` · Vence: ${new Date(c.fecha_expiracion).toLocaleDateString('es-EC')}`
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
                  onClick={() => void deleteCouponApi(c.id_cupon).then(load)}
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

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <Box component="form" onSubmit={handleSave}>
          <DialogTitle>{editing ? 'Editar Cupón' : 'Nuevo Cupón'}</DialogTitle>
          <DialogContent dividers>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  required
                  label="Código"
                  value={codigo}
                  onChange={(e) => setCodigo(e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 6, sm: 3 }}>
                <Select
                  fullWidth
                  value={tipo}
                  onChange={(e) =>
                    setTipo(e.target.value as 'PORCENTAJE' | 'MONTO_FIJO')
                  }
                >
                  <MenuItem value="PORCENTAJE">%</MenuItem>
                  <MenuItem value="MONTO_FIJO">$</MenuItem>
                </Select>
              </Grid>
              <Grid size={{ xs: 6, sm: 3 }}>
                <TextField
                  fullWidth
                  required
                  type="number"
                  label="Valor"
                  value={valor}
                  onChange={(e) => setValor(e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 6, sm: 4 }}>
                <TextField
                  fullWidth
                  type="number"
                  label="Compra mínima ($)"
                  value={compraMinima}
                  onChange={(e) => setCompraMinima(e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 6, sm: 4 }}>
                <TextField
                  fullWidth
                  type="number"
                  label="Usos máx. (vacío = ∞)"
                  value={usosMaximos}
                  onChange={(e) => setUsosMaximos(e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  fullWidth
                  type="date"
                  label="Expiración"
                  value={fechaExp}
                  onChange={(e) => setFechaExp(e.target.value)}
                  slotProps={{ inputLabel: { shrink: true } }}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={activo}
                      onChange={(e) => setActivo(e.target.checked)}
                      color="secondary"
                    />
                  }
                  label="Cupón activo"
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setOpen(false)}>Cancelar</Button>
            <Button type="submit" variant="contained" color="secondary">
              Guardar cupón
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Paper>
  );
}
