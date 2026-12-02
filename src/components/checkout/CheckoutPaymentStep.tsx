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
  TextField,
  Typography,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined';
import { useStoreConfig } from '../../context/StoreConfigContext';
import { validateCouponApi } from '../../api/orders.api';
import { getApiErrorMessage } from '../../api/http';

interface Props {
  paymentMethod: 'PAYPHONE' | 'WHATSAPP' | 'TRANSFERENCIA';
  onSelectPayment: (m: 'PAYPHONE' | 'WHATSAPP' | 'TRANSFERENCIA') => void;
  subtotal: number;
  appliedCoupon: { codigo: string; descuento: number } | null;
  onApplyCoupon: (coupon: { codigo: string; descuento: number } | null) => void;
  submitting: boolean;
  onBack: () => void;
  onSubmit: () => void;
}

export function CheckoutPaymentStep({
  paymentMethod,
  onSelectPayment,
  subtotal,
  appliedCoupon,
  onApplyCoupon,
  submitting,
  onBack,
  onSubmit,
}: Props) {
  const { config } = useStoreConfig();
  const [couponInput, setCouponInput] = useState(appliedCoupon?.codigo || '');
  const [couponMsg, setCouponMsg] = useState<string | null>(null);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const handleValidateCoupon = async () => {
    if (!couponInput.trim()) return;
    setCouponMsg(null);
    try {
      const res = await validateCouponApi(couponInput.trim(), subtotal);
      onApplyCoupon({ codigo: res.codigo, descuento: res.descuento });
      setCouponMsg(`Cupón ${res.codigo} aplicado (-$${res.descuento.toFixed(2)})`);
    } catch (err: unknown) {
      onApplyCoupon(null);
      setCouponMsg(getApiErrorMessage(err, 'Cupón inválido'));
    }
  };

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

      <Stack direction="row" spacing={1}>
        <TextField
          size="small"
          fullWidth
          label="¿Tienes un cupón de descuento? (Ej: BIENVENIDO10)"
          value={couponInput}
          onChange={(e) => setCouponInput(e.target.value)}
        />
        <Button variant="outlined" onClick={handleValidateCoupon}>
          Aplicar
        </Button>
      </Stack>
      {couponMsg && (
        <Alert severity={appliedCoupon ? 'success' : 'warning'}>{couponMsg}</Alert>
      )}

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
                borderColor: selected ? 'secondary.main' : '#EADFD1',
                borderWidth: selected ? 2 : 1,
                bgcolor: selected ? '#FFF9F4' : '#FFFFFF',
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

      {paymentMethod === 'TRANSFERENCIA' && config.datos_bancarios && (
        <Alert severity="info">
          <strong>{config.datos_bancarios.banco}</strong> ·{' '}
          {config.datos_bancarios.tipo_cuenta} N°{' '}
          {config.datos_bancarios.numero_cuenta} · Titular:{' '}
          {config.datos_bancarios.titular}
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
          disabled={submitting || !acceptedTerms}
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
