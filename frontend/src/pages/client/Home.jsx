import React, { useEffect, useState } from 'react';
import { Button, Row, Col, Spin } from 'antd';
import { ArrowRight, Star, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import productService from '../../services/productService';
import { formatCurrency } from '../../utils/format';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const imageBaseUrl = import.meta.env.VITE_IMAGE_URL || 'http://localhost:5000/uploads';

  useEffect(() => {
    productService.getAll()
      .then(res => {
        if (res.success) setProducts(res.data.slice(0, 8));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    // FIX: Đổi bg-white sang bg-transparent để lộ lớp nền Gradient mượt mà từ file CSS
    <div className="bg-transparent min-h-screen animate-in fade-in duration-500">
      
      {/* 1. HERO SECTION - KHÔNG GIAN BAN ĐẦU SANG TRỌNG */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden rounded-[40px] border border-white/60 bg-white/30 backdrop-blur-md shadow-sm mb-12">
        {/* Khối hoa văn trang trí nghệ thuật mờ ảo */}
        <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-blue-200/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30vw] h-[30vw] rounded-full bg-cyan-200/20 blur-[100px]" />

        {/* Ảnh phối cảnh lớn bên phải (Chỉ hiển thị trên PC để tối ưu bố cục) */}
        <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block select-none">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-50/10 via-transparent to-transparent z-10" />
          <div className="absolute left-0 w-32 h-full bg-gradient-to-r from-white/10 to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=2070" 
            className="w-full h-full object-cover object-left rounded-r-[40px]" 
            alt="Rèm cửa hiện đại" 
          />
        </div>

        {/* Khối chữ giới thiệu thương hiệu */}
        <div className="container mx-auto px-6 sm:px-12 lg:px-20 relative z-20 grid grid-cols-1 lg:grid-cols-2">
          <div className="max-w-xl py-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-600/10 text-blue-600 font-bold text-xs uppercase tracking-widest mb-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <Sparkles size={14} fill="currentColor" /> Rèm Cửa Căn Hộ Cao Cấp
            </div>
            
            <h1 className="text-4xl sm:text-6xl font-black text-slate-900 mb-6 leading-[1.15] tracking-tight">
              Kiến tạo <span className="text-blue-600">ánh sáng</span> <br />
              Nâng tầm đẳng cấp
            </h1>
            
            <p className="text-slate-500 text-base sm:text-lg mb-10 font-medium leading-relaxed">
              Khám phá giải pháp rèm cửa tinh tế, tối ưu khả năng cản sáng và cách nhiệt tuyệt đối. Mang phong cách Modern Luxury Châu Âu vào ngôi nhà Việt.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link to="/products">
                <Button 
                  type="primary" 
                  size="large" 
                  className="h-14 px-8 rounded-2xl bg-blue-600 hover:bg-blue-700 font-bold text-base border-none shadow-lg shadow-blue-500/20 flex items-center gap-2"
                >
                  Xem bộ sưu tập <ArrowRight size={18} />
                </Button>
              </Link>
              <Button 
                size="large" 
                className="h-14 px-8 rounded-2xl border-white/60 text-blue-600 bg-white/60 backdrop-blur-xs font-bold text-base hover:border-blue-400 hover:text-blue-500 transition-all shadow-xs"
              >
                Nhận báo giá ngay
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DANH SÁCH SẢN PHẨM NỔI BẬT */}
      <section className="py-16 container mx-auto px-4 sm:px-6 lg:px-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-12">
          <div>
            <div className="text-blue-600 font-black text-xs uppercase tracking-wider mb-2">Sản phẩm nổi bật</div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-800 tracking-tight">Mẫu Rèm Mới Nhất</h2>
            <p className="text-slate-400 font-semibold mt-1">Hàng sẵn kho, cập nhật liên tục đón đầu xu hướng thiết kế nội thất 2026</p>
          </div>
          <Link 
            to="/products" 
            className="text-blue-600 font-black text-sm uppercase tracking-wider flex items-center gap-1 group/btn hover:text-blue-700 transition"
          >
            Xem tất cả sản phẩm 
            <ArrowRight size={16} className="transform group-hover/btn:translate-x-1.5 transition-transform" />
          </Link>
        </div>

        {/* FIX: Đổi thuộc tính lạc hậu tip="..." sang description="..." để xóa cảnh báo vàng */}
        <Spin spinning={loading} description="Đang lấy mẫu rèm mới...">
          <Row gutter={[24, 32]}>
            {products.map(p => (
              <Col xs={24} sm={12} md={8} lg={6} key={p.id}>
                <Link to={`/product/${p.slug}`}>
                  {/* Đồng bộ cấu hình viền ánh kính với ProductListPublic */}
                  <div className="group bg-white rounded-[28px] p-3 border border-white/60 hover:border-blue-200/60 shadow-xs hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full">
                    
                    {/* Vùng ảnh bo góc mềm mại tỉ lệ chuẩn */}
                    <div className="relative overflow-hidden rounded-[22px] h-72 bg-slate-50 flex-shrink-0">
                      <img 
                        src={`${imageBaseUrl}/${p.thumbnail}`} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        alt={p.name}
                        onError={(e) => { e.target.src = 'https://placehold.co/600x400?text=Rèm+Nhà+Việt'; }}
                      />
                      {/* Tag điểm đánh giá kính mờ */}
                      <div className="absolute top-3 right-3 bg-white/80 backdrop-blur px-2.5 py-1 rounded-full flex items-center gap-1 text-[11px] font-bold text-blue-600 shadow-xs border border-white/40">
                        <Star size={11} fill="currentColor" className="text-blue-500" /> Xu hướng
                      </div>
                    </div>

                    {/* Khối chữ hiển thị thông số */}
                    <div className="p-4 pt-5 flex flex-col flex-grow justify-between text-center">
                      <h3 className="text-base font-bold text-slate-800 group-hover:text-blue-600 truncate transition duration-300 m-0">
                        {p.name}
                      </h3>
                      <div className="mt-3 flex items-baseline justify-center gap-1">
                        <span className="text-blue-600 font-black text-xl">
                          {formatCurrency(p.price)}
                        </span>
                        <span className="text-slate-400 text-xs font-semibold">/{p.unit || 'm'}</span>
                      </div>
                    </div>

                  </div>
                </Link>
              </Col>
            ))}
          </Row>
        </Spin>
      </section>

    </div>
  );
};

export default Home;