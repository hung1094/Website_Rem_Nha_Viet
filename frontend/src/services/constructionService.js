import axiosClient from '../api/axiosClient';

const constructionService = {
  getAll: () => axiosClient.get('/constructions'),
  getById: (id) => axiosClient.get(`/constructions/${id}`),
  create: (data) => axiosClient.post('/constructions', data),
  update: (id, data) => axiosClient.put(`/constructions/${id}`, data),
  delete: (id) => axiosClient.delete(`/constructions/${id}`)
};

export default constructionService;