import { useEffect, useLayoutEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { AppProvider } from '@/context/AppContext.jsx';
import HomePage from '@/pages/HomePage.jsx';
import AuthPage from '@/pages/AuthPage.jsx';
import AccountPage from '@/pages/AccountPage.jsx';
import NotFoundPage from '@/pages/NotFoundPage.jsx';
import CatalogPage from '@/pages/CatalogPage.jsx';
import ProductPage from '@/pages/ProductPage.jsx';
import NewsPage from '@/pages/NewsPage.jsx';
import CartPage from '@/pages/CartPage.jsx';
import AdminLayout from '@/features/admin/AdminLayout.jsx';
import DashboardPage from '@/features/admin/pages/DashboardPage.jsx';
import ProductsPage from '@/features/admin/pages/ProductsPage.jsx';
import PhonesPage from '@/features/admin/pages/PhonesPage.jsx';
import OrdersPage from '@/features/admin/pages/OrdersPage.jsx';
import LeadsPage from '@/features/admin/pages/LeadsPage.jsx';
import SeasonPage from '@/features/admin/pages/SeasonPage.jsx';
import InstallButton from '@/components/widgets/InstallButton.jsx';

/** Old links used #admin, #login… — send them to the real routes. */
const LEGACY = { '#admin': '/admin', '#login': '/login', '#register': '/register', '#account': '/account', '#reset': '/reset' };
function LegacyHashRedirect() {
  const navigate = useNavigate();
  const { hash } = useLocation();
  useEffect(() => { if (LEGACY[hash]) navigate(LEGACY[hash], { replace: true }); }, [hash, navigate]);
  return null;
}

/** Every new page opens at the top (links to a home-page section keep their own scrolling). */
function ScrollToTop() {
  const { pathname, search, state } = useLocation();
  useLayoutEffect(() => { if (!state?.scroll) window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname, search]);
  return null;
}

export default function App() {
  return (
    <AppProvider>
      <LegacyHashRedirect />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/news/:id" element={<NewsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/register" element={<AuthPage />} />
        <Route path="/reset" element={<AuthPage />} />
        <Route path="/account" element={<Navigate to="/account/me" replace />} />
        <Route path="/account/:view" element={<AccountPage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="phones" element={<PhonesPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="leads" element={<LeadsPage />} />
          <Route path="season" element={<SeasonPage />} />
        </Route>
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <InstallButton />
    </AppProvider>
  );
}
