# JModulares Frontend

Tienda online y panel administrativo de **JModulares** (venta de sillas en Ecuador), desarrollada como SPA con **Vite**, **React 18**, **TypeScript** y **Material UI v6**.

## Funcionalidades Principales

### Tienda Pública (`/`)
- **Portada editorial**: Hero a ancho completo, sección de sillas más vendidas, bloque editorial destacado y carrusel horizontal dinámico de categorías (auto-avance cada 5 segundos con indicadores por categoría en base de datos).
- **Catálogo (`/tienda`)**: filtros por categoría, búsqueda, precio, color, material, disponibilidad y ofertas, guardados en la URL.
- **Elegir silla**: guía por preguntas en `/elegir-silla`, comparador en `/comparar`, `/favoritos` y vistas recientemente. Los favoritos solo aparecen con la sesión iniciada y cada cuenta tiene su lista. Todas las listas se guardan en el navegador (`localStorage`), no en el servidor.
- **Carga por páginas**: solo la portada va en la descarga inicial; las demás se declaran con `lazyPage` en `src/App.tsx`.
- **Ficha de producto (`/producto/:slug`)**: selector de variantes por color/SKU, stock en tiempo real, especificaciones ergonómicas, descuentos por volumen, reseñas de clientes, JSON-LD `Schema.org/Product` y botones de compra directa (Payphone / WhatsApp).
- **Carrito lateral persistente** con cálculo de barra de envío gratis y cotización rápida por WhatsApp.
- **Checkout en 3 pasos (`/checkout`)**: requiere inicio de sesión, pre-llena datos guardados de facturación/entrega, calcula envío por zona, valida cupones, exige aceptación legal y soporta Payphone, WhatsApp y Transferencia bancaria.
- **Cuenta y Seguimiento**:
  - Autenticación (`/login`, `/login?modo=registro`) y recuperación de contraseña por correo (`/recuperar-clave`).
  - **Mi Cuenta (`/mi-cuenta`)**: secciones de datos personales, facturación (cédula, RUC o pasaporte), entrega y contraseña, enlazables con `?seccion=`. Cada una se guarda por separado.
  - **Mis Pedidos (`/mis-pedidos`)** y **Rastreo (`/rastrear`)**: protegidos por JWT y propietarios de orden, con descarga autenticada de comprobante PDF.
- **Páginas legales y corporativas**: `/terminos`, `/privacidad` (LOPDP Ecuador; el texto está en `src/components/legal/privacyPolicy.ts` y debe actualizarse si se guarda un dato nuevo o cambia un proveedor), `/garantia-devoluciones`, cotización por volumen en `/empresas`, consultas en `/contacto` y `/preguntas-frecuentes`, que se administra en `/admin/preguntas`.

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
| `npm run lint` | Ejecuta ESLint sobre `src/` (incluye `max-lines: 300`) |

## Despliegue en Vercel

- **Framework Preset**: `Vite` (Directorio Raíz: `./`)
- **Variable de entorno**:
  ```env
  VITE_API_URL=https://tu-backend.vercel.app
  ```
- **Routing SPA**: el archivo `vercel.json` redirige a `/index.html` todas las rutas menos `/assets/`, para que recargar una página interna no dé 404.
- **Seguridad de compilación**: `vite.config.ts` desactiva `build.sourcemap` para no publicar archivos `.map` en producción.

## Regla de Calidad del Proyecto

Ningún archivo de código o configuración escrito a mano puede superar las **300 líneas**; ESLint lo valida en `src/` (`max-lines`). Si un archivo se acerca al límite, divídelo antes de añadir código:

- Un componente por archivo.
- Hooks en `src/hooks/` y utilidades en `src/utils/`.
- Exentos, por ser generados: `package-lock.json`, `dist/`, `node_modules/` y `logs/`.

Compruébalo antes de terminar una tarea; la salida debe estar vacía:

```bash
git ls-files -co --exclude-standard | grep -vE 'package-lock\.json|^dist/' | tr '\n' '\0' | xargs -0 wc -l | awk '$1>300 && $2!="total"'
```

Todos los iconos de la interfaz utilizan exclusivamente `@mui/icons-material`.
