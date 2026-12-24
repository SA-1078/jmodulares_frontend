import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Link,
  Paper,
  Radio,
  Stack,
  Typography,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined';
import { useStoreConfig } from '../../context/StoreConfigContext';
import { getBankRows } from '../../utils/bankDetails';

interface Props {
  paymentMethod: 'PAYPHONE' | 'WHATSAPP' | 'TRANSFERENCIA';
  onSelectPayment: (m: 'PAYPHONE' | 'WHATSAPP' | 'TRANSFERENCIA') => void;
  submitting: boolean;
  /** El total mostrado aún se está recalculando. */
  recalculating: boolean;
  onBack: () => void;
  onSubmit: () => void;
}

export function CheckoutPaymentStep({
  paymentMethod,
  onSelectPayment,
  submitting,
  recalculating,
  onBack,
  onSubmit,
}: Props) {
  const { config } = useStoreConfig();
  const bankRows = getBankRows(config.datos_bancarios);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const options = [
    {
      id: 'PAYPHONE' as const,
      title: 'Pagar en línea con Payphone',
      subtitle: 'Tarjeta de crédito/débito Visa, Mastercard o app Payphone Ecuador',
      icon: <CreditCardIcon color="secondary" />,
    },
    {
      id: 'WHATSAPP' as const,
      title: 'Confirmar y coordinar por WhatsApp',
      subtitle: 'Genera tu código de pedido y envíalo al instante a nuestro WhatsApp',
      icon: <WhatsAppIcon color="success" />,
    },
    {
      id: 'TRANSFERENCIA' as const,
      title: 'Transferencia / Depósito Bancario',
      subtitle: 'Reserva tu pedido y envía el comprobante para despacho inmediato',
      icon: <AccountBalanceOutlinedIcon color="primary" />,
    },
  ];

  return (
    <Stack spacing={3}>
      <Typography variant="h4">Método de pago</Typography>

      <Stack spacing={1.5}>
        {options.map((opt) => {
          const selected = paymentMethod === opt.id;
          return (
            <Paper
              key={opt.id}
              variant="outlined"
              onClick={() => onSelectPayment(opt.id)}
              sx={{
                p: 2,
                cursor: 'pointer',
                borderColor: selected ? 'secondary.main' : 'divider',
                borderWidth: selected ? 2 : 1,
                bgcolor: selected ? 'surface.selected' : 'background.paper',
              }}
            >
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Radio checked={selected} color="secondary" />
                {opt.icon}
                <Box>
                  <Typography variant="subtitle1" fontWeight={700}>
                    {opt.title}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {opt.subtitle}
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          );
        })}
      </Stack>

      {paymentMethod === 'TRANSFERENCIA' && (
        <Alert severity="info">
          {bankRows.length > 0 && (
            <>
              Transferirás a: {bankRows.map((r) => r.value).join(' · ')}.{' '}
            </>
          )}
          Al confirmar verás el monto exacto y cómo enviarnos el comprobante.
        </Alert>
      )}

      <FormControlLabel
        control={
          <Checkbox
            checked={acceptedTerms}
            onChange={(e) => setAcceptedTerms(e.target.checked)}
            color="secondary"
          />
        }
        label={
          <Typography variant="body2" color="text.secondary">
            He leído y acepto los{' '}
            <Link component={RouterLink} to="/terminos" target="_blank" rel="noreferrer">
              Términos y Condiciones
            </Link>
            , la{' '}
            <Link component={RouterLink} to="/privacidad" target="_blank" rel="noreferrer">
              Política de Privacidad
            </Link>{' '}
            y las condiciones de{' '}
            <Link component={RouterLink} to="/garantia-devoluciones" target="_blank" rel="noreferrer">
              Garantía y Devoluciones
            </Link>
            .
          </Typography>
        }
      />

      <Stack direction="row" justifyContent="space-between">
        <Button variant="outlined" onClick={onBack} disabled={submitting}>
          Volver a datos
        </Button>
        <Button
          variant="contained"
          color={paymentMethod === 'WHATSAPP' ? 'success' : 'secondary'}
          size="large"
          disabled={submitting || recalculating || !acceptedTerms}
          onClick={onSubmit}
        >
          {submitting
            ? 'Procesando...'
            : paymentMethod === 'PAYPHONE'
              ? 'Ir a pagar con Payphone'
              : paymentMethod === 'WHATSAPP'
                ? 'Enviar pedido por WhatsApp'
                : 'Confirmar pedido'}
        </Button>
      </Stack>
    </Stack>
  );
}
