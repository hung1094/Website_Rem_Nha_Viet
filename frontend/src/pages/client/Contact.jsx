import React, { useState } from 'react';
import { Form, Input, Button, message, Divider } from 'antd';
import { MapPin, Phone, Mail, Clock, User, Send } from 'lucide-react'; 
import contactService from '../../services/contactService';

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const onFinish = async (values) => { 
    setLoading(true);
    try {
      const res = await contactService.submitContact(values);
      if (res.success) {
        message.success(res.message || "Gửi thông tin liên hệ thành công! Kỹ thuật viên sẽ gọi lại cho bạn.");
        form.resetFields(); 
      }
    } catch (err) {
      message.error(err.response?.data?.message || "Gửi lời nhắn thất bại, vui lòng kiểm tra lại mạng!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-6 animate-in fade-in duration-500 space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 uppercase">Liên hệ tư vấn lắp đặt</h1>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Đội ngũ kỹ thuật viên Rèm Nhà Việt luôn sẵn sàng phục vụ 24/7</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* CỘT TRÁI: THÔNG TIN SHOWROOM KÍNH MỜ */}
        <div className="lg:col-span-5 space-y-4 bg-blue-600/5 border border-white/60 p-6 sm:p-8 rounded-[26px] backdrop-blur-md">
          <h3 className="text-sm font-black uppercase text-blue-600 tracking-wider m-0">Showroom Rèm Nhà Việt</h3>
          <p className="text-xs font-medium text-slate-500 leading-relaxed m-0">Đại vương có thể ghé trực tiếp showroom để trải nghiệm tận tay các chất liệu vải tissue cản sáng, chống UV cao cấp hoặc để lại thông tin để nhân viên tới đo đạc tận nhà miễn phí.</p>
          
          <Divider className="my-2 border-slate-100" />
          
          <div className="space-y-4 pt-2">
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-white shadow-xs flex items-center justify-center text-blue-600 flex-shrink-0"><MapPin size={18} /></div>
              <div><div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Địa chỉ trung tâm</div><div className="text-xs font-black text-slate-800 mt-0.5">Số 123 Đường Nguyễn Thị Thập, Quận 7, TP. Hồ Chí Minh</div></div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-white shadow-xs flex items-center justify-center text-blue-600 flex-shrink-0"><Phone size={18} /></div>
              <div><div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Hotline tổng đài</div><div className="text-xs font-black text-blue-600 mt-0.5">0988.888.888</div></div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-white shadow-xs flex items-center justify-center text-blue-600 flex-shrink-0"><Mail size={18} /></div>
              <div><div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Hòm thư điện tử</div><div className="text-xs font-black text-slate-800 mt-0.5">hi@remnhaviet.com</div></div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-white shadow-xs flex items-center justify-center text-blue-600 flex-shrink-0"><Clock size={18} /></div>
              <div><div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Thời gian làm việc</div><div className="text-xs font-black text-slate-800 mt-0.5">Mở cửa từ 08:00 – 21:00 (Cả Thứ 7 & Chủ Nhật)</div></div>
            </div>
          </div>
        </div>

        {/* CỘT PHẢI: FORM GỬI LỜI NHẮN */}
        <div className="lg:col-span-7 glass-card p-6 sm:p-8 border-white/80 shadow-xl">
          <Form form={form} onFinish={onFinish} layout="vertical" className="space-y-1">
            
            {/* 🔥 ĐÃ SỬA: Làm sạch cú pháp rules */}
            <Form.Item name="name" label={<span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Họ và tên của bạn</span>} rules={[{ required: true, message: 'Vui lòng điền họ tên!' }]}>
              <Input prefix={<User size={16} className="text-slate-400 mr-1" />} placeholder="Ví dụ: Hoàng Mạnh Hùng" className="h-11 rounded-xl font-semibold border-slate-200" />
            </Form.Item>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* 🔥 ĐÃ SỬA: Làm sạch cú pháp rules */}
              <Form.Item name="phone" label={<span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Số điện thoại liên hệ</span>} rules={[{ required: true, message: 'Vui lòng điền số điện thoại!' }]}>
                <Input prefix={<Phone size={16} className="text-slate-400 mr-1" />} placeholder="090XXXXXXXX" className="h-11 rounded-xl font-semibold border-slate-200" />
              </Form.Item>
              <Form.Item name="email" label={<span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Địa chỉ Email (Nếu có)</span>}>
                <Input prefix={<Mail size={16} className="text-slate-400 mr-1" />} placeholder="name@example.com" className="h-11 rounded-xl font-semibold border-slate-200" />
              </Form.Item>
            </div>

            <Form.Item name="message" label={<span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Yêu cầu tư vấn cụ thể của bạn</span>}>
              {/* 🔥 ĐÃ SỬA: Gỡ bỏ prefix lỗi của Input.TextArea */}
              <Input.TextArea rows={4} placeholder="Ví dụ: Tôi cần tư vấn lắp rèm vải cản sáng 2 lớp cho chung cư D-Aqua căn 2 phòng ngủ..." className="rounded-xl p-3 font-semibold border-slate-200" />
            </Form.Item>

            <div className="pt-2">
              <Button type="primary" htmlType="submit" loading={loading} icon={<Send size={15} />} className="h-12 w-full sm:w-auto bg-blue-600 font-black text-xs uppercase tracking-widest px-8 rounded-xl border-none shadow-md shadow-blue-500/10 hover:bg-blue-700 flex items-center justify-center gap-2">
                Gửi lời nhắn tư vấn
              </Button>
            </div>
          </Form>
        </div>

      </div>
    </div>
  );
};

export default Contact;