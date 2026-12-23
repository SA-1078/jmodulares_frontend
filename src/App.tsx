import { Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { StoreLayout } from './components/layout/StoreLayout';
import { PageErrorBoundary } from './components/layout/PageErrorBoundary';
import { PageLoader } from './components/layout/PageLoader';
import { HomePage } from './pages/store/HomePage';
import { lazyPage } from './utils/lazyPage';

// Solo la portada va en la descarga inicial.
const ChairGuidePage = lazyPage(
  () => import('./pages/store/ChairGuidePage'),
  'ChairGuidePage',
);
const ComparePage = lazyPage(
  () => import('./pages/store/ComparePage'),
  'ComparePage',
);
const FavoritesPage = lazyPage(
  () => import('./pages/store/FavoritesPage'),
  'FavoritesPage',
);
const CatalogPage = lazyPage(
  () => import('./pages/store/CatalogPage'),
  'CatalogPage',
);
const ProductDetailPage = lazyPage(
  () => import('./pages/store/ProductDetailPage'),
  'ProductDetailPage',
);
const CheckoutPage = lazyPage(
  () => import('./pages/store/CheckoutPage'),
  'CheckoutPage',
);
const PaymentResponsePage = lazyPage(
  () => import('./pages/store/PaymentResponsePage'),
  'PaymentResponsePage',
);
const TrackOrderPage = lazyPage(
  () => import('./pages/store/TrackOrderPage'),
  'TrackOrderPage',
);
const BusinessPage = lazyPage(
  () => import('./pages/store/BusinessPage'),
  'BusinessPage',
);
const ContactPage = lazyPage(
  () => import('./pages/store/ContactPage'),
  'ContactPage',
);
const FaqPage = lazyPage(() => import('./pages/store/FaqPage'), 'FaqPage');
const NotFoundPage = lazyPage(
  () => import('./pages/store/NotFoundPage'),
  'NotFoundPage',
);
const AuthPage = lazyPage(() => import('./pages/store/AuthPage'), 'AuthPage');
const ForgotPasswordPage = lazyPage(
  () => import('./pages/store/ForgotPasswordPage'),
  'ForgotPasswordPage',
);
const AccountProfilePage = lazyPage(
  () => import('./pages/store/AccountProfilePage'),
  'AccountProfilePage',
);
const LegalPage = lazyPage(
  () => import('./pages/store/LegalPage'),
  'LegalPage',
);
const MyOrdersPage = lazyPage(
  () => import('./pages/store/MyOrdersPage'),
  'MyOrdersPage',
);
const AdminLayout = lazyPage(() => import('./components/admin/AdminLayout'), 'AdminLayout');
const AdminDashboardPage = lazyPage(
  () => import('./pages/admin/AdminDashboardPage'),
  'AdminDashboardPage',
);
const AdminCategoriesPage = lazyPage(
  () => import('./pages/admin/AdminCategoriesPage'),
  'AdminCategoriesPage',
);
const AdminProductsPage = lazyPage(
  () => import('./pages/admin/AdminProductsPage'),
  'AdminProductsPage',
);
const AdminInventoryPage = lazyPage(
  () => import('./pages/admin/AdminInventoryPage'),
  'AdminInventoryPage',
);
const AdminOrdersPage = lazyPage(
  () => import('./pages/admin/AdminOrdersPage'),
  'AdminOrdersPage',
);
const AdminReviewsPage = lazyPage(
  () => import('./pages/admin/AdminReviewsPage'),
  'AdminReviewsPage',
);
const AdminUsersPage = lazyPage(
  () => import('./pages/admin/AdminUsersPage'),
  'AdminUsersPage',
);
const AdminSettingsPage = lazyPage(
  () => import('./pages/admin/AdminSettingsPage'),
  'AdminSettingsPage',
);
const AdminLeadsPage = lazyPage(
  () => import('./pages/admin/AdminLeadsPage'),
  'AdminLeadsPage',
);
const AdminFaqPage = lazyPage(
  () => import('./pages/admin/AdminFaqPage'),
  'AdminFaqPage',
);

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<StoreLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/tienda" element={<CatalogPage />} />
          <Route path="/producto/:slug" element={<ProductDetailPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/pago/respuesta" element={<PaymentResponsePage />} />
          <Route path="/rastrear" element={<TrackOrderPage />} />
          <Route path="/favoritos" element={<FavoritesPage />} />
          <Route path="/comparar" element={<ComparePage />} />
          <Route path="/elegir-silla" element={<ChairGuidePage />} />
          <Route path="/empresas" element={<BusinessPage />} />
          <Route path="/contacto" element={<ContactPage />} />
          <Route path="/preguntas-frecuentes" element={<FaqPage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/recuperar-clave" element={<ForgotPasswordPage />} />
          <Route path="/mi-cuenta" element={<AccountProfilePage />} />
          <Route path="/mis-pedidos" element={<MyOrdersPage />} />
          <Route path="/terminos" element={<LegalPage type="terminos_condiciones" />} />
          <Route path="/privacidad" element={<LegalPage type="politica_privacidad" />} />
          <Route path="/garantia-devoluciones" element={<LegalPage type="garantia_devoluciones" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route
          path="/admin"
          element={
            <PageErrorBoundary resetKey="admin">
              <Suspense fallback={<PageLoader />}>
                <AdminLayout />
              </Suspense>
            </PageErrorBoundary>
          }
        >
          <Route index element={<AdminDashboardPage />} />
          <Route path="categorias" element={<AdminCategoriesPage />} />
          <Route path="productos" element={<AdminProductsPage />} />
          <Route path="inventario" element={<AdminInventoryPage />} />
          <Route path="pedidos" element={<AdminOrdersPage />} />
          <Route path="resenas" element={<AdminReviewsPage />} />
          <Route path="usuarios" element={<AdminUsersPage />} />
          <Route path="configuracion" element={<AdminSettingsPage />} />
          <Route path="leads" element={<AdminLeadsPage />} />
          <Route path="preguntas" element={<AdminFaqPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
