const contactModel = require('../models/contactModel');
const ApiError = require('../utils/ApiError');

const contactService = {
  // 1. Logic xử lý tiếp nhận thông tin liên hệ khách gửi (Public)
  submitContact: async (contactData) => {
    if (!contactData.name || !contactData.name.trim()) {
      throw new ApiError(400, "Vui lòng để lại họ và tên để nhân viên tiện xưng hô!");
    }
    if (!contactData.phone || !contactData.phone.trim()) {
      throw new ApiError(400, "Hệ thống cần số điện thoại của bạn để gọi lại tư vấn!");
    }
    return await contactModel.create(contactData);
  },

  // 2. Logic lấy toàn bộ danh sách liên hệ cho Admin
  getAllContacts: async () => {
    return await contactModel.findAll();
  },

  // 3. Logic cập nhật tiến độ cuộc gọi tư vấn mẫu rèm
  updateStatus: async (id, status) => {
    const allowedStatus = ['new', 'processing', 'done'];
    if (!allowedStatus.includes(status)) {
      throw new ApiError(400, "Trạng thái xử lý liên hệ truyền lên không hợp lệ!");
    }
    const updated = await contactModel.updateStatus(id, status);
    if (!updated) throw new ApiError(404, "Không tìm thấy thông tin liên hệ yêu cầu!");
    return true;
  },

  // 4. Logic xoá bỏ bản ghi rác
  deleteContact: async (id) => {
    const deleted = await contactModel.delete(id);
    if (!deleted) throw new ApiError(404, "Bản ghi liên hệ này không tồn tại!");
    return true;
  }
};

module.exports = contactService;