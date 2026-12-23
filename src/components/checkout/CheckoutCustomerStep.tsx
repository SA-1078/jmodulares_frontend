import {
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
import { PrivacyNotice } from '../legal/PrivacyNotice';

export interface CustomerFormState {
  cliente_nombre: string;
  cliente_email: string;
  cliente_telefono: string;
  cliente_tipo_id: string;
  cliente_identificacion: string;
  cliente_razon_social: string;
}

interface Props {
  value: CustomerFormState;
  onChange: (next: CustomerFormState) => void;
  onBack: () => void;
  onNext: () => void;
}

export function CheckoutCustomerStep({ value, onChange, onBack, onNext }: Props) {
  const canContinue =
    Boolean(value.cliente_nombre.trim()) &&
    Boolean(value.cliente_email.includes('@')) &&
    Boolean(value.cliente_telefono.trim());

  return (
    <Stack spacing={3}>
      <Typography variant="h4">Tus datos</Typography>
      <Typography variant="body2" color="text.secondary">
        Usaremos estos datos para enviarte tu comprobante y coordinar la entrega.
      </Typography>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            required
            label="Nombres y apellidos"
            slotProps={{ htmlInput: { maxLength: 140 } }}
            value={value.cliente_nombre}
            onChange={(e) =>
              onChange({ ...value, cliente_nombre: e.target.value })
            }
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            required
            type="email"
            label="Correo electrónico"
            slotProps={{ htmlInput: { maxLength: 150 } }}
            value={value.cliente_email}
            onChange={(e) =>
              onChange({ ...value, cliente_email: e.target.value })
            }
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            required
            label="Teléfono / WhatsApp"
            slotProps={{ htmlInput: { maxLength: 30 } }}
            placeholder="0999999999"
            value={value.cliente_telefono}
            onChange={(e) =>
              onChange({ ...value, cliente_telefono: e.target.value })
            }
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <FormControl fullWidth>
            <InputLabel>Tipo ID (Facturación)</InputLabel>
            <Select
              label="Tipo ID (Facturación)"
              value={value.cliente_tipo_id}
              onChange={(e) =>
                onChange({ ...value, cliente_tipo_id: e.target.value })
              }
            >
              <MenuItem value="CEDULA">Cédula</MenuItem>
              <MenuItem value="RUC">RUC (Empresa)</MenuItem>
              <MenuItem value="PASAPORTE">Pasaporte</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid size={{ xs: 12, sm: 8 }}>
          <TextField
            fullWidth
            label="Número de Cédula / RUC (opcional)"
            slotProps={{ htmlInput: { maxLength: 30 } }}
            value={value.cliente_identificacion}
            onChange={(e) =>
              onChange({ ...value, cliente_identificacion: e.target.value })
            }
          />
        </Grid>
        {value.cliente_tipo_id === 'RUC' && (
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              label="Razón Social de la Empresa"
              slotProps={{ htmlInput: { maxLength: 160 } }}
              value={value.cliente_razon_social}
              onChange={(e) =>
                onChange({ ...value, cliente_razon_social: e.target.value })
              }
            />
          </Grid>
        )}
      </Grid>

      <PrivacyNotice purpose="Los datos del pedido se conservan al menos 7 años por obligación tributaria." />

      <Stack direction="row" justifyContent="space-between">
        <Button variant="outlined" onClick={onBack}>
          Volver a entrega
        </Button>
        <Button
          variant="contained"
          color="secondary"
          size="large"
          disabled={!canContinue}
          onClick={onNext}
        >
          Continuar al pago
        </Button>
      </Stack>
    </Stack>
  );
}
