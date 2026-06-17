import axiosClient from '../api/axiosClient';

const estimatorService = {
  /**
   * Gọi API tính toán dự toán chi phí rèm thời gian thực
   * @param {number} productId - ID của sản phẩm rèm
   * @param {number} width - Chiều rộng ô cửa (m)
   * @param {number} height - Chiều cao ô cửa (m)
   */
  calculatePrice: (productId, width, height) => {
    return axiosClient.post('/estimator/calculate', {
      product_id: productId,
      width,
      height
    });
  }
};

export default estimatorService;