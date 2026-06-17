const db = require('../config/db');

const contactModel = {
  // 1. Khách hàng gửi form liên hệ mới (Chặn lỗi undefined bọc null)
  create: async (contactData) => {
    const { name, phone, email, message } = contactData;
    const sql = `INSERT INTO contacts (name, phone, email, message, status) 
                 VALUES (?, ?, ?, ?, 'new')`;
    const [result] = await db.execute(sql, [
      name ?? null,
      phone ?? null,
      email ?? null,
      message ?? null
    ]);
    return result.insertId;
  },

  // 2. Admin lấy toàn bộ danh sách liên hệ tư vấn khách gửi
  findAll: async () => {
    const [rows] = await db.execute('SELECT * FROM contacts ORDER BY created_at DESC');
    return rows;
  },

  // 3. Admin chuyển trạng thái tiến độ cuộc gọi tư vấn (new -> processing -> done)
  updateStatus: async (id, status) => {
    const [result] = await db.execute(
      'UPDATE contacts SET status = ? WHERE id = ?',
      [status, id]
    );
    return result.affectedRows > 0;
  },

  // 4. Admin xoá bản ghi liên hệ rác khỏi hệ thống
  delete: async (id) => {
    const [result] = await db.execute('DELETE FROM contacts WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
};

module.exports = contactModel;