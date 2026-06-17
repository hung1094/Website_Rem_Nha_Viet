import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link, useLocation } from 'react-router-dom'; // 🔥 ĐÃ THÊM: useLocation
import { Button, Divider, Spin, Empty, InputNumber, Tag, message, Input } from 'antd'; 
import { 
  Phone, 
  ShieldCheck, 
  Truck, 
  Sparkles, 
  HelpCircle, 
  Calculator, 
  Ruler, 
  CheckCircle2,
  Layers,
  FlameKindling,
  ChevronRight,
  Eye,
  Boxes,
  CalendarCheck 
} from 'lucide-react';
import productService from '../../services/productService';
import estimatorService from '../../services/estimatorService';
import orderService from '../../services/orderService'; 
import { formatCurrency } from '../../utils/format';

const ProductDetailPublic = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation(); // 🔥 ĐÃ THÊM: Hook lấy thông tin URL hiện tại
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState('');

  const [width, setWidth] = useState(1.5); 
  const [height, setHeight] = useState(2.6); 
  
  const [estimation, setEstimation] = useState(null);
  const [isCalcing, setIsCalcing] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const imageBaseUrl = import.meta.env.VITE_IMAGE_URL || 'http://localhost:5000/uploads';

  // 🚀 ĐÃ BỔ SUNG: Bẫy hiệu năng tự động bung Modal khi quay về sau khi đăng nhập
  useEffect(() => {
    if (location.state?.autoOpenBooking && localStorage.getItem('token')) {
      setIsModalOpen(true); // Bung modal nhập địa chỉ lên luôn
      
      // Xoá vết cờ hiệu trên URL để nếu user F5 lại trang thì modal không bị tự bung ra nữa
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  useEffect(() => {
    setLoading(true);
    productService.getBySlug(slug)
      .then(res => {
        if (res.success) {
          setProduct(res.data);
          if (res.data.thumbnail) setActiveImage(res.data.thumbnail);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Lỗi tải chi tiết sản phẩm:", err);
        setLoading(false);
      });
  }, [slug]);

  useEffect(() => {
    if (!product) return;

    setIsCalcing(true);
    estimatorService.calculatePrice(product.id, width, height)
      .then(res => {
        if (res.success) {
          setEstimation(res.data);
        }
        setIsCalcing(false);
      })
      .catch((err) => {
        console.error("Lỗi máy tính giá tự động:", err);
        setIsCalcing(false);
      });
  }, [product, width, height]);

  // 🔥 ĐÃ CẬP NHẬT: Hàm găm đường dẫn hiện tại và cờ hiệu tự bung vào state điều hướng
  const handleOpenBookingModal = () => {
    const token = localStorage.getItem('token');
    const loggedInUser = localStorage.getItem('user');

    if (!token || !loggedInUser) {
      message.warning("Vui lòng đăng nhập tài khoản để đặt lịch hẹn mang mẫu khảo sát miễn phí tận nhà!");
      
      // Truyền thông tin trang hiện tại qua biến from và dắt theo cờ hiệu mở tự động
      navigate('/auth', { 
        state: { 
          from: location.pathname, 
          autoOpenBooking: true 
        } 
      });
      return;
    }
    setIsModalOpen(true);
  };

  const handleConfirmBooking = async () => {
    if (!address.trim()) return message.error("Vui lòng nhập địa chỉ căn hộ rõ ràng để nhân viên mang mẫu vải đến!");
    if (!estimation) return message.error("Dữ liệu dự toán chưa xử lý xong, vui lòng đợi trong giây lát!");

    setSubmitting(true);
    try {
      await orderService.bookSurvey({
        address,
        note: note || `Yêu cầu đo đạc tư vấn thực tế mẫu rèm: ${product.name}`,
        total_amount: estimation.total_amount,
        product_id: product.id,
        width: width,
        height: product.unit === 'm' ? 3.2 : height, 
        price: product.price
      });

      message.success("Đặt lịch đo đạc xem mẫu tại nhà thành công! Kỹ thuật viên sẽ liên hệ bạn ngay.");
      setIsModalOpen(false);
      setAddress('');
      setNote('');
    } catch (err) {
      message.error(err.response?.data?.message || "Có lỗi xảy ra khi đặt lịch hẹn!");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Spin size="large" description="Đang mở hộp bộ sưu tập vải cao cấp..." />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center m-8">
        <div className="glass-card p-12 text-center max-w-md shadow-lg">
          <Empty description={<span className="text-slate-400 font-bold">Mẫu rèm này không tồn tại hoặc đã ngừng kinh doanh.</span>} />
          <Button type="primary" onClick={() => navigate('/products')} className="mt-6 rounded-full bg-blue-600 border-none px-6 font-bold">Quay lại danh sách</Button>
        </div>
      </div>
    );
  }

  const fullAlbum = product.thumbnail 
    ? [product.thumbnail, ...(Array.isArray(product.images) ? product.images : [])] 
    : [];

  return (
    <div className="bg-transparent min-h-screen py-6 animate-in fade-in duration-500">
      
      {/* BREADCRUMB */}
      <div className="mb-8 flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-wider select-none">
        <Link to="/" className="hover:text-blue-600 transition">Trang chủ</Link>
        <ChevronRight size={12} />
        <Link to="/products" className="hover:text-blue-600 transition">Sản phẩm</Link>
        <ChevronRight size={12} />
        <span className="text-slate-600 truncate">{product.name}</span>
      </div>

      <div className="glass-card p-4 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        {/* CỘT TRÁI */}
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
          <div className="relative overflow-hidden rounded-[26px] border border-white/60 bg-slate-50 shadow-md group/img aspect-[3/4]">
            <img src={`${imageBaseUrl}/${activeImage}`} alt={product.name} className="w-full h-full object-cover transition-all duration-500" onError={(e) => { e.target.src = 'https://placehold.co/600x800?text=Premium+Curtain'; }} />
            <div className="absolute top-4 left-4 bg-white/80 backdrop-blur px-3 py-1.5 rounded-full flex items-center gap-1.5 text-[11px] font-black text-blue-600 border border-white/40 shadow-xs uppercase tracking-wider z-10">
              <Sparkles size={12} fill="currentColor" /> Xu hướng 2026
            </div>
          </div>

          {fullAlbum.length > 1 && (
            <div className="space-y-2">
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1"><Eye size={12} /> Click để xem các góc vải thực tế:</span>
              <div className="flex flex-wrap gap-2.5 pt-1 overflow-x-auto pb-2 custom-scrollbar">
                {fullAlbum.map((img, index) => (
                  <button key={index} type="button" onClick={() => setActiveImage(img)} className={`w-18 h-18 rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-white p-0 shadow-xs flex-shrink-0 ${activeImage === img ? 'border-blue-600 scale-105 shadow-md shadow-blue-500/10' : 'border-white/80 opacity-65 hover:opacity-100'}`}><img src={`${imageBaseUrl}/${img}`} alt="slide" className="w-full h-full object-cover" /></button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* CỘT PHẢI */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-black uppercase tracking-widest text-blue-600 bg-blue-50/60 px-3 py-1 rounded-full border border-blue-100/50">
                {product.category_name || 'Bộ sưu tập rèm độc quyền'}
              </span>
              <Tag color={product.stock > 0 ? 'success' : 'error'} className="!text-[10px] !font-black uppercase tracking-wider !px-2.5 !py-0.5 border-none !rounded-full m-0 flex items-center gap-1">
                <Boxes size={12} />
                {product.stock > 0 ? `Còn hàng (Kho: ${product.stock} ${product.unit || 'm'})` : 'Tạm hết hàng'}
              </Tag>
            </div>
            
            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight m-0">
              {product.name}
            </h1>
            <div className="flex items-baseline gap-1.5 pt-1">
              <span className="text-2xl sm:text-3xl font-black text-blue-600">{formatCurrency(product.price)}</span>
              <span className="text-slate-400 text-sm font-semibold">/ {product.unit || 'm'} <span className="text-xs font-medium text-slate-400/80">(Giá đã gồm phụ kiện)</span></span>
            </div>
          </div>

          <Divider className="my-0 border-slate-100" />

          {/* CHẤT LIỆU */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">Thông số chất liệu</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="bg-white/40 border border-white/60 rounded-2xl p-3 flex items-center gap-3 shadow-xs"><div className="w-9 h-9 rounded-xl bg-blue-600/10 text-blue-600 flex items-center justify-center"><ShieldCheck size={18} /></div><div><div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Cản sáng</div><div className="text-xs font-black text-slate-800">95% - 100%</div></div></div>
              <div className="bg-white/40 border border-white/60 rounded-2xl p-3 flex items-center gap-3 shadow-xs"><div className="w-9 h-9 rounded-xl bg-orange-600/10 text-orange-600 flex items-center justify-center"><FlameKindling size={18} /></div><div><div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Cách nhiệt</div><div className="text-xs font-black text-slate-800">Tia UV 99%</div></div></div>
              <div className="bg-white/40 border border-white/60 rounded-2xl p-3 flex items-center gap-3 shadow-xs col-span-2 sm:col-span-1"><div className="w-9 h-9 rounded-xl bg-emerald-600/10 text-emerald-600 flex items-center justify-center"><Layers size={18} /></div><div><div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Chất liệu</div><div className="text-xs font-black text-slate-800">Sợi dệt cao cấp</div></div></div>
            </div>
          </div>

          {/* MÁY TÍNH GIÁ DỰ TOÁN */}
          <div className="bg-[#F1F3F5]/60 border border-white/80 rounded-3xl p-5 shadow-inner space-y-4">
            <div className="flex items-center gap-2 text-slate-800">
              <Calculator size={18} className="text-blue-600" />
              <h2 className="text-sm font-black uppercase tracking-wider m-0">Dự toán chi phí lắp đặt</h2>
              {isCalcing && <Spin size="small" className="ml-2" />}
            </div>

            <div className="p-3 bg-white/60 border border-white rounded-xl text-xs font-bold text-slate-600">
              Phương thức: {product.unit === 'm' ? (
                <span className="text-blue-600 uppercase font-black">Hệ rèm vải dệt dập sóng (Tính theo m ngang)</span>
              ) : (
                <span className="text-emerald-600 uppercase font-black">Hệ rèm xếp lớp gọn / cuốn (Tính theo m² diện tích)</span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  <Ruler size={12} /> Chiều rộng ô cửa (m)
                </label>
                <InputNumber min={0.5} max={20} step={0.1} value={width} onChange={(val) => setWidth(val || 1)} className="w-full h-11 rounded-xl border-slate-200 font-bold text-slate-800 !flex !items-center" />
              </div>

              <div>
                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  <Ruler size={12} /> Chiều cao ô cửa (m)
                </label>
                <InputNumber
                  min={0.5}
                  max={5}
                  step={0.1}
                  value={product.unit === 'm' ? 3.2 : height} 
                  disabled={product.unit === 'm'} 
                  onChange={(val) => setHeight(val || 2.6)}
                  className="w-full h-11 rounded-xl border-slate-200 font-bold text-slate-800 !flex !items-center disabled:bg-slate-100/50 disabled:text-slate-400"
                />
                {product.unit === 'm' && (
                  <span className="text-[10px] font-bold text-slate-400 mt-1 block italic">* Khổ vải tissue tissue cố định 3.2m</span>
                )}
              </div>
            </div>

            {estimation && (
              <div className="mt-5 pt-4 border-t border-slate-200/60 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center sm:text-left">Chi phí dự toán tạm tính</div>
                  <div className="text-2xl font-black text-slate-900 mt-0.5 text-center sm:text-left animate-in fade-in">
                    {formatCurrency(estimation.total_amount)}
                  </div>
                </div>
                
                <div className="text-center sm:text-right text-[10px] font-bold text-slate-400 leading-normal max-w-xs bg-white/40 p-2.5 rounded-xl border border-white/40">
                  {estimation.note}
                </div>
              </div>
            )}
          </div>

          {/* MÔ TẢ CHẤT LIỆU */}
          <div className="space-y-2">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider flex items-center gap-2"><Sparkles size={14} className="text-amber-500" /> Mô tả chất liệu mẫu</h3>
            <p className="text-slate-600 leading-relaxed text-sm whitespace-pre-line bg-white/40 p-4 rounded-2xl border border-white/60 shadow-xs m-0 font-medium">{product.description || "Mẫu rèm cao cấp sở hữu chất liệu sợi dệt mật độ cao, tối ưu khả năng chống nắng, cản nhiệt tốt, bảo vệ sức khỏe gia đình bạn."}</p>
          </div>

          {/* CTA */}
          <div className="pt-2 flex flex-col sm:flex-row gap-4">
            <Button 
              type="primary" 
              size="large" 
              icon={<CalendarCheck size={18} />} 
              onClick={handleOpenBookingModal} 
              className="h-14 bg-blue-600 hover:bg-blue-700 font-black text-xs uppercase tracking-widest rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 border-none sm:flex-1 animate-pulse"
            >
              Đặt lịch hẹn xem mẫu tại nhà
            </Button>
            <Button size="large" icon={<HelpCircle size={18} />} className="h-14 border-slate-200 hover:border-slate-400 text-slate-600 font-black text-xs uppercase tracking-widest rounded-2xl flex items-center justify-center bg-white/60 backdrop-blur-xs shadow-xs">Nhận báo giá qua Zalo</Button>
          </div>

          {/* HỆ THỐNG CAM KẾT */}
          <div className="bg-blue-50/30 border border-blue-100/50 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-bold text-blue-900/80">
            <div className="flex items-center gap-2"><CheckCircle2 size={15} className="text-blue-500 flex-shrink-0" /> Bảo hành 24 tháng toàn hệ thống</div>
            <div className="flex items-center gap-2"><CheckCircle2 size={15} className="text-blue-500 flex-shrink-0" /> Khảo sát và mang mẫu Catalogue tận nhà miễn phí</div>
            <div className="flex items-center gap-2"><CheckCircle2 size={15} className="text-blue-500 flex-shrink-0" /> Thi công lắp đặt chuẩn xác tại khu vực TP.HCM</div>
            <div className="flex items-center gap-2"><CheckCircle2 size={15} className="text-blue-500 flex-shrink-0" /> Tối ưu chi phí khi thi công số lượng lớn căn hộ</div>
          </div>

        </div>
      </div>

      {/* MODAL GLASSMORPHISM POPUP NHẬP LIỆU ĐỊA CHỈ ĐẶT LỊCH */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-300">
          <div className="bg-white/80 backdrop-blur-xl border border-white p-6 sm:p-8 rounded-3xl shadow-2xl max-w-md w-full space-y-4 animate-in zoom-in-95 duration-300">
            <div>
              <h3 className="text-base font-black uppercase text-slate-800 m-0 tracking-tight">Thông tin địa chỉ hẹn đo</h3>
              <p className="text-[11px] font-bold text-slate-400 mt-1">Hệ thống sẽ sử dụng số điện thoại của tài khoản để liên hệ xác nhận lịch.</p>
            </div>
            
            <div className="space-y-3">
              <div>
                <label className="block text-[10px] font-black uppercase text-slate-400 tracking-wider mb-1">Địa chỉ thi công lắp đặt thực tế</label>
                <Input.TextArea 
                  placeholder="Số căn hộ, mã phòng, toà tháp chung cư (Ví dụ: Căn 18-05 Block B, Thu Thiem Green House, TP. Thủ Đức)..." 
                  rows={3} 
                  value={address} 
                  onChange={(e) => setAddress(e.target.value)} 
                  className="rounded-xl p-3 font-semibold text-slate-700 border-slate-200 focus:border-blue-500" 
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-slate-400 tracking-wider mb-1">Lời nhắn / Yêu cầu giờ giấc hẹn gặp</label>
                <Input 
                  placeholder="Ví dụ: Chỉ rảnh vào chiều Thứ 7 hoặc ngày Chủ Nhật..." 
                  value={note} 
                  onChange={(e) => setNote(e.target.value)} 
                  className="h-11 rounded-xl px-3 font-semibold border-slate-200 focus:border-blue-500" 
                />
              </div>
            </div>

            {estimation && (
              <div className="bg-blue-600/5 p-4 rounded-xl border border-blue-600/10 text-[11px] font-bold text-slate-500 space-y-1">
                <div>Mẫu rèm: <span className="text-slate-800 font-black">{product.name}</span></div>
                <div>Thông số: <span className="text-slate-800 font-black">{width}m {product.unit === 'm2' ? `x ${height}m` : ''}</span></div>
                <div>Dự toán chi phí: <span className="text-blue-600 font-black">{formatCurrency(estimation.total_amount)}</span></div>
              </div>
            )}

            <div className="flex gap-2 pt-2">
              <Button onClick={() => setIsModalOpen(false)} className="h-11 rounded-xl flex-1 font-bold text-xs uppercase tracking-wider">Hủy lịch</Button>
              <Button type="primary" loading={submitting} onClick={handleConfirmBooking} className="h-11 bg-blue-600 hover:bg-blue-700 rounded-xl flex-1 font-black text-xs uppercase tracking-wider border-none shadow-md">Xác nhận hẹn lịch</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailPublic;