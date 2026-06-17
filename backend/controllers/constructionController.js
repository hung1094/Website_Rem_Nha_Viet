const ConstructionService = require('../services/constructionService');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');

const sanitizeConstructionData = (body) => {
    const cleanData = { ...body };
    const targetFields = ['title', 'location', 'type', 'cover_image', 'images', 'video_file', 'youtube_url', 'tiktok_url'];

    targetFields.forEach(field => {
        if (cleanData[field] === undefined || cleanData[field] === '') {
            cleanData[field] = null;
        }
    });
    return cleanData;
};

const constructionController = {
    getAll: asyncHandler(async (req, res) => {
        const data = await ConstructionService.getAllConstructions();
        res.status(200).json(new ApiResponse(200, data, "Tải danh sách dữ liệu công trình thành công!"));
    }),

    getById: asyncHandler(async (req, res) => {
        const data = await ConstructionService.getConstructionById(req.params.id);
        res.status(200).json(new ApiResponse(200, data, "Tải chi tiết tư liệu dự án thành công!"));
    }),

    create: asyncHandler(async (req, res) => {
        const sanitizedBody = sanitizeConstructionData(req.body);
        const insertId = await ConstructionService.createConstruction(sanitizedBody);
        res.status(201).json(new ApiResponse(201, { insertId }, "Đã lưu bản đăng tải công trình đa phương tiện mới!"));
    }),

    update: asyncHandler(async (req, res) => {
        const sanitizedBody = sanitizeConstructionData(req.body);
        await ConstructionService.updateConstruction(req.params.id, sanitizedBody);
        res.status(200).json(new ApiResponse(200, null, "Cập nhật dữ liệu đa phương tiện công trình thành công!"));
    }),

    delete: asyncHandler(async (req, res) => {
        await ConstructionService.deleteConstruction(req.params.id);
        res.status(200).json(new ApiResponse(200, null, "Đã gỡ bỏ vĩnh viễn album tư liệu khỏi hệ thống!"));
    })
};

module.exports = constructionController;