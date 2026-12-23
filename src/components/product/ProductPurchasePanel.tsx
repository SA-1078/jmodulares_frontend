import type { RefObject } from 'react';
import { Button, Chip, Stack, Typography } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import type { Product, ProductVariant } from '../../types/models';
import { DEFAULT_WEIGHT_KG } from '../../utils/shipping';
import { ProductAssurances } from './ProductAssurances';
import { ProductPriceHeader } from './ProductPriceHeader';
import { ProductQuantityPicker } from './ProductQuantityPicker';
import { ProductShippingEstimate } from './ProductShippingEstimate';
import { ProductVariantPicker } from './ProductVariantPicker';
import { VolumePriceOptions } from './VolumePriceOptions';

interface ProductPurchasePanelProps {
  product: Product;
  selectedVariant: ProductVariant | null;
  onSelectVariant: (variant: ProductVariant) => void;
  qty: number;
  onQtyChange: (nextQty: number) => void;
  unitPrice: number;
  regularPrice: number;
  ivaPorcentaje: number;
  whatsappHref: string | null;
  onAddToCart: () => void;
  addButtonRef: RefObject<HTMLButtonElement>;
}

export function ProductPurchasePanel({
  product,
  selectedVariant,
  onSelectVariant,
  qty,
  onQtyChange,
  unitPrice,
  regularPrice,
  ivaPorcentaje,
  whatsappHref,
  onAddToCart,
  addButtonRef,
}: ProductPurchasePanelProps) {
  const stock = selectedVariant?.stock_actual ?? 0;

  return (
    <Stack spacing={2.25}>
      <Stack direction="row" spacing={1} alignItems="center">
        <Chip label={product.categoria?.nombre || 'Sillas'} size="small" />
        <Chip
          label={stock > 0 ? `${stock} disponibles` : 'Agotado'}
          color={stock > 0 ? 'success' : 'default'}
          size="small"
          variant="outlined"
        />
      </Stack>

      <Typography
        variant="h3"
        component="h1"
        sx={{ fontSize: { xs: '1.9rem', md: '2.5rem' } }}
      >
        {product.nombre}
      </Typography>

      <ProductPriceHeader
        unitPrice={unitPrice}
        regularPrice={regularPrice}
        qty={qty}
        ivaPorcentaje={ivaPorcentaje}
      />
      <VolumePriceOptions
        tiers={product.precios_volumen}
        qty={qty}
        stock={stock}
        onPickQty={onQtyChange}
      />
      <ProductVariantPicker
        variants={product.variantes}
        selected={selectedVariant}
        onSelect={onSelectVariant}
      />

      <Stack direction="row" spacing={1.5} alignItems="center">
        <ProductQuantityPicker qty={qty} max={stock} onChange={onQtyChange} />
        <Button
          ref={addButtonRef}
          fullWidth
          size="large"
          variant="contained"
          color="secondary"
          startIcon={<ShoppingBagOutlinedIcon />}
          disabled={stock <= 0}
          onClick={onAddToCart}
        >
          {stock > 0 ? 'Agregar al carrito' : 'Agotado'}
        </Button>
      </Stack>

      {whatsappHref && (
        <Button
          fullWidth
          variant="outlined"
          color="success"
          startIcon={<WhatsAppIcon />}
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
        >
          Consultar por WhatsApp
        </Button>
      )}

      <ProductShippingEstimate
        subtotal={unitPrice * qty}
        pesoKg={Number(product.peso_envio_kg || DEFAULT_WEIGHT_KG) * qty}
      />
      <ProductAssurances product={product} />

      <Typography
        variant="body1"
        color="text.secondary"
        sx={{ lineHeight: 1.7, whiteSpace: 'pre-line' }}
      >
        {product.descripcion}
      </Typography>
    </Stack>
  );
}
