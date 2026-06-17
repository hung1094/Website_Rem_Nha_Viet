const CategoryModel = require('../models/Category');
const ApiError = require('../utils/ApiError');
const slugify = require('slugify');

class CategoryService {
    // Lấy tất cả danh mục
    static async getAll() {
        return await CategoryModel.findAll();
    }

    // Lấy chi tiết một danh mục
    static async getOne(id) {
        const category = await CategoryModel.findById(id);
        if (!category) throw new ApiError(404, "Danh mục không tồn tại");
        return category;
    }

    // Tạo danh mục mới
    static async create(data) {
        // Tự động tạo slug nếu chưa có
        if (data.name && !data.slug) {
            data.slug = slugify(data.name, { lower: true, locale: 'vi' });
        }
        return await CategoryModel.create(data);
    }

    // Cập nhật danh mục
    static async update(id, data) {
        const category = await this.getOne(id); // Kiểm tra tồn tại trước
        
        if (data.name) {
            data.slug = slugify(data.name, { lower: true, locale: 'vi' });
        }
        
        return await CategoryModel.update(id, { ...category, ...data });
    }

    // Xóa danh mục
    static async delete(id) {
        const deleted = await CategoryModel.delete(id);
        if (!deleted) throw new ApiError(404, "Không tìm thấy danh mục để xóa");
        return true;
    }
}

module.exports = CategoryService;