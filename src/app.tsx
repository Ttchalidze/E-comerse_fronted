import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/navbar";
import ProductPage from "./pages/productsPage";
import LoginPage from "./pages/login";
import RegisterPage from "./pages/register";
import UserProductListing from "./pages/userProductListing";
import UserProductEdit from "./pages/userProductsEdit";
import CartPage from "./pages/cart";
import { useAuth, AuthProvider } from "./auth/auth";
import ProtectedRoute from "./components/protectedRoute";
import AdminPage from "./components/admin";
import ProfilePage from "./components/profile";

export default function App() {
  const { token } = useAuth();

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<ProductPage />} />
        <Route
          path="/login"
          element={token ? <Navigate to="/" /> : <LoginPage />}
        />
        <Route
          path="/register"
          element={token ? <Navigate to="/" /> : <RegisterPage />}
        />
        <Route
          path="/user-products"
          element={
            <ProtectedRoute>
              <UserProductListing />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user-products/new"
          element={
            <ProtectedRoute>
              <UserProductEdit />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user-products/:productId/edit"
          element={
            <ProtectedRoute>
              <UserProductEdit />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <CartPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}
