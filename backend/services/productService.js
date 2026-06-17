const ProductModel = require('../models/product');
const ApiError = require('../utils/ApiError');
const slugify = require('slugify');

class ProductService {
    static async getAll() {
        return await ProductModel.findAll();
    }

    static async getOne(id) {
        const product = await ProductModel.findById(id);
        if (!product) throw new ApiError(404, "Sản phẩm không tồn tại");
        return product;
    }

    static async getDetailBySlug(slug) {
        const product = await ProductModel.findBySlug(slug);
        if (!product) throw new ApiError(404, "Sản phẩm không tồn tại hoặc đã bị ẩn");
        return product;
    }

    static async create(data) {
        if (data.name) {
            data.slug = slugify(data.name, { lower: true, locale: 'vi' });
        }
        return await ProductModel.create(data);
    }

    static async update(id, data) {
        const product = await this.getOne(id); 
        
        if (data.name) {
            data.slug = slugify(data.name, { lower: true, locale: 'vi' });
        }

        return await ProductModel.update(id, { ...product, ...data });
    }

    static async delete(id) {
        const deleted = await ProductModel.delete(id);
        if (!deleted) throw new ApiError(404, "Không tìm thấy sản phẩm để xóa");
        return true;
    }
}

module.exports = ProductService;