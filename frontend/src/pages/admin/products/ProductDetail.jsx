import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Button, Tag, Divider, Row, Col, Skeleton, Empty } from 'antd';
import { ArrowLeft, Edit, Calendar, Package, Layers, DollarSign, Info } from 'lucide-react';
import productService from '../../../services/productService';
import { formatCurrency } from '../../../utils/format';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const imageBaseUrl = import.meta.env.VITE_IMAGE_URL || 'http://localhost:5000/uploads';

  useEffect(() => {
    // SỬA LỖI: Đổi từ getOne thành getById để khớp với productService
    productService.getById(id)
      .then(res => {
        if (res.success) {
          setProduct(res.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Lỗi lấy chi tiết:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="p-10"><Skeleton active avatar paragraph={{ rows: 10 }} /></div>;
  if (!product) return (
    <div className="p-20 flex flex-col items-center justify-center glass-card">
      <Empty description="Không tìm thấy thông tin mẫu rèm này" />
      <Button onClick={() => navigate('/admin/products')} className="mt-4">Quay lại danh sách</Button>
    </div>
  );

  return (
    <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
      {/* Header điều hướng */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Button 
            icon={<ArrowLeft size={18} />} 
            onClick={() => navigate('/admin/products')}
            className="!flex items-center justify-center border-white/40 bg-white/20 backdrop-blur-md hover:!bg-white/50"
          />
          <div>
            <h2 className="text-2xl font-bold text-slate-800 m-0">Chi tiết sản phẩm</h2>
            <p className="text-slate-500 text-[10px] uppercase tracking-widest">Mã quản lý kho: #{product.id}</p>
          </div>
        </div>
        <Link to={`/admin/products/edit/${id}`}>
          <Button type="primary" icon={<Edit size={18} />} className="rounded-xl flex items-center gap-2 h-11 px-6 shadow-lg shadow-blue-500/20 border-none">
            Chỉnh sửa thông tin
          </Button>
        </Link>
      </div>

      <Row gutter={[32, 32]}>
        {/* CỘT TRÁI: HÌNH ẢNH SHOWCASE */}
        <Col xs={24} lg={10}>
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-[40px] blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
            <div className="relative glass-card p-3 overflow-hidden">
              <img 
                src={`${imageBaseUrl}/${product.thumbnail}`} 
                alt={product.name}
                className="w-full h-[450px] object-cover rounded-[30px] shadow-2xl transition-transform duration-700 group-hover:scale-105"
                onError={(e) => { e.target.src = 'https://placehold.co/600x400?text=No+Image'; }}
              />
              <div className="absolute top-8 right-8">
                <Tag color={product.stock > 0 ? 'cyan' : 'volcano'} className="!m-0 !px-4 !py-1 !text-sm !font-bold !rounded-full border-none shadow-xl backdrop-blur-md">
                  {product.stock > 0 ? 'Đang kinh doanh' : 'Hết hàng'}
                </Tag>
              </div>
            </div>
          </div>
        </Col>

        {/* CỘT PHẢI: THÔNG SỐ KỸ THUẬT */}
        <Col xs={24} lg={14}>
          <div className="space-y-6">
            <div>
              <span className="text-blue-600 font-black tracking-widest text-xs uppercase bg-blue-50 px-3 py-1 rounded-lg">
                Loại: {product.category_name || 'Chưa phân loại'}
              </span>
              <h1 className="text-4xl font-black text-slate-800 mt-4 leading-tight">{product.name}</h1>
              <div className="flex items-center gap-6 mt-4">
                <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
                  <Calendar size={14} /> Cập nhật: {new Date(product.updated_at || product.created_at).toLocaleDateString('vi-VN')}
                </div>
                <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
                  <Package size={14} /> SKU: {product.sku || 'N/A'}
                </div>
              </div>
            </div>

            <div className="glass-card p-8 !bg-white/40 backdrop-blur-xl border-white/60 shadow-xl shadow-blue-500/5">
              <div className="grid grid-cols-2 gap-8 text-center sm:text-left">
                <div>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 mb-2">
                    <DollarSign size={14} /> Giá niêm yết
                  </p>
                  <p className="text-3xl font-black text-blue-600 m-0">{formatCurrency(product.price)}</p>
                </div>
                <div className="border-l border-white/40 pl-8">
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 mb-2">
                    <Layers size={14} /> Tồn kho thực tế
                  </p>
                  <p className="text-3xl font-black text-slate-700 m-0">
                    {product.stock} <span className="text-xs font-normal text-slate-400 uppercase">{product.unit || 'm'}</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Info size={20} className="text-blue-500" /> Mô tả mẫu rèm
              </h3>
              <div className="glass-card p-6 !bg-white/20 border-dashed border-white/40">
                <p className="text-slate-600 leading-relaxed text-base italic whitespace-pre-line m-0">
                  {product.description || "Chưa có mô tả chi tiết cho mẫu rèm này. Vui lòng cập nhật để khách hàng dễ theo dõi hơn."}
                </p>
              </div>
            </div>
          </div>
        </Col>
      </Row>

      {/* PHẦN DƯỚI: NỘI DUNG CHI TIẾT */}
      <div className="mt-12 p-10 glass-card !bg-white/30">
        <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
           Tư vấn & Thông số kỹ thuật
        </h3>
        <Divider className="!my-6 border-white/30" />
        <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
           <p>Dòng sản phẩm <strong>{product.name}</strong> hiện đang là lựa chọn ưu tiên tại khu vực Thủ Đức và Quận 9 nhờ khả năng cản nhiệt tốt. </p>
           <ul className="list-disc pl-5 space-y-2 mt-4">
              <li><strong>Độ cản sáng:</strong> 95% - 100% (Tùy màu sắc).</li>
              <li><strong>Chất liệu:</strong> Sợi tổng hợp cao cấp, chống bám bụi.</li>
              <li><strong>Độ bền màu:</strong> Trên 10 năm trong điều kiện trong nhà.</li>
           </ul>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;