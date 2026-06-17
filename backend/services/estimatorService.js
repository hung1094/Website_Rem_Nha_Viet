const db = require('../config/db');
const ApiError = require('../utils/ApiError');

class EstimatorService {
    // 🚀 ĐỒNG BỘ: Định nghĩa chính xác hàm calculateEstimation nhận vào req.body
    static async calculateEstimation(bodyData) {
        const productId = bodyData.productId || bodyData.product_id;
        const width = Number(bodyData.width || 0);
        const height = Number(bodyData.height || 0);

        if (!productId) {
            throw new ApiError(400, "Hệ thống không nhận diện được mã sản phẩm để tính toán dự toán!");
        }

        // 1. Lấy đơn giá và đơn vị tính của mẫu rèm từ Database hạt giống
        const [products] = await db.execute(
            'SELECT name, price, unit FROM products WHERE id = ?', 
            [productId]
        );
        
        if (products.length === 0) {
            throw new ApiError(404, "Mẫu rèm cửa yêu cầu không tồn tại trên hệ thống!");
        }
        
        const product = products[0];
        const price = Number(product.price || 0);
        
        let total_amount = 0;
        let note = '';

        // 2. Thuật toán nhân chuỗi bám sát đơn vị đo đạc của đại vương
        if (product.unit === 'm') {
            // Hệ rèm vải dệt dập sóng: Tính tiền theo m ngang cửa, chiều cao vải cố định (3.2m)
            total_amount = Math.round(width * price);
            note = `Đã tính toán dựa trên ${width}m ngang cửa (Giá trọn gói bao gồm thanh treo & phụ kiện).`;
        } else if (product.unit === 'm2') {
            // Hệ rèm cầu vồng, rèm cuốn: Tính theo diện tích m² thực tế (Rộng x Cao)
            total_amount = Math.round(width * height * price);
            note = `Đã tính toán theo diện tích ô cửa: ${width}m x ${height}m = ${(width * height).toFixed(2)}m² thực tế.`;
        } else {
            // Tính trọn gói cố định theo bộ
            total_amount = price;
            note = `Đơn giá áp dụng cố định trọn gói theo bộ sản phẩm.`;
        }

        return {
            total_amount,
            unit: product.unit,
            product_name: product.name,
            note
        };
    }
}

module.exports = EstimatorService;