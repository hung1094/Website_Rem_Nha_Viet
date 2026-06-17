const express = require('express');
const router = express.Router();
const estimatorController = require('../controllers/estimatorController');

// Endpoint: POST /api/v1/estimator/calculate
router.post('/calculate', estimatorController.getPriceEstimation);

module.exports = router;