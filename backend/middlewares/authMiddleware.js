const jwt = require('jsonwebtoken');

const authMiddleware = {
  // 1. Kiểm tra Token hợp lệ và giải mã dữ liệu người dùng
  verifyToken: (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ success: false, message: 'Bạn không có quyền truy cập hệ thống!' });
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded; // Nạp toàn bộ data mã hoá (id, role, full_name, phone) vào req.user
      next();
    } catch (err) {
      return res.status(403).json({ success: false, message: 'Mã xác thực không hợp lệ hoặc đã hết hạn!' });
    }
  },

  // 2. ĐÃ TỐI ƯU: Kiểm tra quyền hành Admin trực tiếp từ bộ nhớ request
  isAdmin: (req, res, next) => {
    // Không cần gọi lại verifyToken, tận dụng luôn dữ liệu req.user đã có từ bước trước
    if (req.user && req.user.role === 'admin') {
      next();
    } else {
      return res.status(403).json({ success: false, message: 'Thao tác thất bại! Bạn cần có quyền Quản trị viên.' });
    }
  }
};

module.exports = authMiddleware;