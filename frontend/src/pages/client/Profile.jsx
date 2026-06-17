import React, { useEffect, useState } from 'react';
import { Tabs, Form, Input, Button, Table, Tag, message, Spin, Divider } from 'antd';
import { User, Mail, Phone, ShieldCheck, ArrowLeft, CalendarClock, MapPin, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import userService from '../../services/userService';
import orderService from '../../services/orderService';
import { formatCurrency } from '../../utils/format';

const Profile = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState(null);
  const [myOrders, setMyOrders] = useState([]);
  const [form] = Form.useForm();

  const imageBaseUrl = import.meta.env.VITE_IMAGE_URL || 'http://localhost:5000/uploads';

  // 🚀 ĐÃ TỐI ƯU: Tách biệt hoàn toàn hai luồng gọi API để không gây lỗi chặn chéo
  const loadProfileData = async () => {
    setLoading(true);
    
    // Luồng 1: Tải thông tin tài khoản cá nhân
    try {
      const resProf = await userService.getProfile();
      if (resProf.success) {
        setProfile(resProf.data);
        form.setFieldsValue(resProf.data);
        localStorage.setItem('user', JSON.stringify(resProf.data));
      }
    } catch (err) {
      message.error("Không thể kết nối đến máy chủ để tải thông tin hồ sơ!");
    }

    // Luồng 2: Tải lịch sử tiến độ rèm cửa
    try {
      const resOrd = await orderService.getMyOrders();
      if (resOrd.success) {
        setMyOrders(resOrd.data);
      }
    } catch (err) {
      console.error("Lịch sử đơn hàng trống hoặc chưa sẵn sàng:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfileData();
  }, []);

  const onUpdateProfile = async (values) => {
    try {
      const res = await userService.updateProfile(values);
      if (res.success) {
        message.success("Đã lưu thông tin thay đổi hồ sơ cá nhân!");
        loadProfileData();
      }
    } catch (err) {
      message.error(err.response?.data?.message || "Cập nhật thông tin thất bại!");
    }
  };

  // Cấu hình cột hiển thị cho Table
  const columns = [
    {
      title: 'MẪU RÈM CHỌN',
      key: 'product_name',
      render: (_, record) => (
        <div className="space-y-1 py-1">
          <div className="font-black text-slate-800 text-xs uppercase tracking-wide">
            {record.product_name}
          </div>
          <div className="text-[10px] text-slate-400 font-bold">
            Kích thước: {record.width}m {record.height > 0 ? `x ${record.height}m` : '(Khổ cố định)'}
          </div>
        </div>
      )
    },
    {
      title: 'ĐỊA CHỈ KHẢO SÁT',
      dataIndex: 'address',
      key: 'address',
      render: (text) => (
        <div className="max-w-xs text-xs font-semibold text-slate-600 flex items-start gap-1">
          <MapPin size={13} className="text-rose-500 mt-0.5 flex-shrink-0" /> {text}
        </div>
      )
    },
    {
      title: 'CHI PHÍ DỰ TOÁN',
      dataIndex: 'total_amount',
      key: 'total_amount',
      render: (amt) => <span className="font-black text-blue-600 text-xs">{formatCurrency(amt)}</span>
    },
    {
      title: 'TIẾN ĐỘ THI CÔNG',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        const config = {
          pending: { color: 'gold', text: 'Chờ lịch đo' },
          processing: { color: 'blue', text: 'Đang lắp đặt' },
          completed: { color: 'green', text: 'Hoàn thành' },
          canceled: { color: 'error', text: 'Đã hủy' }
        };
        const item = config[status] || config.pending;
        return <Tag color={item.color} className="!text-[10px] !font-black uppercase border-none !px-2.5 !py-0.5 !rounded-md">{item.text}</Tag>;
      }
    }
  ];

  // 🚀 ĐÃ NÂNG CẤP: Chuyển đổi cấu trúc sang chuẩn mảng `items` của Antd v5
  const tabItems = [
    {
      key: 'hoso',
      label: <span className="flex items-center gap-1.5 font-black text-[10px] uppercase tracking-wider py-1"><User size={14}/>Thông tin liên hệ</span>,
      children: (
        <Form form={form} onFinish={onUpdateProfile} layout="vertical" className="pt-4 space-y-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Form.Item name="full_name" label={<span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Họ và tên</span>} rules={[{ required: true, message: 'Họ tên không được trống!' }]}>
              <Input prefix={<User size={16} className="text-slate-400 mr-1" />} className="h-11 rounded-xl font-semibold border-slate-200" />
            </Form.Item>
            <Form.Item name="phone" label={<span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Số điện thoại</span>} rules={[{ required: true, message: 'Số điện thoại không được trống!' }]}>
              <Input prefix={<Phone size={16} className="text-slate-400 mr-1" />} className="h-11 rounded-xl font-semibold border-slate-200" />
            </Form.Item>
          </div>
          <Form.Item name="email" label={<span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Hòm thư điện tử</span>}>
            <Input prefix={<Mail size={16} className="text-slate-400 mr-1" />} className="h-11 rounded-xl font-semibold border-slate-200" />
          </Form.Item>
          <Form.Item name="password" label={<span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Mật khẩu mới (Bỏ trống nếu không đổi)</span>}>
            <Input.Password prefix={<Lock size={16} className="text-slate-400 mr-1" />} placeholder="••••••••" className="h-11 rounded-xl font-semibold border-slate-200" />
          </Form.Item>
          <div className="pt-2">
            <Button type="primary" htmlType="submit" className="h-11 bg-blue-600 font-black text-xs uppercase tracking-widest px-6 rounded-xl border-none shadow-md">
              Lưu cập nhật hồ sơ
            </Button>
          </div>
        </Form>
      )
    },
    {
      key: 'tiendo',
      label: <span className="flex items-center gap-1.5 font-black text-[10px] uppercase tracking-wider py-1"><CalendarClock size={14}/>Tiến độ rèm cửa ({myOrders.length})</span>,
      children: (
        <div className="pt-4 overflow-hidden rounded-2xl border border-slate-100 bg-white/40">
          <Table dataSource={myOrders} columns={columns} rowKey="id" pagination={{ pageSize: 5 }} className="glass-table-clean" />
        </div>
      )
    }
  ];

  if (loading && !profile) {
    return <div className="min-h-[60vh] flex items-center justify-center"><Spin size="large" description="Đang giải mã hồ sơ bảo mật..." /></div>;
  }

  return (
    <div className="max-w-5xl mx-auto py-6 animate-in fade-in duration-500">
      <Button 
        type="text" 
        icon={<ArrowLeft size={16} />} 
        navigate
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold uppercase text-[11px] tracking-wider mb-6 pl-0"
      >
        Quay lại
      </Button>

      <div className="glass-card p-4 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-white/60 shadow-2xl">
        {/* KHỐI TRÁI: AVATAR DANH TÍNH TÓM TẮT */}
        <div className="lg:col-span-4 text-center space-y-4 bg-slate-50/40 border border-white/60 p-6 rounded-[24px]">
          <div className="w-24 h-24 rounded-[28px] bg-blue-600 text-white flex items-center justify-center font-black text-4xl shadow-xl border-4 border-white mx-auto">
            {(profile?.full_name || 'U').charAt(0).toUpperCase()}
          </div>
          <div className="leading-tight">
            <h2 className="text-xl font-black text-slate-900 tracking-tight m-0 uppercase">
              {profile?.full_name || 'Hội viên Rèm Việt'}
            </h2>
            <div className="flex flex-col gap-1.5 items-center mt-2.5">
              <Tag color="blue" className="!px-3 !py-0.5 !text-[9px] !font-black uppercase tracking-widest border-none !rounded-full m-0">
                Hội viên {profile?.role}
              </Tag>
              <span className="text-slate-400 text-xs font-bold flex items-center gap-1 mt-1">
                <User size={12} /> @{profile?.username}
              </span>
            </div>
          </div>
        </div>

        {/* KHỐI PHẢI: RENDERING MẢNG TABS MỚI */}
        <div className="lg:col-span-8">
          <Tabs defaultActiveKey="hoso" items={tabItems} className="glass-tabs" />

          <div className="bg-blue-50/50 border border-blue-100/50 rounded-2xl p-4 mt-8 flex items-center gap-3 text-xs font-bold text-blue-900/80">
            <ShieldCheck size={16} className="text-blue-500 flex-shrink-0" />
            <span>Tài khoản của bạn đang được bảo vệ nghiêm ngặt bằng cơ chế mã hóa đầu cuối JWT Token.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;