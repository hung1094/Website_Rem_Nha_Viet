import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { Layout, Button, Input, Divider } from 'antd';
import { Phone, Menu, Search, MapPin, Mail, MessageCircle, LogIn, ChevronRight } from 'lucide-react';
import HeaderProfile from '../components/HeaderProfile';

const { Header, Content, Footer } = Layout;

const HEADER_FROM = '#0ea5ff';
const HEADER_TO = '#2563eb';
const BORDER = 'rgba(255,255,255,0.2)';

// 🔥 ĐỒNG BỘ DATA SEEDING TỪ DATABASE ĐỂ ĐỒNG NHẤT HỆ THỐNG
const HOTLINE_SYSTEM = '0988.888.888';
const ADDRESS_SYSTEM = 'Số 123 Đường Nguyễn Thị Thập, Quận 7, TP. Hồ Chí Minh';

const ClientLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Đọc mã xác thực Token trực tiếp từ bộ nhớ đệm ứng dụng
  const token = localStorage.getItem('token');

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const navClass = (path) =>
    `px-5 h-10 rounded-full font-black text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center whitespace-nowrap cursor-pointer select-none
    ${
      isActive(path)
        ? `!bg-white !text-blue-600 shadow-md shadow-blue-900/20 scale-105`
        : `bg-white/10 hover:bg-white/20 !text-white border border-white/10 hover:scale-105`
    }`;

  return (
    <Layout className="min-h-screen bg-transparent font-sans">
      {/* HEADER */}
      <Header
        className="sticky top-0 z-50 px-4 md:px-20 h-20 flex items-center justify-between"
        style={{
          background: `linear-gradient(90deg, ${HEADER_FROM}, ${HEADER_TO})`,
          borderBottom: `1px solid ${BORDER}`,
          boxShadow: '0 10px 30px rgba(37,99,235,0.15)',
          backdropFilter: 'saturate(140%) blur(10px)',
        }}
      >
        {/* Khối Logo */}
        <Link to="/" className="flex items-center gap-3 group" aria-label="Trang chủ Rèm Nhà Việt">
          <div
            className="w-11 h-11 rounded-2xl flex items-center justify-center font-black text-2xl shadow-lg transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105"
            style={{ backgroundColor: '#fff', color: HEADER_TO }}
          >
            V
          </div>
          <div className="leading-tight">
            <h1 className="m-0 text-lg md:text-xl font-black tracking-tighter text-white">RÈM NHÀ VIỆT</h1>
          </div>
        </Link>

        {/* MENU ĐIỀU HƯỚNG CHÍNH */}
        <nav className="hidden md:flex items-center gap-2 bg-blue-950/20 p-1.5 rounded-full border border-white/15 shadow-inner backdrop-blur-md">
          <Link to="/" className={navClass("/")}>Trang chủ</Link>
          <Link to="/products" className={navClass("/products")}>Sản phẩm</Link>
          <Link to="/about" className={navClass("/about")}>Giới thiệu</Link>
          <Link to="/contact" className={navClass("/contact")}>Liên hệ</Link>
          <Link to="/construction" className={navClass("/construction")}>Công trình thực tế</Link>
        </nav>

        {/* CỤM CHỨC NĂNG HÀNH ĐỘNG HỆ THỐNG */}
        <div className="flex items-center gap-3">
          {/* Ô Tìm kiếm */}
          <div 
            className="hidden xl:flex items-center px-4 h-10 rounded-full gap-2 transition-all focus-within:bg-white/15"
            style={{ background: 'rgba(255,255,255,0.08)', border: `1px solid ${BORDER}` }}
          >
            <Search size={16} className="text-white opacity-80" />
            <Input
              variant="borderless"
              placeholder="Tìm mẫu rèm..."
              className="w-36 text-white placeholder:text-sky-100/60 text-xs font-bold p-0 bg-transparent"
            />
          </div>

          {/* Nút hành động nhanh (CTA) */}
          <Button
            type="default"
            onClick={() => navigate('/contact')}
            className="hidden lg:inline-flex items-center h-10 px-6 rounded-full font-black text-xs tracking-widest uppercase border-none hover:scale-105 transition-all shadow-md shadow-blue-900/10"
            style={{ background: '#fff', color: HEADER_TO }}
          >
            Tư vấn ngay
          </Button>

          {/* RẼ NHÁNH ĐIỀU KIỆN BIỂU THỨC */}
          {token ? (
            <HeaderProfile /> 
          ) : (
            <Button
              type="text"
              onClick={() => navigate('/auth')}
              icon={<LogIn size={16} />}
              className="h-10 px-5 rounded-full bg-white/10 hover:!bg-white/20 text-white border border-white/10 font-black text-xs uppercase tracking-widest flex items-center justify-center gap-1.5"
            >
              Đăng nhập
            </Button>
          )}

          {/* Nút bật menu trên thiết bị di động */}
          <Button
            type="text"
            icon={<Menu size={22} />}
            className="md:hidden text-white hover:bg-white/10 flex items-center justify-center w-10 h-10 rounded-full"
            aria-label="Mở menu"
          />
        </div>
      </Header>

      {/* TRUST BAR */}
      <div className="glass-nav border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-[10px] font-black uppercase tracking-widest text-white/90">
            <span>✓ Khảo sát tận nơi miễn phí</span>
            <span>✓ Thi công toàn TP.HCM</span>
            <span>✓ Bảo hành 24 tháng</span>
            <span>✓ 2000+ công trình hoàn thiện</span>
          </div>
        </div>
      </div>

      {/* CONTENT REGION */}
      <Content className="bg-transparent py-10">
        <div className="max-w-7xl mx-auto px-6">
          <Outlet />
        </div>
      </Content>

      {/* FOOTER */}
      <Footer className="bg-white/70 backdrop-blur-xl py-20 px-6 md:px-20 border-t border-slate-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-slate-600">
          <div className="space-y-4">
            <h3 className="font-black text-2xl text-blue-600 italic tracking-tighter">RÈM NHÀ VIỆT</h3>
            <p className="text-sm leading-relaxed font-medium">
              Chuyên cung cấp các giải pháp rèm cửa hiện đại, sang trọng cho căn hộ và biệt thự tại TP. Hồ Chí Minh.
            </p>
          </div>
          <div>
            <h4 className="font-black text-xs uppercase tracking-widest mb-6 text-slate-900">Bộ sưu tập</h4>
            <ul className="space-y-3 text-sm font-bold p-0 list-none">
              <li><Link to="/products" className="hover:text-blue-600 transition">Rèm vải cao cấp</Link></li>
              <li><Link to="/products" className="hover:text-blue-600 transition">Rèm cầu vồng</Link></li>
              <li><Link to="/products" className="hover:text-blue-600 transition">Rèm tự động</Link></li>
              {/* 🔥 ĐÃ ĐỒNG BỘ: Thêm liên kết vào chân trang */}
              <li><Link to="/construction" className="hover:text-blue-600 transition">Công trình thực tế</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-xs uppercase tracking-widest mb-6 text-slate-900">Hỗ trợ</h4>
            <ul className="space-y-3 text-sm font-bold p-0 list-none">
              <li><Link to="/contact" className="hover:text-blue-600 transition">Báo giá thi công</Link></li>
              <li><Link to="/contact" className="hover:text-blue-600 transition">Khảo sát tận nhà</Link></li>
              <li className="hover:text-blue-600 cursor-pointer">Chính sách bảo trì</li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-xs uppercase tracking-widest mb-6 text-slate-900">Liên hệ</h4>
            <div className="space-y-4 text-sm font-bold">
              <p className="flex items-center gap-3 m-0"><Phone size={16} className="text-blue-500" /> {HOTLINE_SYSTEM}</p>
              <p className="flex items-center gap-3 m-0"><Mail size={16} className="text-blue-500" /> hi@remnhaviet.com</p>
              <p className="flex items-center gap-3 m-0"><MapPin size={16} className="text-blue-500" /> {ADDRESS_SYSTEM}</p>
            </div>
          </div>
        </div>
        <Divider className="my-12 border-slate-200/50" />
        <p className="text-center text-[10px] font-black text-slate-400 uppercase tracking-[4px]">
          © {new Date().getFullYear()} Rèm Nhà VIỆT - Chất lượng kiến tạo niềm tin
        </p>
      </Footer>

      {/* FLOATING BUTTONS */}
      <div className="fixed right-6 bottom-6 flex flex-col gap-3 z-50">
        <Button
          shape="circle"
          size="large"
          onClick={() => window.location.href = `tel:${HOTLINE_SYSTEM.replace(/\./g, '')}`}
          className="bg-blue-600 text-white border-none shadow-2xl h-14 w-14 flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
          style={{ boxShadow: '0 12px 30px rgba(37,99,235,0.25)' }}
        >
          <Phone size={20} />
        </Button>
        <Button
          shape="circle"
          size="large"
          onClick={() => navigate('/contact')}
          className="bg-white text-blue-600 border border-slate-100 shadow-2xl h-14 w-14 flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
        >
          <MessageCircle size={20} />
        </Button>
      </div>
    </Layout>
  );
};

export default ClientLayout;