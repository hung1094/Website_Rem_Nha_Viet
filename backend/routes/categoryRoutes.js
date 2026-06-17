const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');

// Đường dẫn: /api/v1/categories
router.route('/')
    .get(categoryController.getCategories)   // Lấy danh sách danh mục
    .post(categoryController.createCategory); // Tạo mới danh mục

// Đường dẫn: /api/v1/categories/:id
router.route('/:id')
    .get(categoryController.getCategoryById)  // Lấy chi tiết 1 danh mục
    .put(categoryController.updateCategory)   // Cập nhật danh mục
    .delete(categoryController.deleteCategory); // Xóa danh mục

module.exports = router;