import React, { useState, useEffect } from 'react';
import { Form, Input, InputNumber, Select, Button, message, Row, Col } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, ArrowLeft, Info, FileText } from 'lucide-react';
import categoryService from '../../../services/categoryService';

const CategoryForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const isEdit = Boolean(id);

  useEffect(() => {
    if (isEdit) {
      setLoading(true);
      categoryService.getById(id)
        .then(res => {
          if (res.success) form.setFieldsValue(res.data);
        })
        .finally(() => setLoading(false));
    }
  }, [id, isEdit, form]);

  // Hàm tạo slug tự động từ tên danh mục
  const createSlug = (str) => {
    return str
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[đĐ]/g, "d")
      .replace(/([^0-9a-z-\s])/g, "")
      .replace(/(\s+)/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-+|-+$/g, "");
  };

  // Tự động điền slug khi người dùng nhập tên
  const handleValuesChange = (changedValues) => {
    if (changedValues.name) {
      form.setFieldsValue({
        slug: createSlug(changedValues.name)
      });
    }
  };

  const onFinish = async (values) => {
    setLoading(true);
    try {
      if (isEdit) {
        await categoryService.update(id, values);
        message.success("Cập nhật danh mục thành công! ✨");
      } else {
        await categoryService.create(values);
        message.success("Đã tạo danh mục mới thành công! 🎉");
      }
      navigate('/admin/categories');
    } catch (error) {
      message.error(error.response?.data?.message || "Lỗi khi lưu dữ liệu!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-in fade-in zoom-in-95 duration-500">
      {/* Header điều hướng */}
      <div className="flex items-center gap-4 mb-8">
        <Button 
          icon={<ArrowLeft size={18} />} 
          onClick={() => navigate('/admin/categories')}
          className="!flex items-center justify-center border-white/40 bg-white/20 backdrop-blur-md"
        />
        <div>
          <h2 className="text-2xl font-bold text-slate-800 m-0">
            {isEdit ? 'Chỉnh sửa danh mục' : 'Thêm danh mục mới'}
          </h2>
          <p className="text-slate-500 text-xs uppercase tracking-widest mt-1">Cấu trúc phân loại Rèm Nhà Việt</p>
        </div>
      </div>

      <Form 
        form={form} 
        layout="vertical" 
        onFinish={onFinish} 
        onValuesChange={handleValuesChange}
        requiredMark={false}
      >
        <Row gutter={[24, 24]}>
          {/* CỘT TRÁI: THÔNG TIN CHÍNH */}
          <Col xs={24} lg={16}>
            <div className="bg-white/40 backdrop-blur-xl border border-white/60 p-8 rounded-[32px] shadow-sm space-y-4">
              <Form.Item 
                name="name" 
                label={<span className="font-bold text-slate-600 flex items-center gap-2"><FileText size={16}/> Tên danh mục</span>}
                rules={[{ required: true, message: 'Tên danh mục không được để trống!' }]}
              >
                <Input placeholder="Ví dụ: Rèm Cầu Vồng" className="h-12 rounded-xl border-white/50 bg-white/50 shadow-inner" />
              </Form.Item>

              <Form.Item 
                name="slug" 
                label={<span className="font-bold text-slate-400">Đường dẫn (Tự động)</span>}
              >
                <Input readOnly className="h-11 rounded-xl border-white/30 bg-slate-100/50 text-slate-400 font-mono" />
              </Form.Item>

              <Form.Item name="description" label={<span className="font-bold text-slate-600">Mô tả danh mục</span>}>
                <Input.TextArea rows={5} placeholder="Nhập mô tả ngắn cho phân loại này..." className="rounded-2xl border-white/50 bg-white/50" />
              </Form.Item>
            </div>
          </Col>

          {/* CỘT PHẢI: CẤU HÌNH BỔ SUNG */}
          <Col xs={24} lg={8}>
            <div className="space-y-6">
              <div className="bg-white/40 backdrop-blur-xl border border-white/60 p-8 rounded-[32px] shadow-sm">
                <h3 className="text-sm font-bold text-slate-700 mb-6 flex items-center gap-2">
                  <Info size={18} className="text-blue-500" /> Trạng thái hiển thị
                </h3>
                
                <Form.Item name="sort_order" label="Thứ tự ưu tiên" initialValue={0}>
                  <InputNumber className="w-full h-11 rounded-xl flex items-center border-white/50 bg-white/50" min={0} />
                </Form.Item>

                <Form.Item name="status" label="Trạng thái" initialValue={1}>
                  <Select className="h-11 w-full">
                    <Select.Option value={1}>Đang hiển thị</Select.Option>
                    <Select.Option value={0}>Tạm ẩn</Select.Option>
                  </Select>
                </Form.Item>

                <Button 
                  type="primary" 
                  htmlType="submit" 
                  block 
                  size="large" 
                  loading={loading}
                  icon={<Save size={20} />}
                  className="h-14 rounded-2xl bg-blue-600 shadow-lg shadow-blue-500/30 mt-6 border-none font-bold"
                >
                  {isEdit ? 'Lưu thay đổi' : 'Tạo danh mục'}
                </Button>
              </div>
            </div>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default CategoryForm;