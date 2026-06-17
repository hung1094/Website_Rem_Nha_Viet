const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306, // Thêm cổng mặc định
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'remnhaviet',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    // Giúp xử lý múi giờ Việt Nam đồng bộ với Server
    timezone: '+07:00', 
    // Hỗ trợ trả về kiểu số cho các trường BIGINT (giá tiền) thay vì kiểu chuỗi
    supportBigNumbers: true,
    bigNumberStrings: false 
});

// Kiểm tra kết nối ngay khi khởi động
pool.getConnection()
    .then(conn => {
        console.log("✅ MySQL: Đã kết nối thành công tới database 'remnhaviet'!");
        conn.release();
    })
    .catch(err => {
        console.error("❌ MySQL: Kết nối thất bại!");
        console.error("Chi tiết lỗi:", err.message);
    });

module.exports = pool;