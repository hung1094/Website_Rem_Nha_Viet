const db = require('../config/db');

class Category {
    // Lấy tất cả danh mục
    static async findAll() {
        const [rows] = await db.execute('SELECT * FROM categories ORDER BY sort_order ASC');
        return rows;
    }

    // Tìm danh mục theo ID
    static async findById(id) {
        const [rows] = await db.execute('SELECT * FROM categories WHERE id = ?', [id]);
        return rows[0];
    }

    // Tạo danh mục mới
    static async create(data) {
        const { name, slug, thumbnail, description, parent_id, sort_order, seo_title, seo_description } = data;
        const [result] = await db.execute(
            `INSERT INTO categories (name, slug, thumbnail, description, parent_id, sort_order, seo_title, seo_description) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [name, slug, thumbnail || null, description || null, parent_id || null, sort_order || 0, seo_title || null, seo_description || null]
        );
        return result.insertId;
    }

    // Cập nhật danh mục
    static async update(id, data) {
        const { name, slug, thumbnail, description, parent_id, sort_order, status, seo_title, seo_description } = data;
        const [result] = await db.execute(
            `UPDATE categories 
             SET name = ?, slug = ?, thumbnail = ?, description = ?, parent_id = ?, sort_order = ?, status = ?, seo_title = ?, seo_description = ? 
             WHERE id = ?`,
            [name, slug, thumbnail, description, parent_id, sort_order, status, seo_title, seo_description, id]
        );
        return result.affectedRows > 0;
    }

    // Xóa danh mục
    static async delete(id) {
        const [result] = await db.execute('DELETE FROM categories WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
}

module.exports = Category;