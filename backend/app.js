const express = require('express');
const cors = require('cors');
const path = require('path');
const { errorHandler } = require('./middlewares/errorMiddleware');

// ==========================================
// 1. IMPORT ROUTES
// ==========================================
const authRoutes = require('./routes/authRoutes'); 
const categoryRoutes = require('./routes/categoryRoutes');
const productRoutes = require('./routes/productRoutes');
const uploadRoutes = require('./routes/uploadRoute');
const estimatorRoutes = require('./routes/estimatorRoutes');
const orderRoutes = require('./routes/orderRoutes');
const userRoutes = require('./routes/userRoutes'); // 🚀 ĐÃ BỔ SUNG: Import route tài khoản
const contactRoutes = require('./routes/contactRoutes'); // 🚀 ĐÃ BỔ SUNG: Import route liên hệ khách hàng
const constructionRoutes = require('./routes/constructionRoutes');

const app = express();

// ==========================================
// 2. MIDDLEWARES HỆ THỐNG
// ==========================================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Hỗ trợ đọc dữ liệu từ form-urlencoded

// ==========================================
// 3. API ENDPOINTS
// ==========================================

// Route kiểm tra trạng thái server
app.get('/', (req, res) => {
    res.send('🚀 API Rèm Nhà Việt đã sẵn sàng hoạt động!');
});

// Định tuyến API theo phiên bản v1
app.use('/api/v1/auth', authRoutes);     
app.use('/api/v1/categories', categoryRoutes); // API quản lý danh mục sản phẩm rèm
app.use('/api/v1/products', productRoutes); // API quản lý sản phẩm rèm và danh mục
app.use('/api/v1/upload', uploadRoutes); // API xử lý upload file ảnh sản phẩm
app.use('/api/v1/estimator', estimatorRoutes); // API tính toán dự toán chi phí thời gian thực
app.use('/api/v1/orders', orderRoutes); // API quản lý đơn hàng và lịch khảo sát
app.use('/api/v1/users', userRoutes); // 🚀 ĐÃ BỔ SUNG: Kích hoạt van xả API quản lý người dùng & profile
app.use('/api/v1/contacts', contactRoutes); // 🚀 ĐÃ BỔ SUNG: Kích hoạt van xả API quản lý liên hệ khách hàng
app.use('/api/v1/constructions', constructionRoutes); // 🚀 ĐÃ BỔ SUNG: Kích hoạt van xả API quản lý công trình
// ==========================================
// 4. STATIC ASSETS & ERROR HANDLING
// ==========================================

// Phục vụ file tĩnh (Ảnh sản phẩm rèm)
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

// Middleware xử lý lỗi tập trung (Luôn để cuối cùng)
app.use(errorHandler);

module.exports = app;