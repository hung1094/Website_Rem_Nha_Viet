const db = require('../config/db');

class Estimator {
    // Lấy thông tin tài chính và đơn vị tính toán của mẫu rèm
    static async getProductPricingInfo(productId) {
        const [rows] = await db.execute(
            `SELECT id, name, price, sale_price, unit, thumbnail 
             FROM products 
             WHERE id = ? AND status = 1`, 
            [productId]
        );
        return rows[0];
    }
}

module.exports = Estimator;