import React, { useEffect, useState } from 'react';
import { Table, Tag, Button, Space, Popconfirm, message, Tooltip } from 'antd';
import { MessageSquare, Check, PhoneCall, Trash2, User, Mail, Calendar } from 'lucide-react';
import contactService from '../../../services/contactService';

const ContactList = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchContacts = async () => {
    setLoading(true);
    try {
      const res = await contactService.adminGetAll();
      if (res.success) setContacts(res.data);
    } catch (error) {
      message.error("Lỗi đồng bộ danh sách liên hệ khách hàng!");
    } finally { // 🚀 ĐÃ SỬA CHUẨN: Từ khóa finally chuẩn chỉnh giúp tắt hiệu ứng loading dứt điểm
      setLoading(false);
    }
  };

  useEffect(() => { fetchContacts(); }, []);

  const handleStatus = async (id, status) => {
    try {
      const res = await contactService.adminUpdateStatus(id, status);
      if (res.success) {
        message.success("Đã cập nhật tiến độ xử lý!");
        fetchContacts();
      }
    } catch (error) { message.error("Thao tác thất bại!"); }
  };

  const handleDelete = async (id) => {
    try {
      const res = await contactService.adminDelete(id);
      if (res.success) {
        message.success("Đã loại bỏ thư liên hệ!");
        fetchContacts();
      }
    } catch (error) { message.error("Không thể gỡ bỏ mục này!"); }
  };

  const columns = [
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Khách hàng</span>,
      key: 'customer',
      render: (_, r) => (
        <div className="space-y-0.5">
          <div className="font-black text-slate-800 text-xs flex items-center gap-1 uppercase tracking-wide">
            <User size={12} className="text-blue-500" /> {r.name}
          </div>
          <div className="text-[10px] text-slate-500 font-bold pl-4">SĐT: {r.phone}</div>
          {r.email && <div className="text-[10px] text-slate-400 font-medium flex items-center gap-1 pl-4"><Mail size={10} /> {r.email}</div>}
        </div>
      )
    },
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Nội dung lời nhắn tư vấn</span>,
      dataIndex: 'message',
      key: 'message',
      render: (msg) => (
        <p className="max-w-md text-xs font-semibold text-slate-600 m-0 whitespace-pre-line leading-relaxed italic">
          {msg || "Khách yêu cầu gọi lại gấp tư vấn mẫu rèm"}
        </p>
      )
    },
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Ngày gửi</span>,
      dataIndex: 'created_at',
      key: 'created_at',
      render: (date) => (
        <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1 uppercase">
          <Calendar size={11} className="text-blue-500" /> {new Date(date).toLocaleString('vi-VN')}
        </span>
      )
    },
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block text-center">Trạng thái</span>,
      dataIndex: 'status',
      key: 'status',
      align: 'center',
      render: (status) => {
        const colors = { new: 'volcano', processing: 'blue', done: 'green' };
        const labels = { new: 'Lời nhắn mới', processing: 'Đang tư vấn', done: 'Hoàn thành' };
        return <Tag color={colors[status]} className="!text-[9px] font-black uppercase border-none !px-2.5 !py-0.5 !rounded-full">{labels[status]}</Tag>;
      }
    },
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block text-right">Duyệt tiến độ</span>,
      key: 'actions',
      align: 'right',
      render: (_, r) => (
        <Space size="small">
          {r.status === 'new' && (
            <Tooltip title="Đánh dấu: Đang gọi điện tư vấn">
              <Button type="text" onClick={() => handleStatus(r.id, 'processing')} className="bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center p-2" icon={<PhoneCall size={14} />} />
            </Tooltip>
          )}
          {r.status === 'processing' && (
            <Tooltip title="Đã xử lý chốt lịch thành công">
              <Button type="text" onClick={() => handleStatus(r.id, 'done')} className="bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center p-2" icon={<Check size={14} />} />
            </Tooltip>
          )}
          <Popconfirm title="Xoá lời nhắn?" onConfirm={() => handleDelete(r.id)} okText="Xoá" cancelText="Huỷ">
            <Button type="text" danger icon={<Trash2 size={14} />} className="hover:bg-red-50 p-2 rounded-lg flex items-center justify-center" />
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center gap-2">
        <MessageSquare size={20} className="text-blue-600" />
        <h2 className="text-xl font-black text-slate-800 m-0 uppercase tracking-tight">Hộp thư liên hệ khách hàng</h2>
      </div>

      <div className="bg-white/10 border border-white/20 rounded-2xl overflow-hidden shadow-xs">
        <Table 
          dataSource={contacts} 
          columns={columns} 
          rowKey="id" 
          loading={loading} 
          pagination={{ pageSize: 8 }} 
        />
      </div>
    </div>
  );
};

export default ContactList;