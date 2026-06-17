import React, { useState } from 'react';
import { Form, Input, Button, Checkbox, message, Divider } from 'antd';
import { User, Lock, Mail, ArrowRight, Phone, ShieldCheck } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom'; // 🔥 ĐÃ THÊM: useLocation
import authService from '../../services/authService';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation(); // 🔥 ĐÃ THÊM: Hook lấy ví hành trình dắt từ trang sản phẩm sang

  const onFinish = async (values) => {
    setLoading(true);
    try {
      if (isLogin) {
        // Xử lý Đăng nhập
        const res = await authService.login(values.username, values.password);
        if (res.success) {
          message.success(`Chào mừng ${res.user.full_name} đã quay trở lại!`);
          
          // Lưu token và thông tin người dùng vào localStorage
          const redirectPath = location.state?.from || '/';
          
          // Trả khách về trang cũ, mang theo nguyên vẹn cờ hiệu autoOpenBooking
          navigate(redirectPath, { state: location.state }); 
        }
      } else {
        // Xử lý Đăng ký
        const res = await authService.register(values);
        if (res.success) {
          message.success('Đăng ký thành công! Hãy đăng nhập ngay.');
          setIsLogin(true); 
        }
      }
    } catch (error) {
      message.error(error.response?.data?.message || 'Có lỗi xảy ra, vui lòng thử lại!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="glass-card w-full max-w-5xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 shadow-2xl min-h-[600px]">
        
        {/* Banner bên trái */}
        <div className="hidden lg:block relative">
           <img src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=2070" className="absolute inset-0 w-full h-full object-cover" alt="Banner" />
           <div className="absolute inset-0 bg-gradient-to-t from-blue-600/90 to-transparent flex flex-col justify-end p-12">
              <h2 className="text-white text-3xl font-black italic">RÈM NHÀ VIỆT</h2>
              <p className="text-blue-50 text-sm mt-2 opacity-80">Kiến tạo không gian, nâng tầm đẳng cấp.</p>
           </div>
        </div>

        {/* Form bên phải */}
        <div className="p-8 sm:p-12 flex flex-col justify-center bg-white/60 backdrop-blur-xl">
          <div className="mb-8">
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">
              {isLogin ? 'Chào mừng quay trở lại' : 'Tạo tài khoản mới'}
            </h3>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1.5">Hệ thống quản lý Rèm Nhà Việt</p>
          </div>

          <Form layout="vertical" onFinish={onFinish} className="space-y-4">
            <Form.Item name="username" rules={[{ required: true, message: 'Vui lòng nhập tên đăng nhập!' }]}>
              <Input prefix={<User size={18} className="text-slate-400 mr-2" />} placeholder="Tên đăng nhập" className="h-12 rounded-xl border-slate-200" />
            </Form.Item>

            {!isLogin && (
              <>
                <Form.Item name="email" rules={[{ type: 'email', message: 'Email không hợp lệ!' }]}>
                  <Input prefix={<Mail size={18} className="text-slate-400 mr-2" />} placeholder="Địa chỉ Email" className="h-12 rounded-xl border-slate-200" />
                </Form.Item>
                <Form.Item name="phone">
                  <Input prefix={<Phone size={18} className="text-slate-400 mr-2" />} placeholder="Số điện thoại" className="h-12 rounded-xl border-slate-200" />
                </Form.Item>
                <Form.Item name="full_name">
                  <Input prefix={<User size={18} className="text-slate-400 mr-2" />} placeholder="Họ và tên" className="h-12 rounded-xl border-slate-200" />
                </Form.Item>
              </>
            )}

            <Form.Item name="password" rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}>
              <Input.Password prefix={<Lock size={18} className="text-slate-400 mr-2" />} placeholder="Mật khẩu" className="h-12 rounded-xl border-slate-200" />
            </Form.Item>

            <Button type="primary" htmlType="submit" loading={loading} className="w-full h-12 rounded-xl bg-blue-600 font-black text-xs uppercase tracking-widest border-none shadow-lg">
              {isLogin ? 'Đăng nhập' : 'Đăng ký ngay'}
            </Button>
          </Form>

          <p className="text-center mt-8 text-sm font-medium text-slate-500">
            {isLogin ? 'Chưa có tài khoản?' : 'Đã có tài khoản?'} {' '}
            <button onClick={() => setIsLogin(!isLogin)} className="text-blue-600 font-black hover:underline">
              {isLogin ? 'Đăng ký miễn phí' : 'Đăng nhập tại đây'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;