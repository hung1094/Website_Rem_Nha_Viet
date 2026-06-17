const db = require('../config/db');

const userModel = {
  // Tìm người dùng theo username
  findByUsername: async (username) => {
    const [rows] = await db.execute('SELECT * FROM users WHERE username = ?', [username]);
    return rows[0];
  },

  // Tìm người dùng theo email (tránh trùng lặp)
  findByEmail: async (email) => {
    const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  },

  // Tìm người dùng theo ID chi tiết
  findById: async (id) => {
    const [rows] = await db.execute(
      'SELECT id, username, email, phone, full_name, role, status, created_at FROM users WHERE id = ?', 
      [id]
    );
    return rows[0];
  },

  // Lấy toàn bộ danh sách tài khoản (Admin quản lý)
  findAll: async () => {
    const [rows] = await db.execute(
      'SELECT id, username, email, phone, full_name, role, status, created_at FROM users ORDER BY created_at DESC'
    );
    return rows;
  },

  // Tạo người dùng mới
  create: async (userData) => {
    const { username, email, phone, password, full_name, role } = userData;
    const sql = `INSERT INTO users (username, email, phone, password, full_name, role, status) 
                 VALUES (?, ?, ?, ?, ?, ?, 1)`;
    const [result] = await db.execute(sql, [username, email, phone, password, full_name, role || 'customer']);
    return result.insertId;
  },

  // Cập nhật thông tin tài khoản (Dùng chung cho cả Khách sửa Profile và Admin CRUD)
  update: async (id, userData) => {
    const { email, phone, full_name, role, password } = userData;
    
    let sql = `UPDATE users SET email = ?, phone = ?, full_name = ?, role = ?`;
    let params = [email, phone, full_name, role];

    // Nếu có truyền mật khẩu mới vào thì tiến hành cập nhật đè luôn
    if (password) {
      sql += `, password = ?`;
      params.push(password);
    }

    sql += ` WHERE id = ?`;
    params.push(id);

    const [result] = await db.execute(sql, params);
    return result.affectedRows > 0;
  },

  // Xóa bỏ tài khoản khỏi hệ thống
  delete: async (id) => {
    const [result] = await db.execute('DELETE FROM users WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
};

module.exports = userModel;