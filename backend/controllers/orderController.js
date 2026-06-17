const asyncHandler = require('../utils/asyncHandler');
const OrderService = require('../services/orderService'); 
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');

// 1. Khách hàng đặt lịch hẹn đo đạc rèm tại nhà
const bookSurvey = asyncHandler(async (req, res) => {
    const { full_name, phone, email, username } = req.user; 
    const { address, note, total_amount, product_id, width, height, price } = req.body;

    if (!address || !address.trim()) {
        throw new ApiError(400, "Vui lòng cung cấp địa chỉ căn hộ rõ ràng để nhân viên tới đo đạc!");
    }

    const orderId = await OrderService.bookSurvey({
        customer_name: full_name || username || 'Khách đặt lịch', 
        phone: phone || 'Chưa để lại SĐT', 
        email: email || null,
        address: address,
        note: note || null,
        total_amount: total_amount ?? 0,
        product_id: product_id ?? null,
        width: width ?? 0,
        height: height ?? 0,
        price: price ?? 0
    });

    res.status(201).json(new ApiResponse(201, { orderId }, "Đặt lịch đo đạc xem mẫu tại nhà thành công!"));
});

// 2. Admin lấy toàn bộ danh sách cuộc hẹn hệ thống
const getAdminOrders = asyncHandler(async (req, res) => {
    const data = await OrderService.getAllOrdersForAdmin();
    res.status(200).json(new ApiResponse(200, data));
});

// 3. Admin xử lý chuyển trạng thái tiến độ cuộc hẹn
const updateOrderStatus = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { status } = req.body; 

    await OrderService.updateStatus(id, status);
    res.status(200).json(new ApiResponse(200, null, "Cập nhật tiến độ xử lý thành công!"));
});

// 4. Khách hàng tự tra cứu lịch sử đo đạc & thi công rèm của mình
const getMyOrders = asyncHandler(async (req, res) => {
    const { phone } = req.user; 

    const data = await OrderService.getOrdersByCustomerPhone(phone);
    res.status(200).json(new ApiResponse(200, data, "Tải danh sách lịch hẹn của bạn thành công!"));
});

module.exports = {
    bookSurvey,
    getAdminOrders,
    updateOrderStatus,
    getMyOrders
};