import { useEffect, useState } from 'react';
import { MenuItem, Paper, Stack, TextField, Typography } from '@mui/material';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import { calculateShippingApi, fetchShippingZones } from '../../api/orders.api';
import type { ShippingZone } from '../../types/models';

interface Props {
  subtotal: number;
  pesoKg: number;
}

export function ProductShippingEstimate({ subtotal, pesoKg }: Props) {
  const [zones, setZones] = useState<ShippingZone[]>([]);
  const [zoneId, setZoneId] = useState<number | ''>('');
  const [result, setResult] = useState('');
  const zone = zones.find((z) => z.id_zona === zoneId);

  useEffect(() => {
    void fetchShippingZones()
      .then(setZones)
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!zone) return;
    let active = true;
    setResult('Calculando...');
    void calculateShippingApi({
      tipo_entrega: 'DOMICILIO',
      id_zona: zone.id_zona,
      subtotal,
      peso_total_kg: pesoKg,
    })
      .then((res) => {
        if (!active) return;
        const cost = Number(res.costo_envio);
        setResult(
          `${cost > 0 ? `$${cost.toFixed(2)}` : 'Gratis'} · ${zone.dias_entrega_estimados}`,
        );
      })
      .catch(() => {
        if (active) setResult('No pudimos calcularlo. Lo verás al pagar.');
      });
    return () => {
      active = false;
    };
  }, [zone, subtotal, pesoKg]);

  if (zones.length === 0) return null;

  return (
    <Paper variant="outlined" sx={{ p: 2, borderColor: '#EADFD1' }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        alignItems={{ sm: 'center' }}
      >
        <TextField
          select
          size="small"
          label="Calcula tu envío"
          value={zoneId}
          onChange={(e) => setZoneId(Number(e.target.value))}
          sx={{ minWidth: 210 }}
        >
          {zones.map((z) => (
            <MenuItem key={z.id_zona} value={z.id_zona}>
              {z.ciudad} ({z.provincia})
            </MenuItem>
          ))}
        </TextField>
        <Stack direction="row" spacing={1} alignItems="center" aria-live="polite">
          <LocalShippingOutlinedIcon fontSize="small" color="secondary" />
          <Typography variant="body2" fontWeight={zone ? 700 : 400}>
            {zone ? result : 'Elige tu ciudad'}
          </Typography>
        </Stack>
      </Stack>
    </Paper>
  );
}
