import React, { useEffect, useState } from 'react';
import { Table, Button, Popconfirm, message, Tag, Avatar } from 'antd';
import { Plus, Edit3, Trash2, Image } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import constructionService from '../../../services/constructionService';

const ConstructionList = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const imageBaseUrl = import.meta.env.VITE_IMAGE_URL || 'http://localhost:5000/uploads';

  const loadData = () => {
    setLoading(true);
    constructionService.getAll()
      .then(res => {
        if (res.success) setData(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => { loadData(); }, []);

  const handleDelete = async (id) => {
    try {
      const res = await constructionService.delete(id);
      if (res.success) {
        message.success(res.message);
        loadData();
      }
    } catch (err) { message.error("Xóa tư liệu công trình thất bại!"); }
  };

  const columns = [
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Ảnh bìa</span>,
      dataIndex: 'cover_image',
      key: 'cover_image',
      width: 90,
      render: (img) => <Avatar shape="square" size={50} src={`${imageBaseUrl}/${img}`} icon={<Image />} className="rounded-xl border border-slate-100 shadow-xs bg-slate-50" />
    },
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Tên dự án nghiệm thu thực tế</span>,
      dataIndex: 'title',
      key: 'title',
      render: (text, rec) => (
        <div className="space-y-0.5">
          <div className="font-black text-slate-800 uppercase text-xs tracking-wide">{text}</div>
          <div className="text-[10px] text-slate-400 font-bold mt-0.5">{rec.location}</div>
        </div>
      )
    },
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block text-center">Hệ rèm</span>,
      dataIndex: 'type',
      key: 'type',
      align: 'center',
      render: (text) => <Tag color="blue" className="!text-[9px] !font-black uppercase border-none !px-2.5 !py-0.5 !rounded-md">{text.split(' ')[0]}</Tag>
    },
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block text-center">Tư liệu Media</span>,
      key: 'media',
      align: 'center',
      render: (_, rec) => (
        <div className="flex gap-1 justify-center flex-wrap max-w-[150px] mx-auto">
          <Tag color="purple" className="!text-[9px] !font-black m-0 border-none">Ảnh: {1 + (rec.images?.length || 0)}</Tag>
          {rec.video_file && <Tag color="red" className="!text-[9px] !font-black m-0 border-none">MP4</Tag>}
          {(rec.youtube_url || rec.tiktok_url) && <Tag color="volcano" className="!text-[9px] !font-black m-0 border-none">Social</Tag>}
        </div>
      )
    },
    {
      title: <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block text-right">Thao tác</span>,
      key: 'actions',
      width: 110,
      align: 'right',
      render: (_, rec) => (
        <div className="flex gap-1 justify-end">
          <Button type="text" icon={<Edit3 size={16} />} onClick={() => navigate(`/admin/constructions/edit/${rec.id}`)} className="text-blue-600" />
          <Popconfirm title="Xóa tư liệu?" description="Gỡ bỏ vĩnh viễn album này?" onConfirm={() => handleDelete(rec.id)} okText="Xóa" cancelText="Hủy">
            <Button type="text" danger icon={<Trash2 size={16} />} />
          </Popconfirm>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-black text-slate-800 m-0 uppercase tracking-tight">Quản lý Công trình thực tế</h2>
          <p className="text-xs text-slate-400 font-semibold m-0">Nhật ký hình ảnh, video nghiệm thu rèm cửa bàn giao</p>
        </div>
        <Button type="primary" icon={<Plus size={15} />} onClick={() => navigate('/admin/constructions/create')} className="bg-blue-600 h-11 px-5 rounded-xl font-black text-xs uppercase tracking-widest border-none shadow-md">Thêm công trình</Button>
      </div>
      <Table dataSource={data} columns={columns} rowKey="id" loading={loading} pagination={{ pageSize: 5 }} />
    </div>
  );
};

export default ConstructionList;