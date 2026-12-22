import { useState } from 'react';
import {
  Alert,
  Badge,
  Box,
  Button,
  Chip,
  Divider,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined';
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined';
import { CartItem } from '../../types/models';
import { DISPLAY_FONT } from '../../theme/theme';
import { validateCouponApi } from '../../api/orders.api';
import { getApiErrorMessage } from '../../api/http';

interface Props {
  items: CartItem[];
  subtotal: number;
  appliedCoupon: { codigo: string; descuento: number } | null;
  onApplyCoupon: (coupon: { codigo: string; descuento: number } | null) => void;
  costoEnvio: number;
  ivaPorcentaje: number;
}

export function OrderSummarySidebar({
  items,
  subtotal,
  appliedCoupon,
  onApplyCoupon,
  costoEnvio,
  ivaPorcentaje,
}: Props) {
  const [couponInput, setCouponInput] = useState(appliedCoupon?.codigo || '');
  const [couponError, setCouponError] = useState<string | null>(null);
  const [validating, setValidating] = useState(false);

  const descuento = appliedCoupon?.descuento || 0;
  const taxable = Math.max(subtotal - descuento, 0);
  const iva = Number(((taxable * ivaPorcentaje) / 100).toFixed(2));
  const total = Number((taxable + iva + costoEnvio).toFixed(2));

  const handleValidateCoupon = async () => {
    const code = couponInput.trim();
    if (!code) return;
    setValidating(true);
    setCouponError(null);
    try {
      const res = await validateCouponApi(code, subtotal);
      onApplyCoupon({ codigo: res.codigo, descuento: res.descuento });
      setCouponInput(res.codigo);
    } catch (err: unknown) {
      onApplyCoupon(null);
      setCouponError(getApiErrorMessage(err, 'Cupón inválido o vencido.'));
    } finally {
      setValidating(false);
    }
  };

  const handleRemoveCoupon = () => {
    onApplyCoupon(null);
    setCouponInput('');
    setCouponError(null);
  };

  return (
    <Stack spacing={2.5} sx={{ position: { md: 'sticky' }, top: 96 }}>
      <Paper
        sx={{
          p: 3,
          bgcolor: '#2C1A14',
          color: '#FAF5EC',
          borderRadius: 5,
        }}
      >
        <Stack direction="row" spacing={1.5} alignItems="flex-start">
          <SupportAgentOutlinedIcon sx={{ color: '#F2B88D', mt: 0.3 }} />
          <Box>
            <Typography
              variant="h6"
              sx={{ fontFamily: DISPLAY_FONT, fontWeight: 500, color: '#F2B88D', mb: 0.75 }}
            >
              Un asesor confirmará tu entrega
            </Typography>
            <Typography variant="caption" sx={{ color: 'rgba(250,245,236,0.85)' }}>
              Al confirmar tu pedido con Payphone o WhatsApp, coordinamos el envío seguro o retiro en tienda de tus sillas.
            </Typography>
          </Box>
        </Stack>
      </Paper>

      <Paper variant="outlined" sx={{ p: 3, borderRadius: 5 }}>
        <Typography variant="h5" sx={{ fontFamily: DISPLAY_FONT, fontWeight: 500, mb: 2 }}>
          Resumen
        </Typography>

        <Stack spacing={1.75} sx={{ mb: 2.5 }}>
          {items.map((item) => (
            <Stack
              key={item.id_variante}
              direction="row"
              spacing={1.5}
              alignItems="center"
            >
              <Badge badgeContent={item.cantidad} color="primary">
                <Box
                  component="img"
                  src={item.imagen_url}
                  alt={item.nombre}
                  sx={{ width: 52, height: 52, borderRadius: 2, objectFit: 'cover' }}
                />
              </Badge>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography variant="body2" fontWeight={700} noWrap>
                  {item.nombre}
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block">
                  {item.color_nombre} · ${Number(item.precio_unitario).toFixed(2)} c/u
                </Typography>
              </Box>
              <Typography variant="body2" fontWeight={700} sx={{ flexShrink: 0 }}>
                ${(item.precio_unitario * item.cantidad).toFixed(2)}
              </Typography>
            </Stack>
          ))}
        </Stack>

        <Divider sx={{ my: 2 }} />

        <Stack spacing={1}>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              Subtotal
            </Typography>
            <Typography variant="body2" fontWeight={600}>
              ${subtotal.toFixed(2)}
            </Typography>
          </Stack>

          {descuento > 0 && (
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="success.main" fontWeight={600}>
                Cupón ({appliedCoupon?.codigo})
              </Typography>
              <Typography variant="body2" color="success.main" fontWeight={700}>
                -${descuento.toFixed(2)}
              </Typography>
            </Stack>
          )}

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              IVA ({ivaPorcentaje}%)
            </Typography>
            <Typography variant="body2" fontWeight={600}>
              ${iva.toFixed(2)}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              Envío / Delivery
            </Typography>
            <Typography variant="body2" fontWeight={600}>
              {costoEnvio === 0 ? 'Gratis' : `$${costoEnvio.toFixed(2)}`}
            </Typography>
          </Stack>
        </Stack>

        <Divider sx={{ my: 2 }} />

        <Stack direction="row" justifyContent="space-between" alignItems="baseline">
          <Typography variant="h6" fontWeight={700}>
            Total
          </Typography>
          <Typography variant="h5" fontWeight={800} color="primary.main">
            ${total.toFixed(2)}
          </Typography>
        </Stack>

        <Box
          sx={{
            mt: 2.5,
            p: 2,
            borderRadius: 3,
            bgcolor: '#FFF5EE',
            border: '1.5px dashed #D96B43',
          }}
        >
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.25 }}>
            <LocalOfferOutlinedIcon sx={{ color: 'secondary.main', fontSize: 18 }} />
            <Typography variant="subtitle2" fontWeight={700} color="primary.main">
              ¿Tienes un cupón de descuento?
            </Typography>
          </Stack>

          {appliedCoupon ? (
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              spacing={1}
              flexWrap="wrap"
              useFlexGap
            >
              <Chip
                color="success"
                size="small"
                icon={<LocalOfferOutlinedIcon />}
                label={`${appliedCoupon.codigo} (-$${appliedCoupon.descuento.toFixed(2)})`}
                onDelete={handleRemoveCoupon}
              />
              <Button size="small" color="inherit" onClick={handleRemoveCoupon}>
                Quitar
              </Button>
            </Stack>
          ) : (
            <Stack direction="row" spacing={1}>
              <TextField
                size="small"
                fullWidth
                placeholder="Ej: BIENVENIDO10"
                slotProps={{ htmlInput: { maxLength: 50 } }}
                value={couponInput}
                onChange={(e) => {
                  setCouponInput(e.target.value.toUpperCase());
                  if (couponError) setCouponError(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    void handleValidateCoupon();
                  }
                }}
                sx={{ bgcolor: '#FFFFFF', borderRadius: 2 }}
              />
              <Button
                variant="contained"
                color="secondary"
                disabled={validating || !couponInput.trim()}
                onClick={() => void handleValidateCoupon()}
                sx={{ px: 2.25, flexShrink: 0 }}
              >
                {validating ? '...' : 'Aplicar'}
              </Button>
            </Stack>
          )}

          {couponError && (
            <Alert severity="warning" sx={{ mt: 1.25, py: 0.25 }}>
              {couponError}
            </Alert>
          )}
        </Box>
      </Paper>
    </Stack>
  );
}
