const userModel = require('../models/userModel');
const bcrypt = require('bcryptjs');
const ApiError = require('../utils/ApiError');

const userService = {
  // Tìm kiếm nhanh phục vụ xác thực
  getByUsername: async (username) => {
    return await userModel.findByUsername(username);
  },

  getByEmail: async (email) => {
    return await userModel.findByEmail(email);
  },

  // Khách hàng tự lấy Profile cá nhân
  getProfile: async (id) => {
    const user = await userModel.findById(id);
    if (!user) throw new ApiError(404, "Không tìm thấy tài khoản yêu cầu!");
    return user;
  },

  // Khách hàng cập nhật thông tin cá nhân
  updateProfile: async (id, profileData) => {
    const current = await userModel.findById(id);
    if (!current) throw new ApiError(404, "Tài khoản không tồn tại!");

    // Ép cứng quyền hạn (role) cũ để khách không thể tự hack chuyển vai trò thành admin
    profileData.role = current.role;

    if (profileData.password) {
      profileData.password = await bcrypt.hash(profileData.password, 10);
    }
    return await userModel.update(id, profileData);
  },

  // ==========================================
  // HỆ THỐNG ĐIỀU HÀNH CRUD DÀNH CHO ADMIN
  // ==========================================
  
  adminGetAllUsers: async () => {
    return await userModel.findAll();
  },

  adminCreateUser: async (userData) => {
    const userExists = await userModel.findByUsername(userData.username);
    if (userExists) throw new ApiError(400, "Tên đăng nhập hệ thống đã tồn tại!");

    // Mật khẩu khởi tạo mặc định là 123456 nếu admin bỏ trống ô nhập
    userData.password = await bcrypt.hash(userData.password || '123456', 10);
    return await userModel.create(userData);
  },

  adminUpdateUser: async (id, userData) => {
    if (userData.password) {
      userData.password = await bcrypt.hash(userData.password, 10);
    }
    const updated = await userModel.update(id, userData);
    if (!updated) throw new ApiError(404, "Cập nhật thất bại, tài khoản không tồn tại!");
    return true;
  },

  adminDeleteUser: async (id) => {
    const deleted = await userModel.delete(id);
    if (!deleted) throw new ApiError(404, "Không thể xóa, tài khoản không tồn tại!");
    return true;
  }
};

module.exports = userService;