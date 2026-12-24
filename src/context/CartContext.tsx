import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { CartItem, Product, ProductVariant } from '../types/models';
import { http, resolveAssetUrl } from '../api/http';
import { fetchProducts } from '../api/catalog.api';
import { getProductCartFields, syncCartItems } from '../utils/cartSync';
import { resolveVolumePrice } from '../utils/pricing';
import { useAuth } from './AuthContext';

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  isDrawerOpen: boolean;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: Product, variant: ProductVariant, qty?: number) => void;
  updateQuantity: (variantId: number, qty: number) => void;
  removeItem: (variantId: number) => void;
  clearCart: () => void;
  /** Cambios de precio o stock detectados al poner el carrito al día. */
  notices: string[];
  dismissNotices: () => void;
  /** Actualiza precios y stock; devuelve true si algo cambió para el cliente. */
  syncCart: () => Promise<boolean>;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  // Aquí `precio_unitario` es el precio sin descuento por volumen.
  const [storedItems, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('jm_cart');
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [notices, setNotices] = useState<string[]>([]);

  const latestItems = useRef(storedItems);
  latestItems.current = storedItems;

  const syncCart = useCallback(async () => {
    const ids = [...new Set(latestItems.current.map((i) => i.id_producto))];
    if (ids.length === 0) return false;
    const { items: products } = await fetchProducts({
      ids: ids.join(','),
      limit: 100,
    });
    // Lo que se agregó durante la consulta ya trae datos actuales.
    const checked = latestItems.current.filter((i) =>
      ids.includes(i.id_producto),
    );
    const added = latestItems.current.filter(
      (i) => !ids.includes(i.id_producto),
    );
    const result = syncCartItems(checked, products);
    setItems([...result.items, ...added]);
    if (result.notices.length === 0) return false;
    setNotices(result.notices);
    return true;
  }, []);

  // El carrito guardado puede tener días: el precio y el stock ya cambiaron.
  useEffect(() => {
    void syncCart().catch(() => {});
  }, [syncCart]);

  useEffect(() => {
    localStorage.setItem('jm_cart', JSON.stringify(storedItems));
    if (user?.id_usuario && storedItems.length > 0) {
      http
        .post('/carts', {
          usuario_id: user.id_usuario,
          items: storedItems.map((i) => ({
            id_producto: i.id_producto,
            id_variante: i.id_variante,
            cantidad: i.cantidad,
          })),
        })
        .catch(() => {});
    }
  }, [storedItems, user]);

  const items = useMemo(
    () =>
      storedItems.map((i) => ({
        ...i,
        precio_unitario: resolveVolumePrice(
          i.precio_unitario,
          i.precios_volumen,
          i.cantidad,
        ),
      })),
    [storedItems],
  );

  const addItem = (product: Product, variant: ProductVariant, qty = 1) => {
    const unitPrice = Number(
      variant.precio_variante ?? product.precio_oferta ?? product.precio_base,
    );
    const img = resolveAssetUrl(
      variant.imagen_url ||
        product.imagen_principal ||
        product.imagenes?.[0]?.url,
    );

    setItems((prev) => {
      const existing = prev.find((i) => i.id_variante === variant.id_variante);
      if (existing) {
        return prev.map((i) =>
          i.id_variante === variant.id_variante
            ? {
                ...i,
                ...getProductCartFields(product),
                cantidad: Math.min(
                  i.cantidad + qty,
                  Math.max(variant.stock_actual, 1),
                ),
              }
            : i,
        );
      }
      return [
        ...prev,
        {
          id_producto: product.id_producto,
          id_variante: variant.id_variante,
          slug: product.slug,
          nombre: product.nombre,
          sku: variant.sku,
          color_nombre: variant.color_nombre,
          color_hex: variant.color_hex,
          imagen_url: img,
          precio_unitario: unitPrice,
          ...getProductCartFields(product),
          cantidad: qty,
          stock_disponible: variant.stock_actual,
        },
      ];
    });
    setIsDrawerOpen(true);
  };

  const updateQuantity = (variantId: number, qty: number) => {
    if (qty <= 0) {
      setItems((prev) => prev.filter((i) => i.id_variante !== variantId));
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.id_variante === variantId
          ? { ...i, cantidad: Math.min(qty, Math.max(i.stock_disponible, 1)) }
          : i,
      ),
    );
  };

  const removeItem = (variantId: number) => {
    setItems((prev) => prev.filter((i) => i.id_variante !== variantId));
  };

  const clearCart = () => {
    setItems([]);
    setNotices([]);
  };

  const totalItems = useMemo(
    () => items.reduce((sum, i) => sum + i.cantidad, 0),
    [items],
  );

  const subtotal = useMemo(
    () =>
      Number(
        items
          .reduce((sum, i) => sum + i.precio_unitario * i.cantidad, 0)
          .toFixed(2),
      ),
    [items],
  );

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        subtotal,
        isDrawerOpen,
        drawerOpen: isDrawerOpen,
        setDrawerOpen: setIsDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        notices,
        dismissNotices: () => setNotices([]),
        syncCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart debe usarse dentro de CartProvider');
  return ctx;
}
