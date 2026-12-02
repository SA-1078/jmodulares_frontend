import {
  Box,
  Button,
  Chip,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import { Product, ProductVariant } from '../../types/models';

interface ProductPurchasePanelProps {
  product: Product;
  selectedVariant: ProductVariant | null;
  onSelectVariant: (variant: ProductVariant) => void;
  qty: number;
  onQtyChange: (nextQty: number) => void;
  activePrice: number;
  ivaPorcentaje: number;
  whatsappHref: string;
  onAddToCart: () => void;
  onBuyWithPayphone: () => void;
}

export function ProductPurchasePanel({
  product,
  selectedVariant,
  onSelectVariant,
  qty,
  onQtyChange,
  activePrice,
  ivaPorcentaje,
  whatsappHref,
  onAddToCart,
  onBuyWithPayphone,
}: ProductPurchasePanelProps) {
  const stock = selectedVariant?.stock_actual ?? 0;

  return (
    <Stack spacing={2}>
      <Stack direction="row" spacing={1} alignItems="center">
        <Chip label={product.categoria?.nombre || 'Sillas'} size="small" />
        <Chip
          label={stock > 0 ? `${stock} disponibles` : 'Agotado'}
          color={stock > 0 ? 'success' : 'default'}
          size="small"
          variant="outlined"
        />
      </Stack>

      <Typography variant="h3" sx={{ fontSize: { xs: '1.9rem', md: '2.5rem' } }}>
        {product.nombre}
      </Typography>

      <Stack direction="row" spacing={1.5} alignItems="baseline">
        {product.precio_oferta &&
          Number(product.precio_oferta) < Number(product.precio_base) && (
            <Typography
              variant="h6"
              sx={{ textDecoration: 'line-through', color: 'text.secondary' }}
            >
              ${Number(product.precio_base).toFixed(2)}
            </Typography>
          )}
        <Typography variant="h3" color="secondary.main" fontWeight={800}>
          ${activePrice.toFixed(2)}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          + IVA ({ivaPorcentaje}%)
        </Typography>
      </Stack>

      <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
        {product.descripcion}
      </Typography>

      {product.variantes?.length > 0 && (
        <Box>
          <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1 }}>
            Color / Variante: {selectedVariant?.color_nombre} (
            {selectedVariant?.sku})
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap">
            {product.variantes.map((v) => {
              const isSelected = selectedVariant?.id_variante === v.id_variante;
              return (
                <Chip
                  key={v.id_variante}
                  clickable
                  onClick={() => onSelectVariant(v)}
                  icon={
                    <Box
                      sx={{
                        width: 14,
                        height: 14,
                        borderRadius: '50%',
                        bgcolor: v.color_hex,
                        ml: 1,
                        border: '1px solid #ccc',
                      }}
                    />
                  }
                  label={v.color_nombre}
                  variant={isSelected ? 'filled' : 'outlined'}
                  color={isSelected ? 'primary' : 'default'}
                />
              );
            })}
          </Stack>
        </Box>
      )}

      <Stack direction="row" spacing={2} alignItems="center">
        <Typography variant="subtitle2" fontWeight={700}>
          Cantidad:
        </Typography>
        <Stack
          direction="row"
          alignItems="center"
          sx={{
            bgcolor: '#FFFFFF',
            borderRadius: 99,
            border: '1px solid #EADFD1',
            px: 1,
          }}
        >
          <IconButton
            size="small"
            onClick={() => onQtyChange(Math.max(1, qty - 1))}
          >
            <RemoveIcon fontSize="small" />
          </IconButton>
          <Typography sx={{ px: 2, fontWeight: 700 }}>{qty}</Typography>
          <IconButton
            size="small"
            onClick={() => onQtyChange(Math.min(Math.max(stock, 1), qty + 1))}
          >
            <AddIcon fontSize="small" />
          </IconButton>
        </Stack>
      </Stack>

      <Stack spacing={1.5} sx={{ pt: 1 }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
          <Button
            fullWidth
            size="large"
            variant="contained"
            color="secondary"
            startIcon={<ShoppingBagOutlinedIcon />}
            disabled={!selectedVariant || stock <= 0}
            onClick={onAddToCart}
          >
            Agregar al carrito
          </Button>
          <Button
            fullWidth
            size="large"
            variant="contained"
            color="primary"
            disabled={!selectedVariant || stock <= 0}
            onClick={onBuyWithPayphone}
          >
            Pagar con Payphone
          </Button>
        </Stack>

        <Button
          fullWidth
          size="large"
          variant="outlined"
          color="success"
          startIcon={<WhatsAppIcon />}
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
        >
          Comprar o consultar esta silla por WhatsApp
        </Button>
      </Stack>
    </Stack>
  );
}
