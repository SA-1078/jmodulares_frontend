import { FormEvent, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Grid2 as Grid,
  MenuItem,
  Select,
  Switch,
  TextField,
} from '@mui/material';
import { createCouponApi } from '../../api/admin.api';
import { updateCouponApi } from '../../api/admin-entities.api';
import { useAdminAction } from '../../hooks/useAdminAction';
import type { Coupon } from '../../types/models';
import { getCouponExpirationDay } from '../../utils/couponExpiration';

interface Props {
  /** null para crear un cupón nuevo. */
  editing: Coupon | null;
  onClose: () => void;
  onSaved: () => void;
}

/** Se monta al abrirse, así que los campos parten siempre del cupón recibido. */
export function CouponFormDialog({ editing, onClose, onSaved }: Props) {
  const [codigo, setCodigo] = useState(editing?.codigo ?? '');
  const [tipo, setTipo] = useState<Coupon['tipo']>(
    editing?.tipo ?? 'PORCENTAJE',
  );
  const [valor, setValor] = useState(String(editing?.valor ?? 10));
  const [compraMinima, setCompraMinima] = useState(
    String(editing?.compra_minima ?? 0),
  );
  const [usosMaximos, setUsosMaximos] = useState(
    editing?.usos_maximos ? String(editing.usos_maximos) : '',
  );
  const [fechaExp, setFechaExp] = useState(
    editing?.fecha_expiracion
      ? getCouponExpirationDay(editing.fecha_expiracion)
      : '',
  );
  const [activo, setActivo] = useState(editing?.activo ?? true);
  const { error, busy, run } = useAdminAction();

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    const payload = {
      codigo: codigo.trim().toUpperCase(),
      tipo,
      valor: Number(valor),
      compra_minima: Number(compraMinima) || 0,
      usos_maximos: usosMaximos ? Number(usosMaximos) : null,
      // Solo la fecha: el backend la da por válida hasta el fin del día en Ecuador.
      fecha_expiracion: fechaExp || null,
      activo,
    };
    const saved = await run(
      () =>
        editing
          ? updateCouponApi(editing.id_cupon, payload)
          : createCouponApi(payload),
      'No se pudo guardar el cupón. Comprueba que el código no esté repetido.',
    );
    if (!saved) return;
    onSaved();
  };

  return (
    <Dialog open onClose={onClose} maxWidth="sm" fullWidth>
      <Box component="form" onSubmit={handleSave}>
        <DialogTitle>{editing ? 'Editar Cupón' : 'Nuevo Cupón'}</DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                required
                label="Código"
                slotProps={{ htmlInput: { maxLength: 50 } }}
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
        {error && <Alert severity="error">{error}</Alert>}
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={onClose}>Cancelar</Button>
          <Button type="submit" variant="contained" color="secondary" disabled={busy}>
            Guardar cupón
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
