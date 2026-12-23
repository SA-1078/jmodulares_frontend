import { useMemo, useRef, useState } from 'react';
import { Grid2 as Grid } from '@mui/material';
import { resolveAssetUrl } from '../../api/http';
import { useCart } from '../../context/CartContext';
import { useStoreConfig } from '../../context/StoreConfigContext';
import { useIsOffscreen } from '../../hooks/useIsOffscreen';
import type { Product, ProductVariant } from '../../types/models';
import { resolveVolumePrice } from '../../utils/pricing';
import { buildGallery } from '../../utils/productGallery';
import { buildProductJsonLd } from '../../utils/productJsonLd';
import { buildWhatsappLink } from '../../utils/whatsapp';
import { SeoHead } from '../seo/SeoHead';
import { MobileBuyBar } from './MobileBuyBar';
import { ProductGallery } from './ProductGallery';
import { ProductListActions } from './ProductListActions';
import { ProductPurchasePanel } from './ProductPurchasePanel';

interface Props {
  product: Product;
  selectedVariant: ProductVariant | null;
  onSelectVariant: (variant: ProductVariant) => void;
  summary: { promedio: number; total: number };
}

export function ProductDetailView({
  product,
  selectedVariant,
  onSelectVariant,
  summary,
}: Props) {
  const { addItem } = useCart();
  const { config } = useStoreConfig();
  const [qty, setQty] = useState(1);
  const addButtonRef = useRef<HTMLButtonElement>(null);
  const buyBarVisible = useIsOffscreen(addButtonRef);

  const gallery = useMemo(() => buildGallery(product), [product]);
  const findPhoto = (variant: ProductVariant | null) =>
    variant?.imagen_url
      ? gallery.findIndex((g) => g.url === resolveAssetUrl(variant.imagen_url))
      : -1;
  const [photoIndex, setPhotoIndex] = useState(() =>
    Math.max(findPhoto(selectedVariant), 0),
  );

  const stock = selectedVariant?.stock_actual ?? 0;
  const activePrice = Number(
    selectedVariant?.precio_variante ??
      product.precio_oferta ??
      product.precio_base,
  );
  const unitPrice = resolveVolumePrice(
    activePrice,
    product.precios_volumen,
    qty,
  );
  const regularPrice = Number(
    selectedVariant?.precio_variante ?? product.precio_base,
  );

  const handleSelectVariant = (variant: ProductVariant) => {
    onSelectVariant(variant);
    setQty(1);
    const photo = findPhoto(variant);
    if (photo >= 0) setPhotoIndex(photo);
  };
  const handleAddToCart = () => {
    if (selectedVariant) addItem(product, selectedVariant, qty);
  };

  const whatsappHref = buildWhatsappLink(
    config.whatsapp_numero,
    `Hola ${config.nombre_tienda}, me interesa comprar:\n• ${qty}x ${product.nombre}\n• Color/Variante: ${selectedVariant?.color_nombre || 'Estándar'} (SKU: ${selectedVariant?.sku || 'N/A'})\n• Precio unitario: $${unitPrice.toFixed(2)}\n• Link: ${window.location.href}`,
  );

  return (
    <>
      <SeoHead
        title={product.meta_title || `${product.nombre} | ${config.nombre_tienda}`}
        description={product.meta_description || product.descripcion.slice(0, 155)}
        image={gallery[0].url}
        jsonLd={buildProductJsonLd({
          product,
          sku: selectedVariant?.sku,
          images: gallery.map((g) => g.url),
          price: activePrice,
          inStock: stock > 0,
          summary,
        })}
      />

      <Grid container spacing={{ xs: 3, md: 5 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <ProductGallery
            images={gallery}
            index={photoIndex}
            onIndexChange={setPhotoIndex}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <ProductPurchasePanel
            product={product}
            selectedVariant={selectedVariant}
            onSelectVariant={handleSelectVariant}
            qty={qty}
            onQtyChange={setQty}
            unitPrice={unitPrice}
            regularPrice={regularPrice}
            ivaPorcentaje={Number(config.iva_porcentaje || 15)}
            whatsappHref={whatsappHref}
            onAddToCart={handleAddToCart}
            addButtonRef={addButtonRef}
          />
          <ProductListActions product={product} />
        </Grid>
      </Grid>

      <MobileBuyBar
        visible={buyBarVisible}
        total={unitPrice * qty}
        qty={qty}
        disabled={stock <= 0}
        onAddToCart={handleAddToCart}
      />
    </>
  );
}
