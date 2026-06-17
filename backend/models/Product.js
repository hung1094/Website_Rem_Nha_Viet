const db = require('../config/db');

class Product {
    // 1. Lấy tất cả sản phẩm (Gộp album ảnh chi tiết bằng GROUP_CONCAT)
    static async findAll() {
        const [rows] = await db.execute(`
            SELECT p.*, c.name as category_name, GROUP_CONCAT(pi.image) as album_images
            FROM products p 
            LEFT JOIN categories c ON p.category_id = c.id 
            LEFT JOIN product_images pi ON p.id = pi.product_id
            GROUP BY p.id
            ORDER BY p.created_at DESC
        `);

        // Chuyển chuỗi ghép bằng dấu phẩy "anh1.jpg,anh2.jpg" thành mảng Array ['anh1.jpg', 'anh2.jpg']
        return rows.map(row => {
            row.images = row.album_images ? row.album_images.split(',') : [];
            delete row.album_images; // Xóa bỏ trường chuỗi tạm sau khi bóc tách
            return row;
        });
    }

    // 2. Tìm sản phẩm theo ID (Dùng cho trang Edit của Admin)
    static async findById(id) {
        const [rows] = await db.execute(`
            SELECT p.*, pi.image as album_image
            FROM products p
            LEFT JOIN product_images pi ON p.id = pi.product_id
            WHERE p.id = ?
        `, [id]);
        
        if (rows.length === 0) return null;
        
        // Gom gom nhiều dòng (mỗi dòng 1 ảnh ngoại) về thành 1 đối tượng duy nhất kèm mảng images
        const product = { ...rows[0] };
        product.images = rows.filter(r => r.album_image).map(r => r.album_image);
        delete product.album_image;
        return product;
    }

    // 3. Tìm sản phẩm theo Slug (Dùng cho trang chi tiết khách hàng xem)
    static async findBySlug(slug) {
        const [rows] = await db.execute(`
            SELECT p.*, pi.image as album_image
            FROM products p
            LEFT JOIN product_images pi ON p.id = pi.product_id
            WHERE p.slug = ? AND p.status = 1
        `, [slug]);
        
        if (rows.length === 0) return null;
        
        const product = { ...rows[0] };
        product.images = rows.filter(r => r.album_image).map(r => r.album_image);
        delete product.album_image;
        return product;
    }

    // 4. Tạo sản phẩm mới - SỬ DỤNG TRANSACTION CHO 2 BẢNG
    static async create(data) {
        const {
            category_id, name, slug, sku = null, price = 0, sale_price = 0,
            unit = 'm', stock = 0, thumbnail, images = [], content = null,
            short_description = null, is_featured = 0, seo_title = null, seo_description = null
        } = data;

        if (!category_id || !name || !slug || !thumbnail) {
            throw new Error("Dữ liệu không hợp lệ: Thiếu category_id, name, slug hoặc thumbnail.");
        }

        // Xin cấp một kết nối độc lập từ pool để làm giao dịch Transaction
        const conn = await db.getConnection();
        try {
            await conn.beginTransaction(); // Bắt đầu phiên giao dịch khép kín

            // Bước A: Chèn thông tin vào bảng products chính
            const [result] = await conn.execute(
                `INSERT INTO products (category_id, name, slug, sku, price, sale_price, unit, stock, thumbnail, content, short_description, is_featured, seo_title, seo_description) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    category_id, name, slug, sku ?? null, price ?? 0, sale_price ?? 0, unit ?? 'm', 
                    stock ?? 0, thumbnail, content ?? null, short_description ?? null, 
                    is_featured ?? 0, seo_title ?? null, seo_description ?? null
                ]
            );
            const productId = result.insertId; // Lấy ID sản phẩm vừa sinh ra

            // Bước B: Chèn loạt ảnh album chi tiết vào bảng phụ product_images
            if (images && images.length > 0) {
                for (const img of images) {
                    await conn.execute(
                        `INSERT INTO product_images (product_id, image) VALUES (?, ?)`,
                        [productId, img]
                    );
                }
            }

            await conn.commit(); // Ghi nhận thay đổi vĩnh viễn vào DB nếu mọi thứ thông suốt
            return productId;
        } catch (error) {
            await conn.rollback(); // Hủy bỏ, khôi phục lại trạng thái cũ nếu phát sinh bất kỳ lỗi nào
            throw error;
        } finally {
            conn.release(); // Trả lại kết nối vào Pool hệ thống
        }
    }

    // 5. Cập nhật sản phẩm - ĐỒNG BỘ 2 BẢNG QUA TRANSACTION
    static async update(id, data) {
        const {
            category_id, name, slug, sku = null, price = 0, sale_price = 0,
            unit = 'm', stock = 0, thumbnail, images = [], content = null,
            short_description = null, is_featured = 0, status = 1, seo_title = null, seo_description = null
        } = data;

        const conn = await db.getConnection();
        try {
            await conn.beginTransaction();

            // Bước A: Cập nhật thông tin cốt lõi bảng products
            await conn.execute(
                `UPDATE products 
                 SET category_id = ?, name = ?, slug = ?, sku = ?, price = ?, sale_price = ?, unit = ?, stock = ?, thumbnail = ?, content = ?, short_description = ?, is_featured = ?, status = ?, seo_title = ?, seo_description = ? 
                 WHERE id = ?`,
                [
                    category_id, name, slug, sku ?? null, price ?? 0, sale_price ?? 0, unit ?? 'm', 
                    stock ?? 0, thumbnail, content ?? null, short_description ?? null, is_featured ?? 0, 
                    status ?? 1, seo_title ?? null, seo_description ?? null, id
                ]
            );

            // Bước B: Xóa toàn bộ album ảnh cũ của sản phẩm này trong bảng product_images
            await conn.execute(`DELETE FROM product_images WHERE product_id = ?`, [id]);

            // Bước C: Chèn lại loạt album ảnh mới từ giao diện gửi lên
            if (images && images.length > 0) {
                for (const img of images) {
                    await conn.execute(
                        `INSERT INTO product_images (product_id, image) VALUES (?, ?)`,
                        [id, img]
                    );
                }
            }

            await conn.commit();
            return true;
        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    }

    // 6. Xóa sản phẩm (Ràng buộc khóa ngoại ON DELETE CASCADE sẽ tự động xóa sạch ảnh ở bảng product_images)
    static async delete(id) {
        const [result] = await db.execute('DELETE FROM products WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
}

module.exports = Product;