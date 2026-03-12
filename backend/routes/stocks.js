const express = require('express');
const router = express.Router();
const stockController = require('../controllers/stockController');
const { auth, admin } = require('../middleware/auth');

router.get('/', stockController.getAllStocks);
router.get('/:id', stockController.getStock);
router.post('/', auth, admin, stockController.createStock);
router.put('/:id', auth, admin, stockController.updateStock);
router.delete('/:id', auth, admin, stockController.deleteStock);

module.exports = router;
