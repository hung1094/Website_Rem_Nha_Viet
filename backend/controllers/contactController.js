const contactService = require('../services/contactService');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');

// 1. Khách hàng gửi liên hệ (Public - Không cần đăng nhập)
const submitContact = asyncHandler(async (req, res) => {
  const contactId = await contactService.submitContact(req.body);
  res.status(201).json(
    new ApiResponse(201, { contactId }, "Gửi thông tin liên hệ tư vấn thành công! Nhân viên Rèm Nhà Việt sẽ liên hệ bạn sớm nhất.")
  );
});

// 2. Admin lấy toàn bộ danh sách lời nhắn liên hệ
const getAdminContacts = asyncHandler(async (req, res) => {
  const data = await contactService.getAllContacts();
  res.status(200).json(new ApiResponse(200, data, "Tải danh sách liên hệ thành công!"));
});

// 3. Admin cập nhật tiến độ liên hệ
const updateContactStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  await contactService.updateStatus(id, status);
  res.status(200).json(new ApiResponse(200, null, "Cập nhật tiến trình tư vấn thành công!"));
});

// 4. Admin xoá liên hệ rác
const deleteContact = asyncHandler(async (req, res) => {
  await contactService.deleteContact(req.params.id);
  res.status(200).json(new ApiResponse(200, null, "Đã gỡ bỏ bản ghi lời nhắn khỏi hệ thống!"));
});

module.exports = {
  submitContact,
  getAdminContacts,
  updateContactStatus,
  deleteContact
};