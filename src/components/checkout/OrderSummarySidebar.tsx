import { Badge, Box, Divider, Paper, Stack, Typography } from '@mui/material';
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined';
import { CartItem } from '../../types/models';
import { DISPLAY_FONT } from '../../theme/theme';

interface Props {
  items: CartItem[];
  subtotal: number;
  descuento: number;
  costoEnvio: number;
  ivaPorcentaje: number;
}

export function OrderSummarySidebar({
  items,
  subtotal,
  descuento,
  costoEnvio,
  ivaPorcentaje,
}: Props) {
  const taxable = Math.max(subtotal - descuento, 0);
  const iva = Number(((taxable * ivaPorcentaje) / 100).toFixed(2));
  const total = Number((taxable + iva + costoEnvio).toFixed(2));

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
                <Typography variant="caption" color="text.secondary">
                  {item.color_nombre}
                </Typography>
              </Box>
              <Typography variant="body2" fontWeight={700}>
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
              <Typography variant="body2" color="success.main">
                Descuento cupón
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
      </Paper>
    </Stack>
  );
}
