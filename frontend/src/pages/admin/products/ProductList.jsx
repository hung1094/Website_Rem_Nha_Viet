import React, { useEffect, useState } from 'react';
import { Table, Button, Space, Tag, Modal, message, Input, Tooltip } from 'antd';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Package, Search, Eye } from 'lucide-react';
import productService from '../../../services/productService';
import { formatCurrency } from '../../../utils/format';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [loading, setLoading] = useState(false);
  const imageUrlBase = import.meta.env.VITE_IMAGE_URL;

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await productService.getAll();
      if (res.success) setProducts(res.data);
    } catch (error) {
      message.error("Không thể kết nối đến máy chủ!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const handleDelete = (id) => {
    Modal.confirm({
      title: 'Xác nhận xóa mẫu rèm',
      content: 'Dữ liệu sau khi xóa sẽ không thể khôi phục. Bạn có chắc chắn không?',
      okText: 'Xóa ngay',
      okType: 'danger',
      cancelText: 'Hủy',
      onOk: async () => {
        try {
          await productService.delete(id);
          message.success("Đã dọn dẹp sản phẩm khỏi hệ thống");
          fetchProducts();
        } catch (error) {
          message.error("Xóa thất bại!");
        }
      },
    });
  };

  const columns = [
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Hình ảnh</span>,
      dataIndex: 'thumbnail',
      key: 'thumbnail',
      width: 100,
      render: (text, record) => (
        <div className="w-14 h-14 rounded-xl overflow-hidden border border-slate-100 shadow-xs flex items-center justify-center bg-slate-50">
          <img src={`${imageUrlBase}/${text}`} className="w-full h-full object-cover" alt={record.name} onError={(e) => { e.target.src = 'https://placehold.co/100x100?text=Curtain'; }} />
        </div>
      ),
    },
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Thông tin sản phẩm</span>,
      key: 'info',
      render: (_, record) => (
        <div className="flex flex-col">
          <span className="font-black text-slate-800 text-sm uppercase tracking-tight">{record.name}</span>
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Mã số: #{record.id}</span>
        </div>
      ),
    },
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Giá niêm yết</span>,
      dataIndex: 'price',
      key: 'price',
      render: (price) => <span className="text-blue-600 font-black text-sm tracking-tight">{formatCurrency(price)}</span>,
    },
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 text-center block">Kho hàng</span>,
      dataIndex: 'stock',
      key: 'stock',
      align: 'center',
      render: (stock) => (
        <Tag color={stock > 0 ? 'cyan' : 'volcano'} className="rounded-full px-3 border-none font-black text-[9px] uppercase tracking-wider">
          {stock > 0 ? `${stock} m` : 'Hết hàng'}
        </Tag>
      ),
    },
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 text-right block">Thao tác</span>,
      key: 'action',
      align: 'right',
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="Xem chi tiết"><Link to={`/admin/products/detail/${record.id}`}><Button type="text" icon={<Eye size={16} className="text-slate-400 hover:text-blue-600" />} /></Link></Tooltip>
          <Link to={`/admin/products/edit/${record.id}`}><Button type="text" icon={<Edit size={16} className="text-blue-500" />} /></Link>
          <Button type="text" danger icon={<Trash2 size={16} />} onClick={() => handleDelete(record.id)} />
        </Space>
      ),
    },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-top-4 duration-700 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-800 m-0 uppercase tracking-tight flex items-center gap-2">
            <Package size={20} className="text-blue-600" /> Quản lý kho rèm
          </h2>
          <p className="text-xs text-slate-400 font-semibold m-0">Tổng cộng có {products.length} mẫu vải rèm đang kinh doanh</p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Input prefix={<Search size={16} className="text-slate-400 mr-1" />} placeholder="Tìm tên rèm..." className="h-11 rounded-xl border-slate-200 bg-white/50 w-full sm:w-60 text-xs font-semibold" onChange={(e) => setSearchText(e.target.value)} />
          <Link to="/admin/products/create"><Button type="primary" icon={<Plus size={15} />} className="h-11 px-5 rounded-xl shadow-md font-black text-xs uppercase tracking-widest border-none flex items-center">Thêm mới</Button></Link>
        </div>
      </div>

      <Table columns={columns} dataSource={filteredProducts} rowKey="id" loading={loading} pagination={{ pageSize: 6 }} className="overflow-hidden" />
    </div>
  );
};

export default ProductList;