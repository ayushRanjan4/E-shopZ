const express = require('express');
const router = express.Router();
const { getUsers, deleteUser, getAllTransactions } = require('../controllers/adminController');
const { auth, admin } = require('../middleware/auth');

router.get('/users', auth, admin, getUsers);
router.delete('/users/:id', auth, admin, deleteUser);
router.get('/transactions', auth, admin, getAllTransactions);

module.exports = router;
