const db = require('../config/db');

const otpModel = {
  // Xóa bỏ các mã OTP cũ của Email/SĐT này nếu có
  clearOldOTP: async (target) => {
    return await db.execute('DELETE FROM otps WHERE target = ?', [target]);
  },

  // Lưu mã OTP mới kèm thời gian hết hạn
  saveOTP: async (target, code, expiresAt) => {
    return await db.execute(
      'INSERT INTO otps (target, code, expires_at) VALUES (?, ?, ?)',
      [target, code, expiresAt]
    );
  },

  // Tìm kiếm mã OTP hợp lệ gần nhất
  findValidOTP: async (target, code) => {
    const [rows] = await db.execute(
      'SELECT * FROM otps WHERE target = ? AND code = ?',
      [target, code]
    );
    return rows[0] || null;
  }
};

module.exports = otpModel;