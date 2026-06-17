import axiosClient from '../api/axiosClient';

const contactService = {
  // Khách gửi lời nhắn tư vấn lên hệ thống công khai
  submitContact: (data) => axiosClient.post('/contacts/submit', data),

  // Hệ quản trị Admin điều hành
  adminGetAll: () => axiosClient.get('/contacts/admin'),
  adminUpdateStatus: (id, status) => axiosClient.put(`/contacts/${id}/status`, { status }),
  adminDelete: (id) => axiosClient.delete(`/contacts/${id}`)
};

export default contactService;