import { memo } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoginPage from '../pages/Login/LoginPage';
import ProductDetailPage from '../pages/Products/ProductDetail/ProductDetailPage';
import CheckoutPage from '../pages/Checkout/CheckoutPage';
import DashboardLayout from '../pages/Dashboard/DashboardLayout';
import DashboardHome from '../pages/Dashboard/DashboardHome';
import ProductsPanel from '../pages/Dashboard/ProductsPanel';
import ComingSoon from '../pages/Dashboard/ComingSoon';

const ProtectedRoute = memo(({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
});

ProtectedRoute.displayName = 'ProtectedRoute';

const AppRouter = memo(() => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/products/1" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardHome />} />
          <Route path="products" element={<ProductsPanel />} />
          <Route path="progress" element={<ComingSoon />} />
          <Route path="assignments" element={<ComingSoon />} />
          <Route path="schedule" element={<ComingSoon />} />
          <Route path="resources" element={<ComingSoon />} />
          <Route path="reports" element={<ComingSoon />} />
          <Route path="certificates" element={<ComingSoon />} />
        </Route>

        <Route path="*" element={<Navigate to="/products/1" replace />} />
      </Routes>
    </BrowserRouter>
  );
});

AppRouter.displayName = 'AppRouter';

export default AppRouter;
