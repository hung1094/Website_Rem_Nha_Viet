const ConstructionModel = require('../models/constructionModel');
const ApiError = require('../utils/ApiError');

class ConstructionService {
    static async getAllConstructions() {
        const data = await ConstructionModel.findAll();
        return data.map(item => ({
            ...item,
            images: item.images ? JSON.parse(item.images) : []
        }));
    }

    static async getConstructionById(id) {
        const item = await ConstructionModel.findById(id);
        if (!item) throw new ApiError(404, "Hồ sơ dự án công trình này không tồn tại!");
        
        // Giải mã album ảnh phụ
        item.images = item.images ? JSON.parse(item.images) : [];
        
        // 🚀 BỔ SUNG: Kéo kèm theo danh sách đánh giá của chủ nhà để show ra màn hình tăng uy tín
        const reviews = await ConstructionModel.findReviewsByConstructionId(id);
        
        return {
            ...item,
            reviews: reviews || []
        };
    }

    static async createConstruction(rawData) {
        if (!rawData.title || !rawData.cover_image) {
            throw new ApiError(400, "Vui lòng điền đầy đủ tiêu đề công trình và ảnh bìa đại diện!");
        }

        const payload = {
            ...rawData,
            images: JSON.stringify(rawData.images || []) // Mã hóa mảng ảnh phụ an toàn
        };
        
        return await ConstructionModel.create(payload);
    }

    static async updateConstruction(id, rawData) {
        const exists = await ConstructionModel.findById(id);
        if (!exists) throw new ApiError(404, "Không tìm thấy thông tin công trình cần cập nhật!");

        const payload = {
            ...rawData,
            images: JSON.stringify(rawData.images || [])
        };

        return await ConstructionModel.update(id, payload);
    }

    static async deleteConstruction(id) {
        const isDeleted = await ConstructionModel.delete(id);
        if (!isDeleted) throw new ApiError(404, "Bản ghi công trình không tồn tại hoặc đã bị xóa trước đó!");
        return true;
    }
}

module.exports = ConstructionService;