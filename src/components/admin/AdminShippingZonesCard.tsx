import { FormEvent, useEffect, useState } from 'react';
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
  Paper,
  Stack,
  Switch,
  TextField,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import type { ShippingZone } from '../../types/models';
import {
  createShippingZoneApi,
  deleteShippingZoneApi,
} from '../../api/admin.api';
import {
  fetchAllShippingZonesApi,
  updateShippingZoneApi,
} from '../../api/admin-entities.api';

export function AdminShippingZonesCard() {
  const [zones, setZones] = useState<ShippingZone[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<ShippingZone | null>(null);
  const [provincia, setProvincia] = useState('');
  const [ciudad, setCiudad] = useState('');
  const [tarifa, setTarifa] = useState('10');
  const [recargoKg, setRecargoKg] = useState('0');
  const [dias, setDias] = useState('24 a 48 horas');
  const [activo, setActivo] = useState(true);

  const load = async () => {
    setZones(await fetchAllShippingZonesApi());
  };

  useEffect(() => {
    void load().catch(() => {});
  }, []);

  const openDialog = (zone: ShippingZone | null) => {
    setEditing(zone);
    if (zone) {
      setProvincia(zone.provincia);
      setCiudad(zone.ciudad);
      setTarifa(String(zone.tarifa_base));
      setRecargoKg(String(zone.recargo_por_kg ?? 0));
      setDias(zone.dias_entrega_estimados || '24 a 48 horas');
      setActivo(zone.activo);
    } else {
      setProvincia('');
      setCiudad('');
      setTarifa('10');
      setRecargoKg('0');
      setDias('24 a 48 horas');
      setActivo(true);
    }
    setOpen(true);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    const payload = {
      provincia,
      ciudad,
      tarifa_base: Number(tarifa),
      recargo_por_kg: Number(recargoKg) || 0,
      dias_entrega_estimados: dias,
      activo,
    };
    if (editing) {
      await updateShippingZoneApi(editing.id_zona, payload);
    } else {
      await createShippingZoneApi(payload);
    }
    setOpen(false);
    await load();
  };

  const toggleActive = async (z: ShippingZone) => {
    await updateShippingZoneApi(z.id_zona, { activo: !z.activo });
    await load();
  };

  return (
    <Paper variant="outlined" sx={{ p: 3, height: '100%' }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h5">Zonas de envío ({zones.length})</Typography>
        <Button
          size="small"
          variant="contained"
          color="secondary"
          startIcon={<AddIcon />}
          onClick={() => openDialog(null)}
        >
          Nueva zona
        </Button>
      </Stack>

      <Stack spacing={1.2}>
        {zones.map((z) => (
          <Stack
            key={z.id_zona}
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            spacing={1}
            sx={{ p: 1.4, bgcolor: '#FAF5EC', borderRadius: 2 }}
          >
            <Box sx={{ minWidth: 0 }}>
              <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
                <Typography variant="body2" fontWeight={700}>
                  {z.ciudad} ({z.provincia})
                </Typography>
                <Chip
                  size="small"
                  label={z.activo ? 'Activa' : 'Inactiva'}
                  color={z.activo ? 'success' : 'default'}
                />
              </Stack>
              <Typography variant="caption" color="text.secondary">
                Base: ${Number(z.tarifa_base).toFixed(2)} · +${Number(z.recargo_por_kg).toFixed(2)}/kg · {z.dias_entrega_estimados}
              </Typography>
            </Box>

            <Stack direction="row" alignItems="center" spacing={0.25}>
              <Switch
                size="small"
                color="secondary"
                checked={z.activo}
                onChange={() => void toggleActive(z)}
              />
              <IconButton size="small" onClick={() => openDialog(z)}>
                <EditOutlinedIcon fontSize="small" />
              </IconButton>
              <IconButton
                size="small"
                color="error"
                onClick={() => void deleteShippingZoneApi(z.id_zona).then(load)}
              >
                <DeleteOutlineIcon fontSize="small" />
              </IconButton>
            </Stack>
          </Stack>
        ))}
      </Stack>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <Box component="form" onSubmit={handleSave}>
          <DialogTitle>
            {editing ? 'Editar Zona de Envío' : 'Nueva Zona de Envío'}
          </DialogTitle>
          <DialogContent dividers>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  required
                  label="Provincia"
                  value={provincia}
                  onChange={(e) => setProvincia(e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  required
                  label="Ciudad"
                  value={ciudad}
                  onChange={(e) => setCiudad(e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 6 }}>
                <TextField
                  fullWidth
                  required
                  type="number"
                  label="Tarifa base ($)"
                  value={tarifa}
                  onChange={(e) => setTarifa(e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 6 }}>
                <TextField
                  fullWidth
                  type="number"
                  label="Recargo por kg ($)"
                  value={recargoKg}
                  onChange={(e) => setRecargoKg(e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="Tiempo estimado de entrega"
                  value={dias}
                  onChange={(e) => setDias(e.target.value)}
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
                  label="Zona habilitada en el checkout"
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setOpen(false)}>Cancelar</Button>
            <Button type="submit" variant="contained" color="secondary">
              Guardar zona
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Paper>
  );
}
