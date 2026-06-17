const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const authMiddleware = require('../middlewares/authMiddleware');

// Đầu cổng công khai dành cho tất cả mọi người dùng vãng lai
router.post('/submit', contactController.submitContact);

// Đầu cổng quản lý tối cao dành riêng cho Admin điều hành
router.get('/admin', authMiddleware.verifyToken, authMiddleware.isAdmin, contactController.getAdminContacts);
router.put('/:id/status', authMiddleware.verifyToken, authMiddleware.isAdmin, contactController.updateContactStatus);
router.delete('/:id', authMiddleware.verifyToken, authMiddleware.isAdmin, contactController.deleteContact);

module.exports = router;