const OrderModel = require('../models/Order');
const db = require('../config/db');
const ApiError = require('../utils/ApiError');

class OrderService {
    // 1. Logic xử lý nghiệp vụ đặt lịch hẹn đo đạc rèm bọc Transaction
    static async bookSurvey(surveyData) {
        const conn = await db.getConnection();
        try {
            await conn.beginTransaction(); 

            // Bước A: Tạo đơn ở bảng orders chính
            const orderId = await OrderModel.insertOrder(conn, {
                customer_name: surveyData.customer_name,
                phone: surveyData.phone,
                email: surveyData.email,
                address: surveyData.address,
                note: surveyData.note,
                total_amount: surveyData.total_amount
            });

            // Bước B: Lưu chi tiết thông số kích thước vào bảng order_items
            await OrderModel.insertOrderItem(conn, {
                order_id: orderId,
                product_id: surveyData.product_id,
                quantity: 1,
                width: surveyData.width,
                height: surveyData.height,
                price: surveyData.price
            });

            await conn.commit(); 
            return orderId;
        } catch (error) {
            await conn.rollback(); 
            throw error;
        } finally {
            conn.release(); 
        }
    }

    // 2. Logic lấy toàn bộ lịch hẹn cho Admin
    static async getAllOrdersForAdmin() {
        return await OrderModel.findAllAdmin();
    }

    // 3. Logic xử lý cập nhật trạng thái tiến độ cuộc hẹn
    static async updateStatus(id, status) {
        const updated = await OrderModel.updateStatus(id, status);
        if (!updated) {
            throw new ApiError(404, "Không tìm thấy thông tin cuộc hẹn yêu cầu để cập nhật!");
        }
        return true;
    }

    // 4. Logic tìm kiếm lịch sử hẹn rèm của riêng khách hàng công khai
    static async getOrdersByCustomerPhone(phone) {
        return await OrderModel.findByCustomerPhone(phone);
    }
}

module.exports = OrderService;