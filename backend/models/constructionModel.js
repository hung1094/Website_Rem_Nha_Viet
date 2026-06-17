const db = require('../config/db');

class ConstructionModel {
    static async findAll() {
        const [rows] = await db.execute('SELECT * FROM constructions ORDER BY created_at DESC');
        return rows;
    }

    static async findById(id) {
        const [rows] = await db.execute('SELECT * FROM constructions WHERE id = ?', [id]);
        return rows[0];
    }

    // 🚀 BỔ SUNG: Truy vấn đống đánh giá của chủ nhà liên kết với công trình này
    static async findReviewsByConstructionId(constructionId) {
        const [rows] = await db.execute(
            'SELECT * FROM construction_reviews WHERE construction_id = ? ORDER BY created_at DESC',
            [constructionId]
        );
        return rows;
    }

    static async create(data) {
        const { title, location, date_string, type, fabric, description, cover_image, images, video_file, youtube_url, tiktok_url } = data;
        const [result] = await db.execute(
            `INSERT INTO constructions (title, location, date_string, type, fabric, description, cover_image, images, video_file, youtube_url, tiktok_url) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [title, location, date_string, type, fabric, description, cover_image, images, video_file || null, youtube_url || null, tiktok_url || null]
        );
        return result.insertId;
    }

    static async update(id, data) {
        const { title, location, date_string, type, fabric, description, cover_image, images, video_file, youtube_url, tiktok_url } = data;
        const [result] = await db.execute(
            `UPDATE constructions 
             SET title = ?, location = ?, date_string = ?, type = ?, fabric = ?, description = ?, cover_image = ?, images = ?, video_file = ?, youtube_url = ?, tiktok_url = ?
             WHERE id = ?`,
            [title, location, date_string, type, fabric, description, cover_image, images, video_file || null, youtube_url || null, tiktok_url || null, id]
        );
        return result.affectedRows > 0;
    }

    static async delete(id) {
        const [result] = await db.execute('DELETE FROM constructions WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
}

module.exports = ConstructionModel;