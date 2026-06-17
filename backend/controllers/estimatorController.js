const asyncHandler = require('../utils/asyncHandler');
const EstimatorService = require('../services/estimatorService');
const ApiResponse = require('../utils/ApiResponse');

// API xử lý tính toán giá trị dự toán thời gian thực
const getPriceEstimation = asyncHandler(async (req, res) => {
    const estimationResult = await EstimatorService.calculateEstimation(req.body);
    
    // Trả về mã thành công 200 kèm đối tượng dữ liệu dự toán toán học sạch
    res.status(200).json(new ApiResponse(200, estimationResult, "Bộ máy tính dự toán chi phí đã hoàn tất xử lý!"));
});

module.exports = {
    getPriceEstimation
};