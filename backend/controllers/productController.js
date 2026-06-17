const asyncHandler = require('../utils/asyncHandler');
const ProductService = require('../services/productService');
const ApiResponse = require('../utils/ApiResponse');

const sanitizeProductData = (body) => {
    const cleanData = { ...body };
    const optionalFields = ['sku', 'content', 'short_description', 'seo_title', 'seo_description', 'price', 'sale_price', 'stock', 'is_featured'];

    optionalFields.forEach(field => {
        if (cleanData[field] === undefined || cleanData[field] === '') {
            if (['price', 'sale_price', 'stock', 'is_featured'].includes(field)) {
                cleanData[field] = 0;
            } else {
                cleanData[field] = null;
            }
        }
    });
    return cleanData;
};

const productController = {
    getProducts: asyncHandler(async (req, res) => {
        const data = await ProductService.getAll();
        res.status(200).json(new ApiResponse(200, data, "Tải danh sách sản phẩm thành công!"));
    }),

    getProductById: asyncHandler(async (req, res) => {
        const data = await ProductService.getOne(req.params.id);
        res.status(200).json(new ApiResponse(200, data, "Tải chi tiết sản phẩm thành công!"));
    }),

    getProductDetail: asyncHandler(async (req, res) => {
        const data = await ProductService.getDetailBySlug(req.params.slug);
        res.status(200).json(new ApiResponse(200, data, "Tải thông tin chi tiết sản phẩm thành công!"));
    }),

    createProduct: asyncHandler(async (req, res) => {
        const sanitizedBody = sanitizeProductData(req.body);
        const id = await ProductService.create(sanitizedBody);
        res.status(201).json(new ApiResponse(201, { id }, "Khai báo thêm mới mẫu rèm vào kho thành công!"));
    }),

    updateProduct: asyncHandler(async (req, res) => {
        const sanitizedBody = sanitizeProductData(req.body);
        await ProductService.update(req.params.id, sanitizedBody);
        res.status(200).json(new ApiResponse(200, null, "Cập nhật dữ liệu thông số mẫu rèm thành công!"));
    }),

    deleteProduct: asyncHandler(async (req, res) => {
        await ProductService.delete(req.params.id);
        res.status(200).json(new ApiResponse(200, null, "Đã dọn dẹp xóa mẫu rèm khỏi hệ thống thành công!"));
    })
};

module.exports = productController;