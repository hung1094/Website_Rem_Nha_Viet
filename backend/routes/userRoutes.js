const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');

// Cổng bảo mật dành cho mọi người dùng đã đăng nhập (Khách sửa thông tin cá nhân)
router.get('/profile', authMiddleware.verifyToken, userController.getMyProfile);
router.put('/profile', authMiddleware.verifyToken, userController.updateMyProfile);

// Cổng bảo mật tuyệt đối dành riêng cho Quản trị viên (Admin CRUD Tài khoản)
router.get('/admin/all', authMiddleware.verifyToken, authMiddleware.isAdmin, userController.adminGetAllUsers);
router.post('/admin/create', authMiddleware.verifyToken, authMiddleware.isAdmin, userController.adminCreateUser);
router.put('/admin/update/:id', authMiddleware.verifyToken, authMiddleware.isAdmin, userController.adminUpdateUser);
router.delete('/admin/delete/:id', authMiddleware.verifyToken, authMiddleware.isAdmin, userController.adminDeleteUser);

module.exports = router;