const asyncHandler = require('../utils/asyncHandler');
const CategoryService = require('../services/categoryService');
const ApiResponse = require('../utils/ApiResponse');

// 1. Lấy tất cả danh mục
exports.getCategories = asyncHandler(async (req, res) => {
    const data = await CategoryService.getAll();
    res.status(200).json(new ApiResponse(200, data, "Lấy danh sách thành công"));
});

// 2. Lấy chi tiết 1 danh mục theo ID
exports.getCategoryById = asyncHandler(async (req, res) => {
    const data = await CategoryService.getOne(req.params.id);
    res.status(200).json(new ApiResponse(200, data));
});

// 3. Tạo danh mục mới
exports.createCategory = asyncHandler(async (req, res) => {
    const id = await CategoryService.create(req.body);
    res.status(201).json(new ApiResponse(201, { id }, "Tạo danh mục thành công"));
});

// 4. Cập nhật danh mục
exports.updateCategory = asyncHandler(async (req, res) => {
    await CategoryService.update(req.params.id, req.body);
    res.status(200).json(new ApiResponse(200, null, "Cập nhật danh mục thành công"));
});

// 5. Xóa danh mục
exports.deleteCategory = asyncHandler(async (req, res) => {
    await CategoryService.delete(req.params.id);
    res.status(200).json(new ApiResponse(200, null, "Đã xóa danh mục"));
});