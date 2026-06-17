import axios from 'axios';

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// 🚀 BỔ SUNG: Request Interceptor tự động rút Token từ localStorage đính vào Header
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      // Đính kèm Token theo cấu trúc Bearer chuẩn Restful API
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor xử lý dữ liệu trả về để bỏ qua lớp .data lặp lại của axios
axiosClient.interceptors.response.use(
  (response) => {
    if (response && response.data) {
      return response.data;
    }
    return response;
  },
  (error) => {
    // Xử lý lỗi toàn cục (ví dụ: Token hết hạn, Server sập)
    console.error("API Error: ", error.response?.data?.message || error.message);
    return Promise.reject(error);
  }
);

export default axiosClient;