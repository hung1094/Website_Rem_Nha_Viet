import axios from 'axios';

const API_URL = 'http://localhost:5000/api/v1/auth';

const authService = {
  // Gửi yêu cầu đăng nhập
  login: async (username, password) => {
    const response = await axios.post(`${API_URL}/login`, { username, password });
    if (response.data.token) {
      // Lưu token và thông tin user vào localStorage để duy trì phiên làm việc
      localStorage.setItem('user', JSON.stringify(response.data.user));
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  },

  // Gửi yêu cầu đăng ký
  register: async (userData) => {
    const response = await axios.post(`${API_URL}/register`, userData);
    return response.data;
  },

  // Đăng xuất
  logout: () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  },

  // Lấy thông tin user hiện tại
  getCurrentUser: () => {
    return JSON.parse(localStorage.getItem('user'));
  }
};

export default authService;