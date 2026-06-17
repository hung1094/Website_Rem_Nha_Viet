import React, { useEffect, useState } from 'react';
import { Table, Tag, Button, message, Space, Tooltip } from 'antd';
import { Check, CheckCircle2, User, MapPin, Boxes } from 'lucide-react';
import orderService from '../../../services/orderService';
import { formatCurrency } from '../../../utils/format';

const OrderList = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchOrders = () => {
    setLoading(true);
    orderService.getAdminOrders()
      .then(res => {
        if (res.success) setOrders(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => { fetchOrders(); }, []);

  const handleStatus = async (id, status) => {
    try {
      await orderService.updateStatus(id, status);
      message.success("Đã cập nhật trạng thái lịch hẹn!");
      fetchOrders();
    } catch (err) { message.error("Thao tác thất bại!"); }
  };

  const columns = [
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Khách hàng</span>,
      key: 'customer',
      render: (_, r) => (
        <div className="space-y-0.5">
          <div className="font-black text-slate-800 text-xs flex items-center gap-1 uppercase tracking-wide"><User size={12} className="text-blue-500" /> {r.customer_name}</div>
          <div className="text-[10px] text-slate-500 font-bold pl-4">SĐT: {r.phone}</div>
        </div>
      )
    },
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Địa chỉ khảo sát</span>,
      dataIndex: 'address',
      render: (addr) => (
        <div className="max-w-[220px] text-[11px] font-semibold text-slate-600 flex items-start gap-1 leading-relaxed">
          <MapPin size={13} className="text-rose-500 flex-shrink-0 mt-0.5" /> {addr}
        </div>
      )
    },
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Sản phẩm & Dự toán</span>,
      key: 'product',
      render: (_, r) => (
        <div className="space-y-0.5">
          <div className="font-black text-xs text-slate-700 uppercase tracking-tight">{r.product_name}</div>
          <div className="text-[10px] text-slate-400 font-medium">Khổ đo: {r.width}m x {r.height}m</div>
          <div className="text-xs font-black text-blue-600 tracking-tight">{formatCurrency(r.total_amount)}</div>
        </div>
      )
    },
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block text-center">Trạng thái</span>,
      dataIndex: 'status',
      align: 'center',
      render: (status) => {
        const colors = { pending: 'gold', processing: 'blue', completed: 'green', canceled: 'error' };
        const labels = { pending: 'Chờ đo', processing: 'Đang lắp', completed: 'Hoàn thành', canceled: 'Đã hủy' };
        return <Tag color={colors[status]} className="!text-[9px] font-black uppercase border-none !px-2.5 !py-0.5 !rounded-full">{labels[status]}</Tag>;
      }
    },
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block text-right">Duyệt nhanh</span>,
      key: 'action',
      align: 'right',
      render: (_, r) => (
        <Space>
          {r.status === 'pending' && (
            <Tooltip title="Xác nhận lịch mang mẫu vải đến"><Button type="text" onClick={() => handleStatus(r.id, 'processing')} className="bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center p-2" icon={<Check size={14} />} /></Tooltip>
          )}
          {r.status === 'processing' && (
            <Tooltip title="Nghiệm thu bàn giao công trình thành công"><Button type="text" onClick={() => handleStatus(r.id, 'completed')} className="bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center p-2" icon={<CheckCircle2 size={14} />} /></Tooltip>
          )}
        </Space>
      )
    }
  ];

  return (
    <div className="animate-in fade-in duration-500 space-y-6">
      <div className="flex items-center gap-2">
        <Boxes size={20} className="text-blue-600" />
        <h2 className="text-xl font-black text-slate-800 m-0 uppercase tracking-tight">Quản lý lịch khảo sát mang mẫu</h2>
      </div>
      <Table dataSource={orders} columns={columns} rowKey="id" loading={loading} pagination={{ pageSize: 8 }} />
    </div>
  );
};

export default OrderList;