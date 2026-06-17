const userService = require('../services/userService');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const authController = {
  // Đăng ký tài khoản mới công khai
  register: async (req, res) => {
    try {
      const { username } = req.body;
      
      const userExists = await userService.getByUsername(username);
      if (userExists) return res.status(400).json({ success: false, message: 'Tên đăng nhập đã tồn tại!' });

      // 🚀 ĐÃ SỬA TẠI ĐÂY: Không băm mật khẩu tại đây nữa! 
      // Truyền thẳng req.body (chứa password thô) sang cho Service xử lý mã hóa 1 lần duy nhất.
      const userId = await userService.adminCreateUser({ ...req.body, role: 'customer' });
      
      res.status(201).json({ success: true, message: 'Đăng ký tài khoản thành công!', userId });
    } catch (error) {
      // Tối ưu bộ bắt lỗi để nhận diện chính xác mã lỗi từ ApiError nếu có
      const statusCode = error.statusCode || 500;
      res.status(statusCode).json({ success: false, message: error.message });
    }
  },

  // Đăng nhập hệ thống (Giữ nguyên - Đã rất chuẩn)
  login: async (req, res) => {
    try {
      const { username, password } = req.body;
      const user = await userService.getByUsername(username);

      if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ success: false, message: 'Tài khoản hoặc mật khẩu không chính xác!' });
      }

      // Nhét đầy đủ danh tính vào Token phục vụ luồng đặt lịch
      const token = jwt.sign(
        { 
          id: user.id, 
          role: user.role, 
          full_name: user.full_name, 
          phone: user.phone, 
          email: user.email 
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
      );

      res.json({
        success: true,
        message: `Chào mừng ${user.full_name || user.username} quay trở lại!`,
        token,
        user: { 
          id: user.id, 
          username: user.username, 
          role: user.role, 
          full_name: user.full_name,
          phone: user.phone,
          email: user.email
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
};

module.exports = authController;