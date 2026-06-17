import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Divider } from 'antd';
import { 
  Sparkles, 
  ShieldCheck, 
  Target, 
  Eye, 
  Award, 
  Users, 
  ArrowRight, 
  ChevronRight,
  CheckCircle2
} from 'lucide-react';

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto py-6 animate-in fade-in duration-500 space-y-12">
      
      {/* 1. HERO SECTION: KHỞI ĐẦU PHONG CÁCH */}
      <div className="relative rounded-[32px] overflow-hidden min-h-[350px] flex items-center p-6 sm:p-12 border border-white/20 shadow-2xl">
        <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069')] bg-cover bg-center" />
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-slate-900/80 via-slate-900/60 to-transparent" />
        
        <div className="relative z-10 max-w-xl space-y-4 text-white">
          <span className="text-[10px] font-black uppercase tracking-[4px] text-sky-400 bg-sky-500/10 px-3 py-1.5 rounded-full border border-sky-400/20 backdrop-blur-md">
            Câu chuyện thương hiệu
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight uppercase m-0">
            Kiến tạo không gian <br />Nâng tầm sống sang
          </h1>
          <p className="text-sm font-medium text-slate-300 leading-relaxed m-0">
            Rèm Nhà Việt không chỉ đơn thuần cung cấp những tấm vải cản sáng. Chúng tôi mang đến giải pháp nghệ thuật điều phối ánh sáng, bảo bọc sự riêng tư và tôn vinh phong cách kiến trúc thượng lưu cho tổ ấm của bạn.
          </p>
        </div>
      </div>

      {/* 2. CỘT ĐÔI: TẦM NHÌN & SỨ MỆNH */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Tầm nhìn */}
        <div className="glass-card p-6 sm:p-8 border-white/60 shadow-xl space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-600/10 text-blue-600 flex items-center justify-center">
            <Eye size={24} />
          </div>
          <h3 className="text-lg font-black uppercase text-slate-800 m-0 tracking-tight">Tầm nhìn chiến lược</h3>
          <p className="text-xs font-medium text-slate-500 leading-relaxed m-0">
            Trở thành thương hiệu dẫn đầu tại TP. Hồ Chí Minh trong lĩnh vực cung cấp và thi công các hệ rèm vải dệt cao cấp, rèm cầu vồng thông minh và giải pháp rèm tự động điều khiển từ xa. Chúng tôi định hướng số hóa quy trình dự toán giúp khách hàng an tâm tuyệt đối về chi phí trước khi lắp đặt.
          </p>
        </div>

        {/* Sứ mệnh */}
        <div className="glass-card p-6 sm:p-8 border-white/60 shadow-xl space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-600/10 text-emerald-600 flex items-center justify-center">
            <Target size={24} />
          </div>
          <h3 className="text-lg font-black uppercase text-slate-800 m-0 tracking-tight">Sứ mệnh cốt lõi</h3>
          <p className="text-xs font-medium text-slate-500 leading-relaxed m-0">
            Đồng hành cùng các chủ căn hộ, biệt thự cao cấp trong việc hoàn thiện thẩm mỹ nội thất tinh tế. Khách hàng chỉ cần chọn mẫu, mọi công đoạn từ khảo sát mặt bằng thực tế, mang Catalogue tận nhà cho đến may đo dập sóng chuẩn xác và bảo trì hậu mãi đều được phục vụ trọn gói chu đáo.
          </p>
        </div>
      </div>

      {/* 3. KHỐI THỐNG KÊ (NUMBERS TALK) */}
      <div className="bg-blue-600/5 border border-white/60 p-8 rounded-[28px] backdrop-blur-md">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl font-black text-blue-600">2000+</div>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Công trình hoàn thiện</div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl font-black text-blue-600">99%</div>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Khách hàng hài lòng</div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl font-black text-blue-600">24 Tháng</div>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Bảo hành trọn gói</div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl font-black text-blue-600">100%</div>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Khảo sát nhà miễn phí</div>
          </div>
        </div>
      </div>

      {/* 4. GIÁ TRỊ VÀNG (WHY CHOOSE US) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-4">
          <span className="text-[9px] font-black uppercase tracking-widest text-blue-600">Chuẩn mực dịch vụ</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase tracking-tight m-0">Tại sao khách hàng <br />tin chọn chúng tôi?</h2>
          <p className="text-xs font-medium text-slate-500 leading-relaxed m-0">
            Chúng tôi hiểu rằng mỗi căn hộ tại D-Aqua, D-Homme hay Thu Thiem Green House đều mang một nét cá tính đặc trưng riêng biệt của gia chủ. Chính vì thế, quy trình đo đạc bám sát thực tế là chìa khóa tạo nên phom rèm hoàn hảo.
          </p>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 bg-white/40 border border-white rounded-2xl flex items-start gap-3 shadow-xs">
            <CheckCircle2 size={18} className="text-blue-500 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-black text-slate-800 m-0 uppercase tracking-wide">Vải Tissue Nhập Khẩu</h4>
              <p className="text-[11px] font-medium text-slate-400 mt-1 m-0 leading-normal">Chất liệu vải tissue, chống bám bụi, cản nhiệt UV tuyệt đối 99%, an toàn cho trẻ nhỏ.</p>
            </div>
          </div>

          <div className="p-5 bg-white/40 border border-white rounded-2xl flex items-start gap-3 shadow-xs">
            <CheckCircle2 size={18} className="text-blue-500 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-black text-slate-800 m-0 uppercase tracking-wide">Công Nghệ May Dập Sóng</h4>
              <p className="text-[11px] font-medium text-slate-400 mt-1 m-0 leading-normal">Hệ thống sóng rèm luôn thẳng tắp, đều đặn định hình phom dáng ngay cả sau khi giặt là.</p>
            </div>
          </div>

          <div className="p-5 bg-white/40 border border-white rounded-2xl flex items-start gap-3 shadow-xs">
            <CheckCircle2 size={18} className="text-blue-500 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-black text-slate-800 m-0 uppercase tracking-wide">Minh Bạch Dự Toán</h4>
              <p className="text-[11px] font-medium text-slate-400 mt-1 m-0 leading-normal">Hệ máy tính giá thông minh giúp xem trước ngân sách tức thì, không phát sinh phụ phí.</p>
            </div>
          </div>

          <div className="p-5 bg-white/40 border border-white rounded-2xl flex items-start gap-3 shadow-xs">
            <CheckCircle2 size={18} className="text-blue-500 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-black text-slate-800 m-0 uppercase tracking-wide">Hỗ Trợ Tận Tâm 24/7</h4>
              <p className="text-[11px] font-medium text-slate-400 mt-1 m-0 leading-normal">Kỹ thuật viên mang mẫu thực tế đến đo đạc hoàn toàn miễn phí tại khu vực TP.HCM.</p>
            </div>
          </div>
        </div>
      </div>

      {/* 5. KHỐI CTA KHÉP KÍN LUỒNG */}
      <div className="glass-card p-6 sm:p-10 border-white/80 shadow-2xl text-center space-y-4 max-w-3xl mx-auto rounded-[32px]">
        <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center mx-auto shadow-md shadow-blue-500/20">
          <Sparkles size={20} fill="currentColor" />
        </div>
        <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight m-0">
          Trải nghiệm dịch vụ thi công rèm đẳng cấp
        </h3>
        <p className="text-xs font-medium text-slate-500 max-w-lg mx-auto leading-relaxed m-0">
          Đại vương chỉ cần để lại thông tin lời nhắn, đội ngũ kỹ thuật viên Rèm Nhà Việt sẽ mang hòm Catalogue chất liệu vải thực tế đến tận căn hộ phục vụ đo đạc tư vấn hoàn toàn miễn phí.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Button 
            type="primary" 
            size="large" 
            onClick={() => navigate('/contact')}
            icon={<ArrowRight size={15} />} 
            className="h-12 bg-blue-600 hover:bg-blue-700 font-black text-xs uppercase tracking-widest px-8 rounded-xl border-none shadow-md"
          >
            Liên hệ đặt lịch hẹn ngay
          </Button>
          <Button 
            size="large" 
            onClick={() => navigate('/products')}
            className="h-12 border-slate-200 hover:border-slate-400 text-slate-600 font-black text-xs uppercase tracking-widest px-8 rounded-xl bg-white/60"
          >
            Xem bộ sưu tập mẫu rèm
          </Button>
        </div>
      </div>

    </div>
  );
};

export default About;