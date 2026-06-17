import React, { useEffect, useState } from 'react';
import { Table, Button, Space, Tag, Modal, message } from 'antd';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, List } from 'lucide-react';
import categoryService from '../../../services/categoryService';

const CategoryList = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await categoryService.getAll();
      if (res && res.data) setCategories(res.data);
    } catch (error) {
      message.error("Không thể tải danh sách danh mục rèm!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCategories(); }, []);

  const handleDelete = (id) => {
    Modal.confirm({
      title: 'Xác nhận xóa danh mục',
      content: 'Việc xóa danh mục có thể ảnh hưởng đến các sản phẩm thuộc phân loại này. Bạn vẫn muốn tiếp tục?',
      okText: 'Xóa',
      okType: 'danger',
      cancelText: 'Hủy',
      onOk: async () => {
        try {
          await categoryService.delete(id);
          message.success("Đã xóa danh mục thành công!");
          fetchCategories();
        } catch (error) {
          message.error("Xóa danh mục thất bại!");
        }
      },
    });
  };

  const columns = [
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Tên danh mục</span>,
      dataIndex: 'name',
      key: 'name',
      render: (text) => <span className="font-black text-slate-800 text-xs uppercase tracking-wide">{text}</span>,
    },
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Đường dẫn (Slug)</span>,
      dataIndex: 'slug',
      key: 'slug',
      render: (text) => <span className="text-slate-500 font-mono text-[10px] bg-white/60 px-2 py-0.5 rounded-md border border-slate-100">{text}</span>,
    },
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Mô tả danh mục</span>,
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
      render: (text) => <span className="text-slate-400 italic text-xs font-medium">{text || 'Chưa có mô tả'}</span>,
    },
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 text-center block">Thứ tự</span>,
      dataIndex: 'sort_order',
      key: 'sort_order',
      align: 'center',
      render: (num) => <span className="font-bold text-slate-600 text-xs">{num}</span>,
    },
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 text-center block">Trạng thái</span>,
      dataIndex: 'status',
      key: 'status',
      align: 'center',
      render: (status) => (
        <Tag color={status === 1 ? 'success' : 'default'} className="rounded-full px-3 border-none font-black text-[9px] uppercase tracking-wider">
          {status === 1 ? 'Hiển thị' : 'Ẩn'}
        </Tag>
      ),
    },
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 text-right block">Thao tác</span>,
      key: 'action',
      align: 'right',
      render: (_, record) => (
        <Space size="small">
          <Link to={`/admin/categories/edit/${record.id}`}><Button type="text" icon={<Edit size={16} className="text-blue-500" />} /></Link>
          <Button type="text" danger icon={<Trash2 size={16} />} onClick={() => handleDelete(record.id)} />
        </Space>
      ),
    },
  ];

  return (
    <div className="animate-in fade-in duration-500 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-black text-slate-800 m-0 uppercase tracking-tight flex items-center gap-2">
            <List className="text-blue-600" size={20} /> Danh mục sản phẩm
          </h2>
          <p className="text-xs text-slate-400 font-semibold m-0">Phân loại cấu trúc hệ thống mẫu Catalogue rèm cửa</p>
        </div>
        <Link to="/admin/categories/create"><Button type="primary" icon={<Plus size={15} />} className="h-11 px-5 rounded-xl shadow-md font-black text-xs uppercase tracking-widest border-none flex items-center">Thêm danh mục</Button></Link>
      </div>

      <Table columns={columns} dataSource={categories} rowKey="id" loading={loading} pagination={{ pageSize: 6 }} />
    </div>
  );
};

export default CategoryList;