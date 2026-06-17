import React, { useEffect, useState } from 'react';
import { Row, Col, Spin, Empty } from 'antd';
import { Link } from 'react-router-dom';
import { Search, Star, Eye, Sparkles } from 'lucide-react';
import productService from '../../services/productService';
import categoryService from '../../services/categoryService';
import { formatCurrency } from '../../utils/format';

const ProductListPublic = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // States phục vụ bộ lọc đa điều kiện
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const imageBaseUrl = import.meta.env.VITE_IMAGE_URL || 'http://localhost:5000/uploads';

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [prodRes, catRes] = await Promise.all([
          productService.getAll(),
          categoryService.getAll()
        ]);
        
        if (prodRes.success) setProducts(prodRes.data);
        if (catRes.success) setCategories(catRes.data);
      } catch (error) {
        console.error("Lỗi khi tải danh sách sản phẩm:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Logic lọc sản phẩm đa điều kiện (Theo tên + Theo Danh mục)
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchText.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || String(product.category_id) === String(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-transparent min-h-screen py-12 animate-in fade-in duration-500">
      
      {/* 1. TIÊU ĐỀ PHÂN HỆ PHONG CÁCH LUXURY */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-600/10 text-blue-600 font-bold text-xs uppercase tracking-widest mb-4">
          <Sparkles size={13} fill="currentColor" /> Không Gian Sống Thượng Lưu
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-none">
          Bộ Sưu Tập Rèm Cao Cấp
        </h1>
        <p className="text-slate-400 font-medium mt-3 text-sm sm:text-base leading-relaxed">
          Khám phá giải pháp rèm cửa tinh tế, tối ưu khả năng cản sáng, cách nhiệt tuyệt đối và đón đầu các xu hướng thiết kế kiến trúc mới nhất.
        </p>
      </div>

      {/* 2. THANH BỘ LỌC CHUẨN GLASSMORPHISM VỚI TABS CO GIÃN THÔNG MINH */}
      <div className="glass-card p-4 sm:p-5 mb-12 flex flex-col md:flex-row gap-4 justify-between items-center shadow-xl shadow-blue-500/5">
        
        {/* Nút bấm Pills phân loại tùy biến thay cho Radio.Button */}
        <div className="flex gap-2 overflow-x-auto pb-1.5 md:pb-0 w-full md:w-auto scrollbar-none select-none">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-5 h-10 rounded-full font-bold text-xs uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center justify-center
              ${selectedCategory === 'all' 
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' 
                : 'bg-white/60 hover:bg-white text-slate-500 hover:text-slate-700 border border-white/60'}`}
          >
            Tất cả mẫu rèm
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 h-10 rounded-full font-bold text-xs uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center justify-center
                ${String(selectedCategory) === String(cat.id)
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' 
                  : 'bg-white/60 hover:bg-white text-slate-500 hover:text-slate-700 border border-white/60'}`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Ô Tìm kiếm nhanh phong cách kính mờ */}
        <div className="relative w-full md:w-80 flex-shrink-0">
          <span className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
            <Search size={18} />
          </span>
          <input
            type="text"
            placeholder="Tìm mẫu rèm căn hộ..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full h-11 pl-11 pr-10 rounded-full bg-white/60 focus:bg-white border border-white/60 focus:border-blue-400 focus:outline-hidden text-sm font-semibold text-slate-700 placeholder:text-slate-400 shadow-xs transition-all"
          />
          {searchText && (
            <button 
              onClick={() => setSearchText('')}
              className="absolute inset-y-0 right-4 flex items-center text-slate-400 hover:text-slate-600 text-xs font-bold"
            >
              Xóa
            </button>
          )}
        </div>
      </div>

      {/* 3. LƯỚI KHÔNG GIAN SẢN PHẨM KHỚP THEO CORE DESIGN */}
      <Spin spinning={loading} description="Đang chuẩn bị bộ sưu tập...">
        {filteredProducts.length > 0 ? (
          <Row gutter={[24, 32]}>
            {filteredProducts.map(product => (
              <Col xs={24} sm={12} md={8} lg={6} key={product.id}>
                <Link to={`/product/${product.slug}`}>
                  <div className="group bg-white rounded-[28px] p-3 border border-white/60 hover:border-blue-200/60 shadow-xs hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full">
                    
                    {/* Vùng ảnh tỉ lệ chuẩn hình khối */}
                    <div className="relative overflow-hidden rounded-[22px] h-72 bg-slate-50 flex-shrink-0">
                      <img
                        alt={product.name}
                        src={`${imageBaseUrl}/${product.thumbnail}`}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        onError={(e) => { e.target.src = 'https://placehold.co/600x400?text=Rèm+Nhà+Việt'; }}
                      />
                      
                      {/* Lớp mờ và Nút xem chi tiết khi Hover */}
                      <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                        <div className="w-12 h-12 bg-white text-blue-600 rounded-full flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-all duration-300">
                          <Eye size={20} />
                        </div>
                      </div>

                      {/* Tag trạng thái thiết kế */}
                      <div className="absolute top-3 right-3 bg-white/80 backdrop-blur px-2.5 py-1 rounded-full flex items-center gap-1 text-[11px] font-bold text-blue-600 border border-white/40 shadow-xs">
                        <Star size={11} fill="currentColor" className="text-blue-500" /> Xu hướng
                      </div>

                      {/* Mặt nạ hiển thị trạng thái Hết Hàng */}
                      {product.stock <= 0 && (
                        <div className="absolute inset-0 bg-white/75 backdrop-blur-xs flex items-center justify-center z-10">
                          <span className="bg-slate-900 text-white font-bold text-[10px] tracking-widest px-4 py-2 rounded-full uppercase">
                            Tạm hết hàng
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Vùng văn bản thông số sản phẩm */}
                    <div className="p-4 pt-5 flex flex-col flex-grow justify-between text-center">
                      <h3 className="text-base font-bold text-slate-800 group-hover:text-blue-600 transition duration-300 truncate m-0">
                        {product.name}
                      </h3>
                      
                      <div className="mt-3 flex items-baseline justify-center gap-1">
                        <span className="text-blue-600 font-black text-xl">
                          {formatCurrency(product.price)}
                        </span>
                        <span className="text-slate-400 text-xs font-semibold">/{product.unit || 'm'}</span>
                      </div>
                    </div>

                  </div>
                </Link>
              </Col>
            ))}
          </Row>
        ) : (
          !loading && (
            <div className="glass-card py-20 text-center shadow-inner">
              <Empty description={<span className="text-slate-400 font-bold text-sm">Không tìm thấy mẫu rèm nào khớp với bộ lọc của bạn.</span>} />
            </div>
          )
        )}
      </Spin>
    </div>
  );
};

export default ProductListPublic;