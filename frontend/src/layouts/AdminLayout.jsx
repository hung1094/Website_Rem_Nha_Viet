import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { Layout, Menu, ConfigProvider, theme, Button, Avatar, message } from 'antd';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  List, 
  Menu as MenuIcon, 
  ChevronLeft,
  LogOut,
  User,
  CalendarCheck,
  Users,
  MessageSquare,
  Layers 
} from 'lucide-react';

const { Header, Sider, Content } = Layout;

const AdminLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user')) || { full_name: 'Quản trị viên', role: 'admin' };

  const handleLogout = () => {
    localStorage.clear();
    message.success('Đã đăng xuất khỏi hệ thống quản trị!');
    window.location.href = '/';
  };

  const getSelectedKey = () => {
    const path = location.pathname;
    if (path.startsWith('/admin/products')) return '/admin/products';
    if (path.startsWith('/admin/categories')) return '/admin/categories';
    if (path.startsWith('/admin/orders')) return '/admin/orders';
    if (path.startsWith('/admin/users')) return '/admin/users'; 
    if (path.startsWith('/admin/contacts')) return '/admin/contacts';
    if (path.startsWith('/admin/constructions')) return '/admin/constructions'; 
    return '/admin';
  };

  const menuItems = [
    { key: '/admin', icon: <LayoutDashboard size={16} />, label: <Link to="/admin" className="font-black text-xs uppercase tracking-wider">Dashboard</Link> },
    { key: '/admin/products', icon: <ShoppingBag size={16} />, label: <Link to="/admin/products" className="font-black text-xs uppercase tracking-wider">Sản phẩm</Link> },
    { key: '/admin/categories', icon: <List size={16} />, label: <Link to="/admin/categories" className="font-black text-xs uppercase tracking-wider">Danh mục</Link> },
    { key: '/admin/orders', icon: <CalendarCheck size={16} />, label: <Link to="/admin/orders" className="font-black text-xs uppercase tracking-wider">Lịch khảo sát</Link> },
    { key: '/admin/users', icon: <Users size={16} />, label: <Link to="/admin/users" className="font-black text-xs uppercase tracking-wider">Tài khoản</Link> },
    { key: '/admin/contacts', icon: <MessageSquare size={16} />, label: <Link to="/admin/contacts" className="font-black text-xs uppercase tracking-wider">Hộp thư liên hệ</Link> },
    { key: '/admin/constructions', icon: <Layers size={16} />, label: <Link to="/admin/constructions" className="font-black text-xs uppercase tracking-wider">Công trình thực tế</Link> }, 
  ];

  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: '#2563eb',
          borderRadius: 16,
          fontFamily: '"Inter", sans-serif',
        },
        components: {
          Layout: {
            headerBg: 'transparent',
            siderBg: 'transparent',
            bodyBg: 'transparent',
          },
          Menu: {
            itemBg: 'transparent',
            itemSelectedBg: '#2563eb',
            itemColor: '#64748b',
            itemSelectedColor: '#ffffff',
            itemHoverColor: '#2563eb',
            itemHoverBg: 'rgba(37, 99, 235, 0.08)',
            itemMarginInline: 8,
            itemBorderRadius: 12,
          },
        },
      }}
    >
      <div className="relative min-h-screen overflow-hidden font-sans">
        <div className="fixed inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070')] bg-cover bg-center opacity-40 mix-blend-overlay" />
        <div className="fixed inset-0 z-0 bg-slate-50/50 backdrop-blur-xs" />

        <Layout className="relative z-10 min-h-screen !bg-transparent">
          <Sider
            trigger={null}
            collapsible
            collapsed={collapsed}
            width={260}
            collapsedWidth={80}
            className="!bg-white/40 backdrop-blur-2xl border-r border-white/40 !sticky top-0 h-screen overflow-hidden transition-all duration-300"
          >
            <div className={`flex items-center justify-center gap-3 overflow-hidden transition-all duration-300 ${collapsed ? 'py-6 px-2' : 'p-8'}`}>
              <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20 flex-shrink-0 font-black text-lg">
                V
              </div>
              {!collapsed && (
                <span className="text-sm font-black tracking-tight text-slate-900 whitespace-nowrap uppercase">
                  RÈM NHÀ VIỆT
                </span>
              )}
            </div>
            
            <Menu
              mode="inline"
              selectedKeys={[getSelectedKey()]}
              items={menuItems}
              className="border-none px-2"
            />

            <div className="absolute bottom-6 left-0 right-0 px-4">
              <Button 
                type="text" 
                danger 
                icon={<LogOut size={16} />} 
                onClick={handleLogout}
                className="w-full h-11 rounded-xl flex items-center justify-center gap-2 font-black text-xs uppercase tracking-wider bg-red-50/60 hover:bg-red-100/80 border border-red-200/20"
              >
                {!collapsed && 'Đăng xuất'}
              </Button>
            </div>
          </Sider>

          <Layout className="!bg-transparent">
            <Header className="!bg-white/40 backdrop-blur-md sticky top-0 z-20 flex items-center justify-between px-6 sm:px-10 h-20 border-b border-white/40 shadow-xs">
              <Button
                type="text"
                icon={collapsed ? <MenuIcon size={18} /> : <ChevronLeft size={18} />}
                onClick={() => setCollapsed(!collapsed)}
                className="hover:!bg-white/60 flex items-center justify-center w-10 h-10 rounded-xl text-slate-700 transition"
              />
              
              <div className="flex items-center gap-4">
                <div className="text-right leading-none hidden sm:block">
                  <p className="text-xs font-black text-slate-800 m-0 uppercase tracking-tight">{user.full_name}</p>
                  <p className="text-[9px] text-blue-600 font-black uppercase mt-1.5 m-0 tracking-widest">{user.role === 'admin' ? 'Quản trị viên' : 'Nhân viên'}</p>
                </div>
                <Avatar 
                  size={40} 
                  icon={<User size={18} />}
                  src={user.avatar ? `${import.meta.env.VITE_IMAGE_URL}/${user.avatar}` : null}
                  className="border-2 border-white shadow-md bg-blue-600 text-white flex items-center justify-center font-bold" 
                />
              </div>
            </Header>

            <PlatformContent />
          </Layout>
        </Layout>
      </div>
    </ConfigProvider>
  );
};

const PlatformContent = () => (
  <Content className="p-6 sm:p-8 md:p-10">
    <div className="glass-card min-h-[calc(100vh-160px)] p-6 sm:p-8 animate-in fade-in slide-in-from-bottom-3 duration-500">
      <Outlet />
    </div>
  </Content>
);

export default AdminLayout;