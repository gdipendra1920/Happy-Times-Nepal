import { BrowserRouter, Route, Routes } from "react-router-dom";
import React from "react";
import ProtectedRoute from "./components/Common/ProtectedRoute";
import UserLayout from "./components/Layout/UserLayout";
import Home from "./pages/Home";
import { Toaster } from "sonner";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Collectionpage from "./pages/Collectionpage";
import ProductDetail from "./components/Products/ProductDetail";
import Checkout from "./components/Cart/Checkout";
import OrderConformationPage from "./components/Products/OrderConformationPage";
import OrderDetailsPage from "./pages/OrderDetailsPage";
import MyOrderpage from "./pages/MyOrderpage";
import AdminLayout from "./components/Admin/AdminLayout";
import AdminHomePage from "./pages/AdminHomePage";
import UserManagement from "./components/Admin/UserManagement";
import ProductManagement from "./components/Admin/ProductManagement";
import EditProductPage from "./components/Admin/EditProductPage";
import OrderManagement from "./components/Admin/OrderManagement";
import PaymentSuccess from "./components/Cart/PaymentSuccess";

import { Provider } from "react-redux";
import store from "./redux/store";

const App = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Toaster position="top-right" />
        <Routes>
          {/* --- USER ROUTES --- */}
          <Route path="/" element={<UserLayout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="profile" element={<Profile />} />
            <Route path="collections/:category" element={<Collectionpage />} />
            <Route path="products/:id" element={<ProductDetail />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="payment-success" element={<PaymentSuccess />} />
            <Route path="order-confirmation" element={<OrderConformationPage />} />
            <Route path="order/:id" element={<OrderDetailsPage />} />
            <Route path="my-orders" element={<MyOrderpage />} />
          </Route>

          {/* --- ADMIN ROUTES --- */}
          {/* Fixed: Wrapped the admin routes inside the ProtectedRoute + AdminLayout correctly */}
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute role="admin">
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            {/* These pages will now show up inside your AdminLayout */}
            <Route index element={<AdminHomePage />} />
            <Route path="users" element={<UserManagement />} />
            <Route path="products" element={<ProductManagement />} />
            <Route path="products/:id/edit" element={<EditProductPage />} />
            <Route path="orders" element={<OrderManagement />} />
          </Route>

        </Routes>
      </BrowserRouter>
    </Provider>
  );
};

export default App; 
