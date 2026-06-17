/**
 * Định dạng số thành tiền tệ VND
 */
export const formatCurrency = (amount) => {
  if (!amount) return '0đ';
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(amount);
};

/**
 * Rút gọn văn bản (dùng cho mô tả ngắn)
 */
export const truncateText = (text, limit = 100) => {
  if (!text) return '';
  return text.length > limit ? text.substring(0, limit) + '...' : text;
};