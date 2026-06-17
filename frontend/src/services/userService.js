import axiosClient from '../api/axiosClient'; // Sử dụng axiosClient để tự động đính kèm Bearer Token

const userService = {
  // 1. Khách hàng lấy thông tin Profile chi tiết cá nhân
  getProfile: () => axiosClient.get('/users/profile'),

  // 2. Khách hàng tự cập nhật sửa đổi thông tin cá nhân
  updateProfile: (data) => axiosClient.put('/users/profile', data),

  // ==========================================
  // HỆ THỐNG API CRUD TÀI KHOẢN DÀNH CHO ADMIN
  // ==========================================

  // 3. Admin lấy toàn bộ danh sách tài khoản trong hệ thống
  adminGetAll: () => axiosClient.get('/users/admin/all'),

  // 4. Admin tạo tài khoản mới thủ công cho nhân viên/khách hàng
  adminCreate: (data) => axiosClient.post('/users/admin/create', data),

  // 5. Admin cập nhật thông tin tài khoản bất kỳ theo ID
  adminUpdate: (id, data) => axiosClient.put(`/users/admin/update/${id}`, data),

  // 6. Admin xóa tài khoản theo ID ra khỏi hệ thống
  adminDelete: (id) => axiosClient.delete(`/users/admin/delete/${id}`)
};

export default userService;