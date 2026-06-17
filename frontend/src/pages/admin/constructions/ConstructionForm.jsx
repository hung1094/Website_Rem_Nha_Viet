import React, { useEffect, useState } from 'react';
import { Form, Input, Button, Upload, message, Divider } from 'antd';
import { UploadCloud, ArrowLeft, Save, Film, Video, Globe } from 'lucide-react'; 
import { useNavigate, useParams } from 'react-router-dom';
import constructionService from '../../../services/constructionService';

const ConstructionForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  
  const [coverList, setCoverList] = useState([]);
  const [albumList, setAlbumList] = useState([]);
  const [videoList, setVideoList] = useState([]);

  const uploadUrl = `${import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1'}/upload/image`;
  const imageBaseUrl = import.meta.env.VITE_IMAGE_URL || 'http://localhost:5000/uploads';

  // Hàm hỗ trợ bóc tách linh hoạt tên file không lo lệch cấu trúc API
  const getFilenameFromResponse = (fileItem) => {
    if (!fileItem) return null;
    // Nếu là file cũ có sẵn từ DB khi sửa
    if (fileItem.response?.data?.filename) return fileItem.response.data.filename;
    // Nếu là file mới upload trực tiếp từ Backend dạng phẳng
    return fileItem.response?.filename || fileItem.name;
  };

  useEffect(() => {
    if (!id) return;
    constructionService.getById(id).then(res => {
      if (res.success) {
        form.setFieldsValue(res.data);
        if (res.data.cover_image) {
          setCoverList([{ uid: '-1', name: res.data.cover_image, status: 'done', url: `${imageBaseUrl}/${res.data.cover_image}`, response: { data: { filename: res.data.cover_image } } }]);
        }
        if (Array.isArray(res.data.images)) {
          setAlbumList(res.data.images.map((img, idx) => ({ uid: String(idx), name: img, status: 'done', url: `${imageBaseUrl}/${img}`, response: { data: { filename: img } } })));
        }
        if (res.data.video_file) {
          setVideoList([{ uid: '-2', name: res.data.video_file, status: 'done', url: `${imageBaseUrl}/${res.data.video_file}`, response: { data: { filename: res.data.video_file } } }]);
        }
      }
    });
  }, [id]);

  const onFinish = async (values) => {
    // 🚀 ĐÃ SỬA: Ép qua hàm bóc tách phòng vệ để lấy chính xác tên file ảnh bìa
    const coverName = getFilenameFromResponse(coverList[0]);
    if (!coverName) return message.error("Vui lòng tải lên 1 ảnh bìa đại diện cho dự án!");

    // Ép mảng lấy loạt ảnh phụ và video clip
    const albumNames = albumList.map(item => getFilenameFromResponse(item)).filter(Boolean);
    const videoName = getFilenameFromResponse(videoList[0]) || null;

    const payload = { 
      ...values, 
      cover_image: coverName, 
      images: albumNames,
      video_file: videoName 
    };

    setLoading(true);
    try {
      const res = id ? await constructionService.update(id, payload) : await constructionService.create(payload);
      if (res.success) {
        message.success(res.message || "Đã lưu thông tin công trình thành công!");
        navigate('/admin/constructions');
      }
    } catch (err) { 
      message.error(err.response?.data?.message || "Không thể kết nối đến máy chủ để lưu thông tin!"); 
    } finally { 
      setLoading(false); 
    }
  };

  return (
    <div className="space-y-6">
      <Button type="text" icon={<ArrowLeft size={15} />} onClick={() => navigate('/admin/constructions')} className="font-bold text-[11px] uppercase text-slate-400 hover:text-blue-600 pl-0">Quay lại danh sách</Button>
      <div><h2 className="text-xl font-black text-slate-800 m-0 uppercase tracking-tight">{id ? 'Cập nhật tư liệu công trình' : 'Đăng tải album công trình đa phương tiện'}</h2></div>
      
      <Form form={form} layout="vertical" onFinish={onFinish} className="glass-card p-6 border-white/60 shadow-xl space-y-4">
        
        {/* KHỐI 1: THÔNG TIN HÀNH CHÍNH TĨNH */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Form.Item name="title" label={<span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Tiêu đề công trình review</span>} rules={[{ required: true, message: 'Vui lòng điền tiêu đề!' }]}>
            <Input placeholder="Ví dụ: Thi công rèm căn 2PN chung cư D-Aqua" className="h-11 rounded-xl font-semibold border-slate-200" />
          </Form.Item>
          <Form.Item name="location" label={<span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Địa chỉ căn hộ / Toà tháp</span>} rules={[{ required: true, message: 'Vui lòng điền vị trí!' }]}>
            <Input placeholder="Chung cư D-Aqua, Quận 8, TP.HCM" className="h-11 rounded-xl font-semibold border-slate-200" />
          </Form.Item>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Form.Item name="type" label={<span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Hệ rèm lắp đặt thực tế</span>} rules={[{ required: true, message: 'Nhập loại hệ rèm!' }]}>
            <Input placeholder="Rèm vải dập sóng 2 lớp" className="h-11 rounded-xl font-semibold border-slate-200" />
          </Form.Item>
          <Form.Item name="fabric" label={<span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Mã vải / Chất liệu Catalogue</span>} rules={[{ required: true, message: 'Nhập thông số vải!' }]}>
            <Input placeholder="Vải tissue cản sáng chống tia UV 99%" className="h-11 rounded-xl font-semibold border-slate-200" />
          </Form.Item>
          <Form.Item name="date_string" label={<span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Mốc thời gian hoàn thiện</span>} rules={[{ required: true, message: 'Nhập mốc thời gian!' }]}>
            <Input placeholder="Tháng 06/2026" className="h-11 rounded-xl font-semibold border-slate-200" />
          </Form.Item>
        </div>

        <Form.Item name="description" label={<span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Nội dung tóm tắt cảm nhận nghiệm thu</span>}>
          <Input.TextArea rows={3} placeholder="Mô tả tóm tắt bối cảnh căn hộ hoặc quá trình lắp đặt..." className="rounded-xl p-3 font-semibold border-slate-200" />
        </Form.Item>

        <Divider className="my-2 border-slate-100" />

        {/* KHỐI 2: ĐƯỜNG DẪN LINK VIDEO REVIEW (YOUTUBE / TIKTOK) */}
        <div><h4 className="text-xs font-black text-blue-600 uppercase tracking-wide m-0 mb-3">Liên kết mạng xã hội (Tăng tương tác Affiliate)</h4></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Form.Item name="youtube_url" label={<span className="text-[10px] font-black uppercase text-slate-400 tracking-wider flex items-center gap-1"><Video size={12} className="text-red-500"/> Đường dẫn nhúng Clip YouTube</span>}>
            <Input placeholder="https://www.youtube.com/watch?v=..." className="h-11 rounded-xl font-semibold border-slate-200" />
          </Form.Item>
          <Form.Item name="tiktok_url" label={<span className="text-[10px] font-black uppercase text-slate-400 tracking-wider flex items-center gap-1"><Globe size={12} className="text-black"/> Lối tắt xem video review trên TikTok Shop</span>}>
            <Input placeholder="https://www.tiktok.com/@remnhaviet/video/..." className="h-11 rounded-xl font-semibold border-slate-200" />
          </Form.Item>
        </div>

        <Divider className="my-2 border-slate-100" />

        {/* KHỐI 3: UPLOAD MEDIA TẢI FILE TĨNH THÔ */}
        <div><h4 className="text-xs font-black text-blue-600 uppercase tracking-wide m-0 mb-3">Tải lên file phương tiện trực tiếp</h4></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-1">
          <div>
            <label className="block text-[10px] font-black uppercase text-slate-400 tracking-wider mb-2">1. Ảnh bìa đại diện (1 tấm duy nhất)</label>
            <Upload action={uploadUrl} listType="picture-card" fileList={coverList} onChange={({ fileList }) => setCoverList(fileList.slice(-1))} maxCount={1}><div className="text-center"><UploadCloud size={18} className="mx-auto text-slate-400" /><div className="text-[10px] font-bold text-slate-500 mt-1">Tải ảnh bìa</div></div></Upload>
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase text-slate-400 tracking-wider mb-2">2. Góc chụp thực tế khác (Loạt slide con)</label>
            <Upload action={uploadUrl} listType="picture-card" fileList={albumList} onChange={({ fileList }) => setAlbumList(fileList)}><div className="text-center"><UploadCloud size={18} className="mx-auto text-slate-400" /><div className="text-[10px] font-bold text-slate-500 mt-1">Tải loạt ảnh</div></div></Upload>
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase text-slate-400 tracking-wider mb-2">3. Video thực tế thô (Nếu tải trực tiếp file .mp4)</label>
            <Upload action={uploadUrl} listType="picture-card" fileList={videoList} onChange={({ fileList }) => setVideoList(fileList.slice(-1))} maxCount={1} accept="video/*"><div className="text-center"><Film size={18} className="mx-auto text-slate-400" /><div className="text-[10px] font-bold text-slate-500 mt-1">Tải Video mp4</div></div></Upload>
          </div>
        </div>

        <Divider className="my-2 border-slate-100" />
        <Button type="primary" htmlType="submit" loading={loading} className="h-12 bg-blue-600 font-black text-xs uppercase tracking-widest px-8 rounded-xl border-none shadow-md">Lưu thông tin dự án</Button>
      </Form>
    </div>
  );
};

export default ConstructionForm;