import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Row, Col, Table, Tag, Progress, Tooltip } from 'antd';
import { 
  DollarSign, 
  ClipboardList, 
  PackageOpen, 
  Users, 
  ArrowUpRight, 
  TrendingUp,
  TrendingDown,
  CalendarDays
} from 'lucide-react';
import { formatCurrency } from '../../utils/format';

const Dashboard = () => {
  const stats = [
    { title: 'Doanh thu tháng', value: 145000000, trend: '+12.5%', isUp: true, icon: <DollarSign size={18} />, color: 'bg-blue-500/10 text-blue-600 border border-blue-200/20' },
    { title: 'Yêu cầu khảo sát', value: 18, trend: '+4', isUp: true, icon: <ClipboardList size={18} />, color: 'bg-amber-500/10 text-amber-600 border border-amber-200/20' },
    { title: 'Mẫu rèm trong kho', value: 142, trend: '-2', isUp: false, icon: <PackageOpen size={18} />, color: 'bg-emerald-500/10 text-emerald-600 border border-emerald-200/20' },
    { title: 'Khách hàng mới', value: 36, trend: '+8.2%', isUp: true, icon: <Users size={18} />, color: 'bg-purple-500/10 text-purple-600 border border-purple-200/20' },
  ];

  const recentOrders = [
    { id: 1, customer_name: 'Nguyễn Văn A', phone: '0909.123.xxx', total_amount: 12500000, status: 'pending', date: '10:30 Hôm nay' },
    { id: 2, customer_name: 'Trần Thị B (D-Aqua)', phone: '0918.456.xxx', total_amount: 8400000, status: 'processing', date: '08:15 Hôm nay' },
    { id: 3, customer_name: 'Lê Hoàng C (Q.7)', phone: '0932.789.xxx', total_amount: 45000000, status: 'completed', date: 'Hôm qua' },
  ];

  const lowStockProducts = [
    { key: '1', name: 'Rèm Cầu Vồng Eco 04', sku: 'CV-ECO-04', stock: 3, unit: 'm2', total_cap: 50 },
    { key: '2', name: 'Rèm Vải Gấm Nhật Premium', sku: 'V-GMN-01', stock: 0, unit: 'm', total_cap: 30 },
  ];

  const orderColumns = [
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Khách hàng</span>,
      dataIndex: 'customer_name',
      key: 'customer_name',
      render: (text, record) => (
        <div className="py-1">
          <div className="font-black text-slate-800 text-xs uppercase tracking-wide">{text}</div>
          <div className="text-[10px] text-slate-400 font-bold mt-0.5">{record.phone}</div>
        </div>
      )
    },
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Thời gian</span>,
      dataIndex: 'date',
      key: 'date',
      render: (date) => (
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-wide">
          <CalendarDays size={12} className="text-blue-500" /> {date}
        </div>
      )
    },
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Dự toán</span>,
      dataIndex: 'total_amount',
      key: 'total_amount',
      render: (amount) => <span className="font-black text-xs text-blue-600 tracking-tight">{formatCurrency(amount)}</span>
    },
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 text-right block">Trạng thái</span>,
      dataIndex: 'status',
      key: 'status',
      align: 'right',
      render: (status) => {
        const config = {
          pending: { color: 'gold', text: 'Chờ khảo sát' },
          processing: { color: 'blue', text: 'Đang thi công' },
          completed: { color: 'green', text: 'Hoàn thành' }
        };
        const { color, text } = config[status] || config.pending;
        return (
          <Tag color={color} className="!text-[9px] !font-black uppercase tracking-widest !px-2.5 !py-0.5 border-none !rounded-full m-0">
            {text}
          </Tag>
        );
      }
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* HEADER DASHBOARD */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight m-0 uppercase">
            Tổng quan <span className="text-blue-600">Hệ thống</span>
          </h1>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-1.5">
            Chào mừng quay trở lại điều phối vận hành hệ thống rèm nhà việt.
          </p>
        </div>
        <div className="flex gap-2">
           <div className="px-4 py-2 bg-white/60 border border-white/60 rounded-xl flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500 shadow-xs">
             <CalendarDays size={14} className="text-blue-600" /> {new Date().toLocaleDateString('vi-VN')}
           </div>
        </div>
      </div>

      {/* STAT CARDS */}
      <Row gutter={[16, 16]}>
        {stats.map((stat, idx) => (
          <Col xs={24} sm={12} xl={6} key={idx}>
            <div className="bg-white/50 backdrop-blur-xl border border-white p-5 rounded-2xl flex flex-col justify-between hover:scale-[1.02] transition-all duration-300 group shadow-xs">
              <div className="flex justify-between items-start">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color} transition-transform group-hover:rotate-6`}>
                  {stat.icon}
                </div>
                <div className={`flex items-center gap-0.5 text-[10px] font-black ${stat.isUp ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {stat.isUp ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                  {stat.trend}
                </div>
              </div>
              <div className="mt-4">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">
                  {stat.title}
                </span>
                <span className="text-xl sm:text-2xl font-black text-slate-900 block mt-1 tracking-tight">
                  {typeof stat.value === 'number' && stat.title.includes('Doanh thu') ? formatCurrency(stat.value) : stat.value}
                </span>
              </div>
            </div>
          </Col>
        ))}
      </Row>

      <Row gutter={[20, 20]}>
        {/* TABLE ĐƠN HÀNG */}
        <Col xs={24} lg={15}>
          <div className="bg-white/50 backdrop-blur-xl border border-white p-6 rounded-3xl h-full shadow-xs">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-5 bg-blue-600 rounded-full" />
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-800 m-0">Yêu cầu khảo sát mới</h3>
              </div>
              <Link to="/admin/orders" className="text-blue-600 text-[10px] font-black uppercase tracking-widest flex items-center gap-1 hover:underline">
                Tất cả đơn <ArrowUpRight size={14} />
              </Link>
            </div>
            <Table dataSource={recentOrders} columns={orderColumns} rowKey="id" pagination={false} className="overflow-hidden" />
          </div>
        </Col>

        {/* CẢNH BÁO TỒN KHO */}
        <Col xs={24} lg={9}>
          <div className="bg-white/50 backdrop-blur-xl border border-white p-6 rounded-3xl h-full flex flex-col shadow-xs">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1.5 h-5 bg-rose-500 rounded-full" />
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-800 m-0">Cảnh báo tồn kho</h3>
            </div>
            
            <div className="space-y-6 flex-1">
              {lowStockProducts.map((prod) => (
                <div key={prod.key} className="space-y-2">
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="text-xs font-black text-slate-800 uppercase tracking-wide">{prod.name}</div>
                      <div className="text-[9px] font-bold text-slate-400 mt-0.5">Mã SKU: {prod.sku}</div>
                    </div>
                    <div className="text-right">
                      <span className={`text-[10px] font-black uppercase ${prod.stock === 0 ? 'text-rose-500 bg-rose-50 px-2 py-0.5 rounded-md' : 'text-amber-500 bg-amber-50 px-2 py-0.5 rounded-md'}`}>
                        {prod.stock === 0 ? 'Hết hàng' : `Còn ${prod.stock} ${prod.unit}`}
                      </span>
                    </div>
                  </div>
                  <Tooltip title={`${prod.stock} / ${prod.total_cap} ${prod.unit}`}>
                    <Progress 
                      percent={(prod.stock / prod.total_cap) * 100} 
                      status={prod.stock === 0 ? 'exception' : 'active'}
                      showInfo={false}
                      strokeColor={prod.stock === 0 ? '#f43f5e' : '#f59e0b'}
                      strokeWidth={6}
                      className="m-0 !flex items-center"
                    />
                  </Tooltip>
                </div>
              ))}
            </div>

            <div className="mt-8 p-3 bg-blue-600/5 border border-blue-200/10 rounded-xl">
              <p className="text-[10px] font-bold text-blue-800/70 leading-relaxed m-0 italic text-center">
                * Tự động đồng bộ thời gian thực từ kho tổng WMS.
              </p>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;