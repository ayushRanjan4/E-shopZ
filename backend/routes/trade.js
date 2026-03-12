const express = require('express');
const router = express.Router();
const { trade } = require('../controllers/tradeController');
const { auth } = require('../middleware/auth');

router.post('/', auth, trade);

module.exports = router;
