# JModulares Frontend

Tienda online y panel administrativo de **JModulares** (venta de sillas en Ecuador), desarrollada como SPA con **Vite**, **React 18**, **TypeScript** y **Material UI v6**.

## Funcionalidades Principales

### Tienda Pública (`/`)
- **Portada editorial**: Hero a ancho completo, sección de sillas más vendidas, bloque editorial destacado y carrusel horizontal dinámico de categorías (auto-avance cada 5 segundos con indicadores por categoría en base de datos).
- **Catálogo (`/tienda`)**: filtros por categoría, búsqueda, rango de precio, disponibilidad y ordenamiento.
- **Ficha de producto (`/producto/:slug`)**: selector de variantes por color/SKU, stock en tiempo real, especificaciones ergonómicas, descuentos por volumen, reseñas de clientes, JSON-LD `Schema.org/Product` y botones de compra directa (Payphone / WhatsApp).
- **Carrito lateral persistente** con cálculo de barra de envío gratis y cotización rápida por WhatsApp.
- **Checkout en 3 pasos (`/checkout`)**: requiere inicio de sesión, pre-llena datos guardados de facturación/entrega, calcula envío por zona, valida cupones, exige aceptación legal y soporta Payphone, WhatsApp y Transferencia bancaria.
- **Cuenta y Seguimiento**:
  - Autenticación (`/login`, `/login?modo=registro`) y recuperación de contraseña por correo (`/recuperar-clave`).
  - **Mi Cuenta (`/mi-cuenta`)**: edición de datos personales, Cédula/RUC, Razón Social, dirección predeterminada y cambio de contraseña.
  - **Mis Pedidos (`/mis-pedidos`)** y **Rastreo (`/rastrear`)**: protegidos por JWT y propietarios de orden, con descarga autenticada de comprobante PDF.
- **Páginas legales y corporativas**: `/terminos`, `/privacidad` (LOPDP Ecuador), `/garantia-devoluciones` y cotización corporativa en `/contacto`.

### Panel Administrativo (`/admin`)
- **Dashboard y Reportes (`/admin`)**: KPIs, gráficas de ingresos por fecha, top 5 sillas más vendidas, desglose por método de pago/estado, filtros de rango de fechas, alertas de stock bajo y exportación CSV.
- **CRUD completo conectado a PostgreSQL**:
  - Categorías (`/admin/categorias`) — sincronizadas al instante con el carrusel del Home.
  - Sillas, galería de imágenes y variantes SKU (`/admin/productos`).
  - Inventario rápido por SKU (`/admin/inventario`).
  - Ventas e historial de pedidos con detalle, estados, link Payphone, PDF y exportación CSV (`/admin/pedidos`).
  - Moderación y edición de reseñas (`/admin/resenas`).
  - Gestión de usuarios y roles (`/admin/usuarios`).
  - Configuración general, Hero Home, datos bancarios, políticas legales, zonas de envío y cupones activos/pasados (`/admin/configuracion`).
  - Leads y solicitudes corporativas CRM (`/admin/leads`).

## Requisitos Previos

- Node.js `>= 20`
- Backend `jmodulares_back` en ejecución (local o desplegado)

## Configuración Local

1. Instalar dependencias:
   ```bash
   npm install
   ```

2. Crear `.env` a partir de `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Para desarrollo local:
   ```env
   VITE_API_URL=http://localhost:3000
   ```

3. Levantar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   Disponible en `http://localhost:5173`.

## Scripts Disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia Vite en modo desarrollo (puerto `5173`) |
| `npm run build` | Verifica tipos (`tsc -b`) y genera el bundle en `dist/` (sin archivos `.map`) |
| `npm run preview` | Previsualiza localmente el build de producción |
| `npm run lint` | Ejecuta ESLint sobre `src/` (incluye `max-lines: 350`) |

## Despliegue en Vercel

- **Framework Preset**: `Vite` (Directorio Raíz: `./`)
- **Variable de entorno**:
  ```env
  VITE_API_URL=https://tu-backend.vercel.app
  ```
- **Routing SPA**: el archivo `vercel.json` redirige `/(.*)` a `/index.html` para evitar errores 404 al recargar rutas internas.
- **Seguridad de compilación**: `vite.config.ts` desactiva `build.sourcemap` para no publicar archivos `.map` en producción.

## Regla de Calidad del Proyecto

Ningún archivo en `src/` puede superar las **350 líneas totales**, validado por ESLint (`max-lines`), y todos los iconos de la interfaz utilizan exclusivamente `@mui/icons-material`.
