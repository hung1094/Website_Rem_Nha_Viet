import React, { useEffect, useState } from 'react';
import { Table, Tag, Button, Modal, Form, Input, Select, message, Space, Popconfirm, Card } from 'antd';
import { Users, Plus, Edit, Trash2, ShieldCheck, Mail, Phone, User, Key } from 'lucide-react';
import userService from '../../../services/userService';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form] = Form.useForm();

  // 1. Tải danh sách toàn bộ tài khoản từ Backend về hệ thống
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await userService.adminGetAll();
      if (res.success) {
        setUsers(res.data);
      }
    } catch (err) {
      message.error("Lỗi đồng bộ danh sách tài khoản hệ thống!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 2. Kích hoạt mở Popup Modal (Xử lý rẽ nhánh Thêm mới / Cập nhật)
  const handleOpenModal = (record = null) => {
    if (record) {
      setEditingId(record.id);
      // Nạp dữ liệu cũ của tài khoản vào Form, reset ô mật khẩu về trống
      form.setFieldsValue({ ...record, password: '' });
    } else {
      setEditingId(null);
      form.resetFields();
    }
    setModalOpen(true);
  };

  // 3. Thực thi lưu trữ dữ liệu (Bắn API Create hoặc Update đè)
  const onSaveUser = async (values) => {
    try {
      if (editingId) {
        // Luồng cập nhật tài khoản
        const res = await userService.adminUpdate(editingId, values);
        if (res.success) message.success("Cập nhật thông tin tài khoản thành công!");
      } else {
        // Luồng tạo mới tài khoản
        const res = await userService.adminCreate(values);
        if (res.success) message.success("Khởi tạo tài khoản nhân viên/khách hàng mới thành công!");
      }
      setModalOpen(false);
      fetchUsers(); // Refresh lại bảng lưới
    } catch (err) {
      message.error(err.response?.data?.message || "Thao tác quản trị thất bại!");
    }
  };

  // 4. Thực thi lệnh xóa bỏ tài khoản
  const onDeleteUser = async (id) => {
    try {
      const res = await userService.adminDelete(id);
      if (res.success) {
        message.success("Đã xóa tài khoản ra khỏi hệ thống điều hành!");
        fetchUsers();
      }
    } catch (err) {
      message.error(err.response?.data?.message || "Không thể xóa tài khoản này!");
    }
  };

  // 5. Cấu hình các cột hiển thị cho Table chuẩn Glassmorphism
  const columns = [
    { 
      title: 'TÊN ĐĂNG NHẬP', 
      dataIndex: 'username', 
      key: 'username', 
      render: (text) => <span className="font-black text-slate-700 text-xs">@{text}</span> 
    },
    { 
      title: 'DANH TÍNH NGƯỜI DÙNG', 
      key: 'fullname', 
      render: (_, record) => (
        <div className="space-y-0.5">
          <div className="font-black text-slate-800 text-xs uppercase tracking-wide">
            {record.full_name || 'Khách đặt lịch lẻ'}
          </div>
          <div className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
            <Mail size={11} /> {record.email || 'Chưa đăng ký email'}
          </div>
        </div>
      )
    },
    { 
      title: 'SỐ ĐIỆN THOẠI', 
      dataIndex: 'phone', 
      key: 'phone', 
      render: (phone) => <span className="font-bold text-slate-600 text-xs">{phone || '---'}</span> 
    },
    { 
      title: 'VAI TRÒ HỆ THỐNG', 
      dataIndex: 'role', 
      key: 'role',
      render: (role) => {
        const config = {
          admin: { color: 'error', text: 'Quản trị viên' },
          staff: { color: 'cyan', text: 'Nhân viên đo đạc' },
          customer: { color: 'blue', text: 'Khách hàng' }
        };
        const item = config[role] || { color: 'default', text: 'Khách vãng lai' };
        return <Tag color={item.color} className="!text-[10px] !font-black uppercase border-none !px-2.5 !py-0.5 !rounded-md">{item.text}</Tag>;
      }
    },
    {
      title: 'THAO TÁC',
      key: 'actions',
      align: 'right',
      render: (_, record) => (
        <Space size="middle">
          <Button 
            type="text" 
            onClick={() => handleOpenModal(record)} 
            className="text-blue-600 bg-blue-50/80 hover:bg-blue-100 rounded-xl flex items-center justify-center p-2.5" 
            icon={<Edit size={14} />} 
          />
          <Popconfirm 
            title="Xác nhận xóa tài khoản?" 
            description="Hành động này không thể khôi phục lại dữ liệu lịch sử liên quan!"
            onConfirm={() => onDeleteUser(record.id)} 
            okText="Xóa bỏ" 
            cancelText="Hủy"
            okButtonProps={{ danger: true, className: 'rounded-lg text-xs font-bold' }}
            cancelButtonProps={{ className: 'rounded-lg text-xs font-bold' }}
          >
            <Button 
              type="text" 
              danger 
              className="bg-red-50/80 hover:bg-red-100 rounded-xl flex items-center justify-center p-2.5" 
              icon={<Trash2 size={14} />} 
            />
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* KHỐI TIÊU ĐỀ & NÚT THÊM NHANH */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div className="flex items-center gap-2">
          <Users size={22} className="text-blue-600" />
          <h2 className="text-xl font-black text-slate-800 m-0 uppercase tracking-tight">Quản trị phân quyền tài khoản</h2>
        </div>
        <Button 
          type="primary" 
          icon={<Plus size={16} />} 
          onClick={() => handleOpenModal()} 
          className="h-11 bg-blue-600 rounded-xl font-black text-xs uppercase tracking-widest border-none shadow-md shadow-blue-500/10 hover:bg-blue-700"
        >
          Tạo tài khoản mới
        </Button>
      </div>

      {/* BẢNG LƯỚI DANH SÁCH TÀI KHOẢN */}
      <div className="bg-white/40 border border-slate-100 rounded-2xl overflow-hidden">
        <Table 
          dataSource={users} 
          columns={columns} 
          rowKey="id" 
          loading={loading} 
          pagination={{ pageSize: 8 }}
          className="glass-table-clean"
        />
      </div>

      {/* POPUP MODAL ĐIỀU CHỈNH THÔNG TIN (GLASSMORPHISM) */}
      <Modal 
        open={modalOpen} 
        title={
          <div className="pb-2 border-b border-slate-100">
            <span className="font-black text-slate-800 uppercase text-sm tracking-tight">
              {editingId ? 'Cấu hình thông tin tài khoản' : 'Khởi tạo tài khoản hệ thống mới'}
            </span>
          </div>
        } 
        onCancel={() => setModalOpen(false)} 
        footer={null} 
        destroyOnClose
        width={500}
        className="glass-modal-style"
      >
        <Form form={form} onFinish={onSaveUser} layout="vertical" className="pt-4 space-y-1">
          
          {/* Ẩn ô Username nếu là luồng Sửa (Chỉ cho sửa Họ tên/SĐT/Quyền hạn) */}
          {!editingId && (
            <Form.Item name="username" label={<span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Tên đăng nhập (Username)</span>} rules={[{ required: true, message: 'Vui lòng điền tên đăng nhập!' }]}>
              <Input prefix={<User size={16} className="text-slate-400 mr-1" />} className="h-11 rounded-xl font-semibold" placeholder="Ví dụ: nhanvien_do_dac" />
            </Form.Item>
          )}

          <Form.Item name="full_name" label={<span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Họ và tên hiển thị</span>} rules={[{ required: true, message: 'Vui lòng điền họ và tên!' }]}>
            <Input prefix={<User size={16} className="text-slate-400 mr-1" />} className="h-11 rounded-xl font-semibold" placeholder="Ví dụ: Nguyễn Văn A" />
          </Form.Item>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Form.Item name="phone" label={<span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Số điện thoại liên hệ</span>} rules={[{ required: true, message: 'Vui lòng nhập SĐT!' }]}>
              <Input prefix={<Phone size={16} className="text-slate-400 mr-1" />} className="h-11 rounded-xl font-semibold" placeholder="090XXXXXXXX" />
            </Form.Item>

            <Form.Item name="role" label={<span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Vai trò phân quyền</span>} initialValue="customer">
              <Select className="h-11 rounded-xl font-bold" options={[
                { value: 'customer', label: 'Khách hàng (Customer)' }, 
                { value: 'staff', label: 'Nhân viên kĩ thuật (Staff)' }, 
                { value: 'admin', label: 'Quản trị viên (Admin)' }
              ]} />
            </Form.Item>
          </div>

          <Form.Item name="email" label={<span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Hòm thư điện tử (Email)</span>}>
            <Input prefix={<Mail size={16} className="text-slate-400 mr-1" />} className="h-11 rounded-xl font-semibold" placeholder="name@example.com" />
          </Form.Item>

          <Form.Item name="password" label={<span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">{editingId ? "Mật khẩu mới (Để trống nếu giữ nguyên)" : "Mật khẩu khởi tạo hệ thống"}</span>} rules={[{ required: !editingId, message: 'Vui lòng nhập mật khẩu khởi tạo!' }]}>
            <Input.Password prefix={<Key size={16} className="text-slate-400 mr-1" />} placeholder={editingId ? "••••••••" : "Mặc định nếu trống: 123456"} className="h-11 rounded-xl font-semibold" />
          </Form.Item>

          {/* HỆ THỐNG NÚT ĐIỀU KHIỂN */}
          <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 mt-6">
            <Button onClick={() => setModalOpen(false)} className="h-11 rounded-xl font-bold text-xs uppercase tracking-wider px-5">
              Hủy bỏ
            </Button>
            <Button 
              type="primary" 
              htmlType="submit" 
              className="h-11 bg-blue-600 hover:bg-blue-700 border-none rounded-xl font-black text-xs uppercase tracking-widest px-6 shadow-md"
            >
              Xác nhận ghi dữ liệu
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default UserManagement;