import type { CartItem, Product } from '../types/models';
import { resolveVolumePrice } from './pricing';

/** Datos del producto que el carrito necesita para calcular como el backend. */
export function getProductCartFields(product: Product) {
  return {
    precios_volumen: product.precios_volumen ?? null,
    peso_envio_kg: product.peso_envio_kg ?? null,
  };
}

const finalPrice = (item: CartItem) =>
  resolveVolumePrice(item.precio_unitario, item.precios_volumen, item.cantidad);

/**
 * Pone al día precio, stock y peso con el catálogo actual. `notices` explica lo
 * que cambia para quien compra.
 */
export function syncCartItems(
  items: CartItem[],
  products: Product[],
): { items: CartItem[]; notices: string[] } {
  const byId = new Map(products.map((p) => [p.id_producto, p]));
  const notices: string[] = [];

  const synced = items.flatMap((item) => {
    const name = `${item.nombre} (${item.color_nombre})`;
    const product = byId.get(item.id_producto);
    const variant = product?.variantes?.find(
      (v) => v.id_variante === item.id_variante && v.activo !== false,
    );
    if (!product || !variant || variant.stock_actual < 1) {
      notices.push(`${name} ya no está disponible y salió de tu carrito.`);
      return [];
    }

    const next: CartItem = {
      ...item,
      ...getProductCartFields(product),
      precio_unitario: Number(
        variant.precio_variante ?? product.precio_oferta ?? product.precio_base,
      ),
      stock_disponible: variant.stock_actual,
      cantidad: Math.min(item.cantidad, variant.stock_actual),
    };
    if (next.cantidad < item.cantidad) {
      notices.push(`${name}: solo quedan ${next.cantidad}.`);
    }
    if (finalPrice(next) !== finalPrice(item)) {
      notices.push(
        `${name} ahora cuesta $${finalPrice(next).toFixed(2)} (antes $${finalPrice(item).toFixed(2)}).`,
      );
    }
    return [next];
  });

  return { items: synced, notices };
}
