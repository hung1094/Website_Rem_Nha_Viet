const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const authMiddleware = require('../middlewares/authMiddleware'); 

// Tuyến đường cho khách hàng công khai
router.post('/book-survey', authMiddleware.verifyToken, orderController.bookSurvey);
router.get('/my-orders', authMiddleware.verifyToken, orderController.getMyOrders); // KÍCH HOẠT ĐƯỜNG DẪN MỚI

// Tuyến đường nội bộ của ban quản trị Admin
router.get('/admin', authMiddleware.verifyToken, authMiddleware.isAdmin, orderController.getAdminOrders);
router.put('/:id/status', authMiddleware.verifyToken, authMiddleware.isAdmin, orderController.updateOrderStatus);

module.exports = router;