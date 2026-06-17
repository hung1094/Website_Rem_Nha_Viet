const app = require('./app');
require('dotenv').config();

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
    console.log(`
    =============================================
    🚀 Server Rèm Nhà Việt đang chạy!
    📡 Cổng: ${PORT}
    🏠 Môi trường: ${process.env.NODE_ENV}
    🔗 URL: http://localhost:${PORT}
    =============================================
    `);
});

// Xử lý lỗi crash server không mong muốn
process.on('unhandledRejection', (err) => {
    console.log('LỖI NGHIÊM TRỌNG (Unhandled Rejection):', err.message);
    server.close(() => process.exit(1));
});

