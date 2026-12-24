export interface Category {
  id_categoria: number;
  nombre: string;
  slug: string;
  descripcion?: string | null;
  imagen_url?: string | null;
  color_fondo: string;
  color_texto: string;
  orden: number;
  totalProductos?: number;
}

export interface ProductVariant {
  id_variante: number;
  id_producto: number;
  sku: string;
  color_nombre: string;
  color_hex: string;
  acabado?: string | null;
  precio_variante?: number | null;
  stock_actual: number;
  stock_minimo_alerta: number;
  ubicacion_bodega?: string;
  imagen_url?: string | null;
  activo: boolean;
  producto?: Product;
}

export interface ProductImage {
  id_imagen: number;
  url: string;
  alt_text?: string | null;
  orden: number;
  es_principal: boolean;
}

export interface Product {
  id_producto: number;
  nombre: string;
  slug: string;
  sku_base?: string | null;
  descripcion: string;
  precio_base: number;
  precio_oferta?: number | null;
  material: string;
  peso_soportado_kg?: number | null;
  peso_envio_kg?: number | null;
  dimensiones?: {
    alto_cm?: number;
    ancho_cm?: number;
    profundo_cm?: number;
    altura_asiento_min_cm?: number;
    altura_asiento_max_cm?: number;
  } | null;
  especificaciones?: {
    soporte_lumbar?: boolean;
    reposabrazos?: string;
    reclinacion?: string;
    piston?: string;
    base?: string;
    ruedas?: string;
  } | null;
  precios_volumen?: Array<{
    min_cantidad: number;
    precio_unitario: number;
  }> | null;
  requiere_armado: boolean;
  garantia_meses: number;
  es_destacado: boolean;
  etiqueta_promocion?: string | null;
  imagen_principal?: string | null;
  meta_title?: string | null;
  meta_description?: string | null;
  id_categoria: number;
  categoria?: Category;
  variantes: ProductVariant[];
  imagenes?: ProductImage[];
}

export interface PaginatedResponse<T> {
  items: T[];
  meta: {
    totalItems: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
  };
}

export interface CartItem {
  id_producto: number;
  id_variante: number;
  slug: string;
  nombre: string;
  sku: string;
  color_nombre: string;
  color_hex: string;
  imagen_url: string;
  precio_unitario: number;
  precios_volumen?: Product['precios_volumen'];
  peso_envio_kg?: number | null;
  cantidad: number;
  stock_disponible: number;
}

export interface StoreConfig {
  id_config?: number;
  nombre_tienda: string;
  slogan: string;
  cintillo_superior: string;
  whatsapp_numero: string;
  email_contacto: string;
  direccion_local: string;
  horario_atencion: string;
  iva_porcentaje: number;
  envio_gratis_desde: number;
  datos_bancarios?: {
    banco?: string;
    tipo_cuenta?: string;
    numero_cuenta?: string;
    titular?: string;
    ruc_cedula?: string;
  } | null;
  redes_sociales?: {
    instagram?: string;
    facebook?: string;
    tiktok?: string;
  } | null;
  banners_home?: {
    hero_badge?: string;
    hero_titulo?: string;
    hero_subtitulo?: string;
    hero_imagen_url?: string;
    hero_cta_texto?: string;
    hero_cta_url?: string;
  } | null;
  politicas_legales?: {
    terminos_condiciones?: string;
    politica_privacidad?: string;
    garantia_devoluciones?: string;
  } | null;
}

export interface ShippingZone {
  id_zona: number;
  provincia: string;
  ciudad: string;
  tarifa_base: number;
  recargo_por_kg: number;
  dias_entrega_estimados: string;
  activo: boolean;
}

export interface Coupon {
  id_cupon: number;
  codigo: string;
  tipo: 'PORCENTAJE' | 'MONTO_FIJO';
  valor: number;
  compra_minima: number;
  usos_maximos?: number | null;
  usos_actuales: number;
  fecha_expiracion?: string | null;
  activo: boolean;
}

export interface OrderDetail {
  id_detalle: number;
  id_producto: number | null;
  id_variante: number | null;
  nombre_producto: string;
  sku_variante: string | null;
  color_seleccionado: string | null;
  cantidad: number;
  precio_unitario: number;
  subtotal: number;
}

export interface Order {
  id_venta: number;
  codigo_orden: string;
  cliente_nombre: string;
  cliente_email: string;
  cliente_telefono: string;
  cliente_tipo_id?: string | null;
  cliente_identificacion?: string | null;
  cliente_razon_social?: string | null;
  tipo_entrega: 'RETIRO_LOCAL' | 'DOMICILIO';
  provincia?: string | null;
  ciudad?: string | null;
  direccion_entrega?: string | null;
  notas_pedido?: string | null;
  subtotal: number;
  descuento: number;
  costo_envio: number;
  impuesto_iva: number;
  total: number;
  metodo_pago: string;
  estado: string;
  stock_descontado?: boolean;
  /** Hasta cuándo se reserva el stock sin pago; null si no vence. */
  vence_en?: string | null;
  fecha_venta: string;
  payphone_payment_url?: string | null;
  detalles: OrderDetail[];
}

export interface User {
  id_usuario: number;
  nombre: string;
  email: string;
  telefono: string;
  rol: 'admin' | 'empleado' | 'cliente';
  tipo_identificacion?: string | null;
  identificacion?: string | null;
  razon_social?: string | null;
  provincia?: string | null;
  ciudad?: string | null;
  direccion_entrega?: string | null;
  fecha_registro?: string;
}

export interface CommentItem {
  id_resena: number;
  id_producto: number;
  calificacion: number;
  comentario: string;
  authorName: string;
  productName?: string;
  moderado?: boolean;
  fecha: string;
}

export interface Lead {
  id_lead: number;
  nombre: string;
  email: string;
  telefono: string;
  mensaje: string;
  estado: string;
  fecha: string;
}

export interface DashboardStats {
  totalSalesCount: number;
  confirmedSalesCount?: number;
  pendingOrdersCount?: number;
  averageOrderValue?: number;
  totalUsers: number;
  totalInventoryItems: number;
  lowStockItems: number;
  totalRevenue: number;
}

export interface SalesAnalytics {
  summary: {
    totalRevenue: number;
    confirmedOrders: number;
    totalOrders: number;
    totalUnits: number;
    averageOrderValue: number;
  };
  revenueByPeriod: Array<{ fecha: string; ingresos: number; pedidos: number }>;
  topProducts: Array<{ nombre: string; unidades: number; ingresos: number }>;
  byPaymentMethod: Array<{ metodo: string; pedidos: number; ingresos: number }>;
  byStatus: Array<{ estado: string; total: number }>;
}
