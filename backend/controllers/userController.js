const userService = require('../services/userService');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');

// 1. Khách hàng tự thao tác với Profile cá nhân
const getMyProfile = asyncHandler(async (req, res) => {
  const data = await userService.getProfile(req.user.id);
  res.status(200).json(new ApiResponse(200, data, "Tải thông tin cá nhân thành công!"));
});

const updateMyProfile = asyncHandler(async (req, res) => {
  await userService.updateProfile(req.user.id, req.body);
  res.status(200).json(new ApiResponse(200, null, "Cập nhật hồ sơ thành công!"));
});

// ==========================================
// 2. BAN ĐIỀU HÀNH ADMIN QUẢN LÝ TÀI KHOẢN (CRUD)
// ==========================================

const adminGetAllUsers = asyncHandler(async (req, res) => {
  const data = await userService.adminGetAllUsers();
  res.status(200).json(new ApiResponse(200, data, "Tải danh sách người dùng thành công!"));
});

const adminCreateUser = asyncHandler(async (req, res) => {
  const userId = await userService.adminCreateUser(req.body);
  res.status(201).json(new ApiResponse(201, { userId }, "Khởi tạo tài khoản mới thành công!"));
});

const adminUpdateUser = asyncHandler(async (req, res) => {
  await userService.adminUpdateUser(req.params.id, req.body);
  res.status(200).json(new ApiResponse(200, null, "Đã cập nhật thông tin tài khoản!"));
});

const adminDeleteUser = asyncHandler(async (req, res) => {
  await userService.adminDeleteUser(req.params.id);
  res.status(200).json(new ApiResponse(200, null, "Đã xóa tài khoản ra khỏi hệ thống!"));
});

module.exports = {
  getMyProfile,
  updateMyProfile,
  adminGetAllUsers,
  adminCreateUser,
  adminUpdateUser,
  adminDeleteUser
};