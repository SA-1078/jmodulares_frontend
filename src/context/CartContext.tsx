import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { CartItem, Product, ProductVariant } from '../types/models';
import { http, resolveAssetUrl } from '../api/http';
import { fetchProductBySlug } from '../api/catalog.api';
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
}

const CartContext = createContext<CartContextValue | null>(null);

function getProductCartFields(product: Product) {
  return {
    precios_volumen: product.precios_volumen ?? null,
    peso_envio_kg: product.peso_envio_kg ?? null,
  };
}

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

  // Carritos guardados antes de incluir precios por volumen y peso.
  useEffect(() => {
    const slugs = new Set(
      storedItems
        .filter((i) => i.precios_volumen === undefined)
        .map((i) => i.slug),
    );
    slugs.forEach((slug) => {
      void fetchProductBySlug(slug)
        .then((product) =>
          setItems((prev) =>
            prev.map((i) =>
              i.id_producto === product.id_producto
                ? { ...i, ...getProductCartFields(product) }
                : i,
            ),
          ),
        )
        .catch(() => {});
    });
    // Solo al cargar: los productos que se agregan después ya traen los datos.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
        i.id_variante === variantId ? { ...i, cantidad: qty } : i,
      ),
    );
  };

  const removeItem = (variantId: number) => {
    setItems((prev) => prev.filter((i) => i.id_variante !== variantId));
  };

  const clearCart = () => setItems([]);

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
