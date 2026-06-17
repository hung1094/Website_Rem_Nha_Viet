const express = require('express');
const router = express.Router();
const upload = require('../middlewares/upload');
const authMiddleware = require('../middlewares/authMiddleware');

router.post('/image', authMiddleware.verifyToken, upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'Không có file tư liệu nào được lựa chọn!' });
  }
  res.json({ 
    success: true, 
    filename: req.file.filename,
    url: `/uploads/${req.file.filename}` 
  });
});

module.exports = router;