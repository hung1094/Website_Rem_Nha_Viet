import React, { useState, useEffect } from 'react';
import { Form, Input, InputNumber, Select, Button, message, Upload, Row, Col } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, ArrowLeft, UploadCloud, Image as ImageIcon, Images, Plus } from 'lucide-react';
import productService from '../../../services/productService';
import categoryService from '../../../services/categoryService';

const ProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const [imageUrl, setImageUrl] = useState('');
  const [albumFileList, setAlbumFileList] = useState([]);

  const isEdit = Boolean(id);
  const imageBaseUrl = import.meta.env.VITE_IMAGE_URL || 'http://localhost:5000/uploads';

  useEffect(() => {
    categoryService.getAll().then(res => {
      if (res.success) setCategories(res.data);
    });
    
    if (isEdit) {
      productService.getById(id).then(res => {
        if (res.success) {
          form.setFieldsValue(res.data);
          if (res.data.thumbnail) setImageUrl(res.data.thumbnail);
          
          if (res.data.images) {
            const imagesArray = Array.isArray(res.data.images) ? res.data.images : [];
            setAlbumFileList(imagesArray.map((img, index) => ({
              uid: `-album-${index}`,
              name: img,
              status: 'done',
              url: `${imageBaseUrl}/${img}`,
              filename: img 
            })));
          }
        }
      });
    }
  }, [id, isEdit, form, imageBaseUrl]);

  // Bộ chuyển đổi tự động từ Tên sản phẩm sang Chuỗi đường dẫn Slug mượt mà
  const handleValuesChange = (changedValues) => {
    if (changedValues.name) {
      const slug = changedValues.name
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[đĐ]/g, "d")
        .replace(/([^0-9a-z-\s])/g, "")
        .replace(/(\s+)/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-+|-+$/g, "");
      form.setFieldsValue({ slug });
    }
  };

  // 🚀 LUỒNG 1: TẢI ẢNH ĐẠI DIỆN THUMBNAIL CHUẨN ĐÉT
  const handleCustomUpload = async (options) => {
    const { file, onSuccess, onError } = options;
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await productService.uploadImage(formData);
      const filename = res.filename || res.data?.filename;
      setImageUrl(filename);
      form.setFieldsValue({ thumbnail: filename });
      onSuccess({ filename }); // Nhồi object filename vào bộ phản hồi hệ thống
      message.success("Tải ảnh đại diện thành công!");
    } catch (error) {
      onError(error);
      message.error("Lỗi tải ảnh đại diện! Đại vương hãy kiểm tra lại tuyến endpoint ở productService.");
    }
  };

  // 🚀 LUỒNG 2: TẢI ALBUM ẢNH CHI TIẾT (ĐÃ KHẮC PHỤC LỖI TRUYỀN DỮ LIỆU)
  const handleAlbumUpload = async (options) => {
    const { file, onSuccess, onError } = options;
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await productService.uploadImage(formData);
      const filename = res.filename || res.data?.filename;
      
      // ĐÃ SỬA CHÍ MẠNG: Gửi trả Object chứa filename chính xác về cho Antd 
      // để nó tự động đút vào trường file.response sạch sẽ
      onSuccess({ filename }); 
      message.success(`Tải lên ảnh ${file.name} thành công!`);
    } catch (error) {
      onError(error);
      message.error(`Lỗi tải ảnh ${file.name}!`);
    }
  };

  // LUỒNG 3: SUBMIT LƯU TRỮ TOÀN BỘ THÔNG TIN SẢN PHẨM
  const onFinish = async (values) => {
    setLoading(true);
    try {
      const albumImages = albumFileList
        .filter(file => file.status === 'done')
        .map(file => {
          // Lấy mã tên ảnh đã mã hóa theo thứ tự ưu tiên: 
          // 1. Ảnh mới upload xong (file.response.filename) | 2. Ảnh cũ có sẵn từ DB (file.filename)
          return file.response?.filename || file.filename || file.name;
        });

      const submitData = {
        ...values,
        images: albumImages
      };

      if (isEdit) {
        await productService.update(id, submitData);
        message.success("Cập nhật mẫu rèm thành công!");
      } else {
        await productService.create(submitData);
        message.success("Thêm mới mẫu rèm vào kho thành công!");
      }
      navigate('/admin/products');
    } catch (error) {
      message.error(error.response?.data?.message || "Lỗi lưu dữ liệu!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-in fade-in duration-500 space-y-6">
      <div className="flex items-center gap-3 mb-4">
        <Button icon={<ArrowLeft size={16} />} onClick={() => navigate('/admin/products')} className="hover:!bg-white/60 flex items-center justify-center w-10 h-10 rounded-xl transition" />
        <h2 className="text-xl font-black text-slate-800 m-0 uppercase tracking-tight">{isEdit ? 'Chỉnh sửa mẫu rèm' : 'Thêm mẫu rèm mới'}</h2>
      </div>

      <Form form={form} layout="vertical" onFinish={onFinish} onValuesChange={handleValuesChange} requiredMark={false}>
        <Row gutter={[24, 24]}>
          {/* CỘT TRÁI: THÔNG TIN CHI TIẾT */}
          <Col xs={24} lg={16}>
            <div className="bg-white/50 backdrop-blur-xl border border-white p-6 sm:p-8 rounded-3xl space-y-4 shadow-xs">
              <Form.Item name="name" label={<span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Tên mẫu rèm</span>} rules={[{ required: true, message: 'Không được bỏ trống tên sản phẩm!' }]}>
                <Input className="h-12 rounded-xl border-slate-200" placeholder="Ví dụ: Rèm Cầu Vồng Hàn Quốc Eco" />
              </Form.Item>
              <Form.Item name="slug" label={<span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Đường dẫn định danh (Slug tự động)</span>}>
                <Input readOnly className="h-11 bg-slate-100/60 text-slate-400 rounded-xl font-mono border-slate-200" />
              </Form.Item>
              <Form.Item name="description" label={<span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Bài viết giới thiệu chi tiết sản phẩm</span>}>
                <Input.TextArea rows={6} className="rounded-2xl border-slate-200 text-sm leading-relaxed" placeholder="Nhập thông số kỹ thuật, chất liệu vải rèm..." />
              </Form.Item>
              
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item name="price" label={<span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Giá bán niêm yết (VND)</span>} rules={[{ required: true, message: 'Nhập giá sản phẩm!' }]}>
                    <InputNumber className="w-full h-12 rounded-xl border-slate-200 font-bold text-blue-600 flex items-center" formatter={v => `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} parser={v => v.replace(/\$\s?|(,*)/g, '')} placeholder="0" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="category_id" label={<span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Danh mục loại rèm</span>} rules={[{ required: true, message: 'Vui lòng chọn loại rèm!' }]}>
                    <Select className="h-12 font-semibold" placeholder="Chọn danh mục">{categories.map(c => <Select.Option key={c.id} value={c.id}>{c.name}</Select.Option>)}</Select>
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item name="stock" label={<span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Số lượng tồn kho hiện tại</span>} initialValue={0} rules={[{ required: true, message: 'Vui lòng nhập số lượng!' }]}>
                    <InputNumber min={0} className="w-full h-12 rounded-xl border-slate-200 font-bold flex items-center" placeholder="100" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="sku" label={<span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Mã định danh sản phẩm (SKU WMS)</span>}>
                    <Input className="h-12 rounded-xl border-slate-200 font-mono uppercase" placeholder="Ví dụ: RV-HQC-ECO" />
                  </Form.Item>
                </Col>
              </Row>
            </div>
          </Col>

          {/* CỘT PHẢI: KHỐI FILE PHƯƠNG TIỆN */}
          <Col xs={24} lg={8}>
            <div className="space-y-6">
              {/* KHỐI ẢNH ĐẠI DIỆN */}
              <div className="bg-white/50 backdrop-blur-xl border border-white p-6 rounded-3xl shadow-xs">
                <h3 className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2"><ImageIcon size={14} className="text-blue-500" /> Ảnh đại diện sản phẩm</h3>
                <Form.Item name="thumbnail" hidden rules={[{ required: true, message: 'Vui lòng tải lên ảnh đại diện!' }]}><Input /></Form.Item>
                <Upload.Dragger customRequest={handleCustomUpload} showUploadList={false} className="overflow-hidden rounded-2xl border-dashed border-slate-300 bg-white/30">
                  {imageUrl ? (
                    <img src={`${imageBaseUrl}/${imageUrl}`} className="w-full h-44 object-cover rounded-xl animate-in fade-in duration-300" alt="Product Thumbnail" />
                  ) : (
                    <div className="py-6">
                      <UploadCloud size={28} className="text-blue-500 mb-2 mx-auto" />
                      <p className="text-xs font-black text-slate-600 uppercase tracking-wide">Tải ảnh bìa</p>
                    </div>
                  )}
                </Upload.Dragger>
              </div>

              {/* KHỐI ALBUM ẢNH CHI TIẾT */}
              <div className="bg-white/50 backdrop-blur-xl border border-white p-6 rounded-3xl shadow-xs">
                <h3 className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2"><Images size={14} className="text-blue-500" /> Album catalogue chi tiết</h3>
                <Upload
                  customRequest={handleAlbumUpload}
                  listType="picture-card"
                  fileList={albumFileList}
                  onChange={({ fileList }) => setAlbumFileList(fileList)}
                  multiple
                  maxCount={10}
                  className="ant-upload-glass"
                >
                  {albumFileList.length < 10 && (
                    <div className="text-center">
                      <Plus size={18} className="mx-auto text-slate-400 mb-1" />
                      <div className="text-[10px] font-black uppercase text-slate-500 tracking-wide">Thêm ảnh</div>
                    </div>
                  )}
                </Upload>
              </div>

              {/* KHỐI HÀNH ĐỘNG HỆ THỐNG */}
              <div className="bg-white/50 backdrop-blur-xl border border-white p-6 rounded-3xl shadow-xs space-y-4">
                <Form.Item name="unit" label={<span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Đơn vị tính quy chuẩn</span>} initialValue="m">
                  <Select className="h-11 font-semibold">
                    <Select.Option value="m">Mét ngang (m)</Select.Option>
                    <Select.Option value="m2">Mét vuông (m²)</Select.Option>
                    <Select.Option value="bộ">Bộ cửa hoàn thiện</Select.Option>
                  </Select>
                </Form.Item>
                <Button type="primary" htmlType="submit" block size="large" loading={loading} icon={<Save size={16} />} className="h-12 bg-blue-600 hover:bg-blue-700 border-none font-black text-xs uppercase tracking-widest shadow-md shadow-blue-500/20 rounded-xl">
                  Lưu sản phẩm
                </Button>
              </div>
            </div>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default ProductForm;