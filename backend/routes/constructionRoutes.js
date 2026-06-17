const express = require('express');
const router = express.Router();
const constructionController = require('../controllers/constructionController');
const authMiddleware = require('../middlewares/authMiddleware');

router.get('/', constructionController.getAll);
router.get('/:id', constructionController.getById);

router.post('/', authMiddleware.verifyToken, authMiddleware.isAdmin, constructionController.create);
router.put('/:id', authMiddleware.verifyToken, authMiddleware.isAdmin, constructionController.update);
router.delete('/:id', authMiddleware.verifyToken, authMiddleware.isAdmin, constructionController.delete);

module.exports = router;