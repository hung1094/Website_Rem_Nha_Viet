import axiosClient from '../api/axiosClient';

const productService = {
  // 1. Lấy toàn bộ danh sách sản phẩm (Admin & Client)
  getAll: () => axiosClient.get('/products'),
  
  // 2. Lấy chi tiết theo ID (Dùng cho trang Edit của Admin)
  getById: (id) => axiosClient.get(`/products/${id}`),
  
  // 3. Lấy chi tiết theo Slug (Dùng cho trang hiển thị phía khách hàng)
  getBySlug: (slug) => axiosClient.get(`/products/detail/${slug}`),
  
  // 4. Tạo sản phẩm mới
  create: (data) => axiosClient.post('/products', data),
  
  // 5. Cập nhật thông tin sản phẩm
  update: (id, data) => axiosClient.put(`/products/${id}`, data),
  
  // 6. Xóa sản phẩm khỏi hệ thống
  delete: (id) => axiosClient.delete(`/products/${id}`),

  /**
   * 7. [ĐÃ SỬA CHUẨN ĐƯỜNG DẪN]: Trỏ thẳng về cổng /upload/image của file uploadRoutes
   * @param {FormData} formData - Đối tượng chứa file ảnh
   * @returns {Promise} Trả về tên file đã được lưu trên server
   */
  uploadImage: (formData) => {
    // 🚀 ĐÃ SỬA: Đồng bộ khớp 100% với cổng router.post('/image') ở Back-end
    return axiosClient.post('/upload/image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};

export default productService;