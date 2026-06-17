const db = require('../config/db');

class Order {
    // A. Ép các biến undefined thành null trước khi thực thi SQL
    static async insertOrder(conn, orderData) {
        const { customer_name, phone, email, address, note, total_amount } = orderData;
        const sql = `INSERT INTO orders (customer_name, phone, email, address, note, total_amount, status) 
                     VALUES (?, ?, ?, ?, ?, ?, 'pending')`;
                     
        const [result] = await conn.execute(sql, [
            customer_name ?? 'Khách hàng ẩn danh', 
            phone ?? '0000000000',                
            email ?? null, 
            address ?? null, 
            note ?? null, 
            total_amount ?? 0
        ]);
        return result.insertId;
    }

    // B. Đảm bảo không có bất kỳ biến số nào bị undefined khi lưu item
    static async insertOrderItem(conn, itemData) {
        const { order_id, product_id, quantity, width, height, price } = itemData;
        const sql = `INSERT INTO order_items (order_id, product_id, quantity, width, height, price) 
                     VALUES (?, ?, ?, ?, ?, ?)`;
                     
        const [result] = await conn.execute(sql, [
            order_id ?? null, 
            product_id ?? null, 
            quantity ?? 1, 
            width ?? 0, 
            height ?? 0, 
            price ?? 0
        ]);
        return result.affectedRows > 0;
    }

    // C. Admin lấy toàn bộ danh sách lịch hẹn khảo sát thi công
    static async findAllAdmin() {
        const [rows] = await db.execute(`
            SELECT o.*, oi.width, oi.height, oi.price as product_price, p.name as product_name, p.thumbnail as product_thumb
            FROM orders o
            LEFT JOIN order_items oi ON o.id = oi.order_id
            LEFT JOIN products p ON oi.product_id = p.id
            ORDER BY o.created_at DESC
        `);
        return rows;
    }

    // D. Cập nhật trạng thái tiến độ cuộc hẹn
    static async updateStatus(id, status) {
        const [result] = await db.execute(
            `UPDATE orders SET status = ? WHERE id = ?`,
            [status, id]
        );
        return result.affectedRows > 0;
    }

    // E. Khách hàng tra cứu danh sách lịch hẹn dựa theo số điện thoại
    static async findByCustomerPhone(phone) {
        const [rows] = await db.execute(`
            SELECT o.*, oi.width, oi.height, oi.price as product_price, p.name as product_name, p.thumbnail as product_thumb
            FROM orders o
            LEFT JOIN order_items oi ON o.id = oi.order_id
            LEFT JOIN products p ON oi.product_id = p.id
            WHERE o.phone = ?
            ORDER BY o.created_at DESC
        `, [phone]);
        return rows;
    }
}

module.exports = Order;