import axiosClient from '../api/axiosClient';

const orderService = {
  // 1. Khách hàng gửi yêu cầu đặt lịch hẹn đo đạc
  bookSurvey: (data) => axiosClient.post('/orders/book-survey', data),
  
  // Kết nối cổng lấy lịch sử rèm của riêng khách
  getMyOrders: () => axiosClient.get('/orders/my-orders'),
  
  // 2. Admin lấy danh sách các yêu cầu khảo sát thực tế
  getAdminOrders: () => axiosClient.get('/orders/admin'),
  
  // 3. Admin chuyển trạng thái tiến độ (Chờ đo -> Đang thi công -> Hoàn thành)
  updateStatus: (id, status) => axiosClient.put(`/orders/${id}/status`, { status })
};

export default orderService;