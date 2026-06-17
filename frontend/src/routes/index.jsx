import React from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';

// Layouts
import AdminLayout from '../layouts/AdminLayout';
import ClientLayout from '../layouts/ClientLayout';

// Auth & Protection
import Auth from '../pages/auth/Auth';

// Admin Pages
import Dashboard from '../pages/admin/Dashboard';
import ProductList from '../pages/admin/products/ProductList';
import ProductForm from '../pages/admin/products/ProductForm';
import ProductDetail from '../pages/admin/products/ProductDetail';
import CategoryList from '../pages/admin/categories/CategoryList';
import CategoryForm from '../pages/admin/categories/CategoryForm';
import OrderList from '../pages/admin/orders/OrderList'; 
import UserList from '../pages/admin/users/UserManagement'; 
import ContactList from '../pages/admin/contacts/ContactList'; 
import ConstructionList from '../pages/admin/constructions/ConstructionList';
import ConstructionForm from '../pages/admin/constructions/ConstructionForm';

// Client Pages
import Home from '../pages/client/Home';
import Profile from '../pages/client/Profile';
import ProductListPublic from '../pages/client/ProductListPublic';
import ProductDetailPublic from '../pages/client/ProductDetailPublic';
import Contact from '../pages/client/Contact';
import About from '../pages/client/About';
import Construction from '../pages/client/Construction'; // 🚀 ĐÃ SỬA: Bổ sung import trang công trình phía khách


// ==========================================
// COMPONENT BẢO VỆ ROUTE (PRIVATE ROUTE)
// ==========================================
const PrivateRoute = ({ allowedRoles }) => {
  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');

  // Nếu chưa đăng nhập -> Đẩy về trang Auth
  if (!token || !user) {
    return <Navigate to="/auth" replace />;
  }

  // Nếu đã đăng nhập nhưng không đúng quyền -> Đẩy về trang chủ khách hàng
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  // Nếu thỏa mãn tất cả -> Cho phép truy cập vào các Route con
  return <Outlet />;
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* ================= GIAO DIỆN NGƯỜI DÙNG (CLIENT) ================= */}
      <Route path="/" element={<ClientLayout />}>
        <Route index element={<Home />} />
        <Route path="profile" element={<Profile />} />
        <Route path="products" element={<ProductListPublic />} />
        <Route path="product/:slug" element={<ProductDetailPublic />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} /> 
        <Route path="construction" element={<Construction />} /> {/* 🚀 BỔ SUNG: Tuyến đường xem công trình của khách */}
      </Route>

      {/* ================= TRANG ĐĂNG NHẬP / ĐĂNG KÝ ================= */}
      <Route path="/auth" element={<Auth />} />

      {/* ================= GIAO DIỆN QUẢN TRỊ (ADMIN) - ĐƯỢC BẢO VỆ ================= */}
      <Route element={<PrivateRoute allowedRoles={['admin']} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          
          {/* Quản lý Sản phẩm */}
          <Route path="products" element={<ProductList />} />
          <Route path="products/create" element={<ProductForm />} />
          <Route path="products/edit/:id" element={<ProductForm />} />
          <Route path="products/detail/:id" element={<ProductDetail />} />

          {/* Quản lý Danh mục */}
          <Route path="categories" element={<CategoryList />} />
          <Route path="categories/create" element={<CategoryForm />} />
          <Route path="categories/edit/:id" element={<CategoryForm />} />

          {/* Quản lý Đơn hàng */}
          <Route path="orders" element={<OrderList />} />

          {/* Quản lý Tài khoản */}
          <Route path="users" element={<UserList />} />
          
          {/* Quản lý Liên hệ */}
          <Route path="contacts" element={<ContactList />} />

          {/* Quản lý Công trình thực tế */}
          <Route path="constructions" element={<ConstructionList />} /> {/* 🚀 BỔ SUNG */}
          <Route path="constructions/create" element={<ConstructionForm />} /> {/* 🚀 BỔ SUNG */}
          <Route path="constructions/edit/:id" element={<ConstructionForm />} /> {/* 🚀 BỔ SUNG */}
        </Route>
      </Route>

      {/* ================= TRANG LỖI 404 ================= */}
      <Route path="*" element={
        <div className="flex h-screen flex-col items-center justify-center font-bold text-slate-500 bg-slate-50">
          <div className="glass-card p-12 flex flex-col items-center shadow-2xl border-white/40">
            <h1 className="text-9xl m-0 opacity-20 text-blue-600">404</h1>
            <p className="text-xl mt-4 text-slate-800">Trang này không tồn tại rồi đại vương ơi!</p>
            <button 
              onClick={() => window.location.href = '/'}
              className="mt-8 px-10 py-4 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all font-black text-xs uppercase tracking-widest"
            >
              Quay về trang chủ
            </button>
          </div>
        </div>
      } />
    </Routes>
  );
};

export default AppRoutes;