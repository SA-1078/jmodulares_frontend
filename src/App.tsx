import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { StoreLayout } from './components/layout/StoreLayout';
import { HomePage } from './pages/store/HomePage';
import { CatalogPage } from './pages/store/CatalogPage';
import { ProductDetailPage } from './pages/store/ProductDetailPage';
import { CheckoutPage } from './pages/store/CheckoutPage';
import { PaymentResponsePage } from './pages/store/PaymentResponsePage';
import { TrackOrderPage } from './pages/store/TrackOrderPage';
import { ContactPage } from './pages/store/ContactPage';
import { AuthPage } from './pages/store/AuthPage';
import { ForgotPasswordPage } from './pages/store/ForgotPasswordPage';
import { AccountProfilePage } from './pages/store/AccountProfilePage';
import { LegalPage } from './pages/store/LegalPage';
import { MyOrdersPage } from './pages/store/MyOrdersPage';
import { AdminLayout } from './components/admin/AdminLayout';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminCategoriesPage } from './pages/admin/AdminCategoriesPage';
import { AdminProductsPage } from './pages/admin/AdminProductsPage';
import { AdminInventoryPage } from './pages/admin/AdminInventoryPage';
import { AdminOrdersPage } from './pages/admin/AdminOrdersPage';
import { AdminReviewsPage } from './pages/admin/AdminReviewsPage';
import { AdminUsersPage } from './pages/admin/AdminUsersPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';
import { AdminLeadsPage } from './pages/admin/AdminLeadsPage';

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
          <Route path="/contacto" element={<ContactPage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/recuperar-clave" element={<ForgotPasswordPage />} />
          <Route path="/mi-cuenta" element={<AccountProfilePage />} />
          <Route path="/mis-pedidos" element={<MyOrdersPage />} />
          <Route path="/terminos" element={<LegalPage type="terminos_condiciones" />} />
          <Route path="/privacidad" element={<LegalPage type="politica_privacidad" />} />
          <Route path="/garantia-devoluciones" element={<LegalPage type="garantia_devoluciones" />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="categorias" element={<AdminCategoriesPage />} />
          <Route path="productos" element={<AdminProductsPage />} />
          <Route path="inventario" element={<AdminInventoryPage />} />
          <Route path="pedidos" element={<AdminOrdersPage />} />
          <Route path="resenas" element={<AdminReviewsPage />} />
          <Route path="usuarios" element={<AdminUsersPage />} />
          <Route path="configuracion" element={<AdminSettingsPage />} />
          <Route path="leads" element={<AdminLeadsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
