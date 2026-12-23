import {
  Box,
  Button,
  FormControl,
  Grid2 as Grid,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import { ShippingZone } from '../../types/models';

export interface DeliveryFormState {
  tipo_entrega: 'RETIRO_LOCAL' | 'DOMICILIO';
  id_zona_envio: number | '';
  provincia: string;
  ciudad: string;
  direccion_entrega: string;
  referencia_direccion: string;
  fecha_entrega_preferida: string;
  horario_entrega: string;
  notas_pedido: string;
}

interface Props {
  value: DeliveryFormState;
  zones: ShippingZone[];
  onChange: (next: DeliveryFormState) => void;
  onNext: () => void;
}

export function CheckoutDeliveryStep({ value, zones, onChange, onNext }: Props) {
  const handleZoneSelect = (zoneId: number) => {
    const found = zones.find((z) => z.id_zona === zoneId);
    onChange({
      ...value,
      id_zona_envio: zoneId,
      provincia: found?.provincia || '',
      ciudad: found?.ciudad || '',
    });
  };

  const canContinue =
    value.tipo_entrega === 'RETIRO_LOCAL' ||
    (Boolean(value.id_zona_envio) &&
      Boolean(value.ciudad) &&
      Boolean(value.direccion_entrega.trim()));

  return (
    <Stack spacing={3}>
      <Typography variant="h4">Entrega</Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          bgcolor: 'surface.tint',
          p: 0.75,
          borderRadius: 99,
          gap: 1,
        }}
      >
        <Button
          startIcon={<StorefrontOutlinedIcon />}
          variant={value.tipo_entrega === 'RETIRO_LOCAL' ? 'contained' : 'text'}
          color="primary"
          onClick={() => onChange({ ...value, tipo_entrega: 'RETIRO_LOCAL' })}
        >
          Retiro en tienda
        </Button>
        <Button
          startIcon={<LocalShippingOutlinedIcon />}
          variant={value.tipo_entrega === 'DOMICILIO' ? 'contained' : 'text'}
          color="primary"
          onClick={() => onChange({ ...value, tipo_entrega: 'DOMICILIO' })}
        >
          Delivery / Envío
        </Button>
      </Box>

      {value.tipo_entrega === 'DOMICILIO' && (
        <Grid container spacing={2}>
          <Grid size={{ xs: 12 }}>
            <FormControl fullWidth required>
              <InputLabel>Ciudad / Provincia de envío</InputLabel>
              <Select
                label="Ciudad / Provincia de envío"
                value={value.id_zona_envio}
                onChange={(e) => handleZoneSelect(Number(e.target.value))}
              >
                {zones.map((z) => (
                  <MenuItem key={z.id_zona} value={z.id_zona}>
                    {z.ciudad} ({z.provincia}) — Base ${Number(z.tarifa_base).toFixed(2)} · {z.dias_entrega_estimados}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              required
              label="Dirección exacta de entrega"
              placeholder="Ej: Av. Amazonas N34-12 y Corea, Edificio..."
              value={value.direccion_entrega}
              onChange={(e) =>
                onChange({ ...value, direccion_entrega: e.target.value })
              }
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              label="Referencias para llegar (opcional)"
              placeholder="Color de edificio, piso, garita..."
              value={value.referencia_direccion}
              onChange={(e) =>
                onChange({ ...value, referencia_direccion: e.target.value })
              }
            />
          </Grid>
        </Grid>
      )}

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            type="date"
            label="Fecha preferida (opcional)"
            InputLabelProps={{ shrink: true }}
            value={value.fecha_entrega_preferida}
            onChange={(e) =>
              onChange({ ...value, fecha_entrega_preferida: e.target.value })
            }
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <FormControl fullWidth>
            <InputLabel>Horario preferido</InputLabel>
            <Select
              label="Horario preferido"
              value={value.horario_entrega}
              onChange={(e) =>
                onChange({ ...value, horario_entrega: e.target.value })
              }
            >
              <MenuItem value="Mañana (09:00 - 13:00)">Mañana (09:00 - 13:00)</MenuItem>
              <MenuItem value="Tarde (14:00 - 18:00)">Tarde (14:00 - 18:00)</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            multiline
            rows={2}
            label="Notas para tu pedido (opcional)"
            placeholder="¿Deseas silla armada, entrega en oficina o algún detalle especial?"
            value={value.notas_pedido}
            onChange={(e) =>
              onChange({ ...value, notas_pedido: e.target.value })
            }
          />
        </Grid>
      </Grid>

      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button
          variant="contained"
          color="secondary"
          size="large"
          disabled={!canContinue}
          onClick={onNext}
        >
          Continuar a tus datos
        </Button>
      </Box>
    </Stack>
  );
}
