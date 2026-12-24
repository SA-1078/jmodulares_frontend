import {
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  LinearProgress,
  Stack,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useStoreConfig } from '../../context/StoreConfigContext';
import { DISPLAY_FONT } from '../../theme/theme';

export function CartDrawer() {
  const navigate = useNavigate();
  const {
    items,
    subtotal,
    drawerOpen,
    setDrawerOpen,
    updateQuantity,
    removeItem,
  } = useCart();
  const closeDrawer = () => setDrawerOpen(false);
  const { config } = useStoreConfig();

  // 0 significa que la tienda no ofrece envío gratis.
  const freeThreshold = Number(config.envio_gratis_desde || 0);
  const remaining = Math.max(freeThreshold - subtotal, 0);
  const progress = Math.min((subtotal / Math.max(freeThreshold, 1)) * 100, 100);

  const handleQuickWhatsapp = () => {
    const cleanPhone = (config.whatsapp_numero || '').replace(/\D/g, '');
    const lines = items.map(
      (i) =>
        `• ${i.cantidad}x ${i.nombre} (${i.color_nombre} - SKU ${i.sku}) — $${(
          i.precio_unitario * i.cantidad
        ).toFixed(2)}`,
    );
    const text = encodeURIComponent(
      `Hola ${config.nombre_tienda}, quiero cotizar mi carrito:\n\n${lines.join('\n')}\n\nSubtotal: $${subtotal.toFixed(2)}`,
    );
    window.open(`https://wa.me/${cleanPhone}?text=${text}`, '_blank');
  };

  return (
    <Drawer anchor="right" open={drawerOpen} onClose={closeDrawer}>
      <Box
        sx={{
          width: { xs: '100vw', sm: 410 },
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          bgcolor: 'background.default',
        }}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ p: 2.5, bgcolor: 'background.paper', borderBottom: '1px solid var(--mui-palette-divider)' }}
        >
          <Typography variant="h6" sx={{ fontFamily: DISPLAY_FONT, fontWeight: 600 }}>
            Tu carrito ({items.length})
          </Typography>
          <IconButton onClick={closeDrawer}>
            <CloseIcon />
          </IconButton>
        </Stack>

        {freeThreshold > 0 && items.length > 0 && (
          <Box sx={{ px: 2.5, py: 1.5, bgcolor: 'surface.tint' }}>
            <Typography variant="caption" fontWeight={600}>
              {remaining === 0
                ? '¡Felicidades! Tu pedido califica para envío gratis'
                : `Te faltan $${remaining.toFixed(2)} para envío gratis`}
            </Typography>
            <LinearProgress
              variant="determinate"
              value={progress}
              color="secondary"
              sx={{ mt: 0.75, borderRadius: 99, height: 6 }}
            />
          </Box>
        )}

        <Box sx={{ flex: 1, overflowY: 'auto', p: 2.5 }}>
          {items.length === 0 ? (
            <Stack spacing={2} alignItems="center" sx={{ py: 8, textAlign: 'center' }}>
              <Typography variant="h6">Tu carrito está vacío</Typography>
              <Typography variant="body2" color="text.secondary">
                Explora nuestras sillas ergonómicas, ejecutivas y de diseño.
              </Typography>
              <Button
                variant="contained"
                color="secondary"
                onClick={() => {
                  closeDrawer();
                  navigate('/tienda');
                }}
              >
                Ir a la tienda
              </Button>
            </Stack>
          ) : (
            <Stack spacing={2}>
              {items.map((item) => (
                <Box
                  key={item.id_variante}
                  sx={{
                    p: 1.75,
                    bgcolor: 'background.paper',
                    borderRadius: 3,
                    border: '1px solid var(--mui-palette-divider)',
                    display: 'flex',
                    gap: 1.5,
                  }}
                >
                  <Box
                    component="img"
                    src={item.imagen_url}
                    alt={item.nombre}
                    sx={{
                      width: 72,
                      height: 72,
                      objectFit: 'cover',
                      borderRadius: 2,
                    }}
                  />
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="subtitle2" fontWeight={700} noWrap>
                      {item.nombre}
                    </Typography>
                    <Stack direction="row" spacing={0.75} alignItems="center" sx={{ mt: 0.25 }}>
                      <Box
                        sx={{
                          width: 11,
                          height: 11,
                          borderRadius: '50%',
                          bgcolor: item.color_hex,
                          border: '1px solid #ccc',
                        }}
                      />
                      <Typography variant="caption" color="text.secondary">
                        {item.color_nombre}
                      </Typography>
                    </Stack>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      display="block"
                      sx={{ mt: 0.25 }}
                    >
                      ${Number(item.precio_unitario).toFixed(2)} c/u
                    </Typography>
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      sx={{ mt: 1 }}
                    >
                      <Stack direction="row" alignItems="center" spacing={0.5}>
                        <IconButton
                          size="small"
                          onClick={() =>
                            updateQuantity(item.id_variante, item.cantidad - 1)
                          }
                        >
                          <RemoveIcon fontSize="small" />
                        </IconButton>
                        <Typography variant="body2" fontWeight={700}>
                          {item.cantidad}
                        </Typography>
                        <IconButton
                          size="small"
                          disabled={item.cantidad >= item.stock_disponible}
                          onClick={() =>
                            updateQuantity(item.id_variante, item.cantidad + 1)
                          }
                        >
                          <AddIcon fontSize="small" />
                        </IconButton>
                      </Stack>
                      <Typography variant="subtitle2" fontWeight={700}>
                        ${(item.precio_unitario * item.cantidad).toFixed(2)}
                      </Typography>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => removeItem(item.id_variante)}
                      >
                        <DeleteOutlineIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  </Box>
                </Box>
              ))}
            </Stack>
          )}
        </Box>

        {items.length > 0 && (
          <Box sx={{ p: 2.5, bgcolor: 'background.paper', borderTop: '1px solid var(--mui-palette-divider)' }}>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1.5 }}>
              <Typography variant="subtitle1" fontWeight={600}>
                Subtotal
              </Typography>
              <Typography variant="h6" fontWeight={700}>
                ${subtotal.toFixed(2)}
              </Typography>
            </Stack>
            <Divider sx={{ mb: 2 }} />
            <Stack spacing={1.25}>
              <Button
                fullWidth
                variant="contained"
                color="secondary"
                size="large"
                onClick={() => {
                  closeDrawer();
                  navigate('/checkout');
                }}
              >
                Finalizar pedido (Payphone / Envío)
              </Button>
              <Button
                fullWidth
                variant="outlined"
                color="primary"
                startIcon={<WhatsAppIcon />}
                onClick={handleQuickWhatsapp}
              >
                Cotizar carrito por WhatsApp
              </Button>
            </Stack>
          </Box>
        )}
      </Box>
    </Drawer>
  );
}
