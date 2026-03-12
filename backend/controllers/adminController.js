const User = require('../models/User');
const Stock = require('../models/Stock');
const Transaction = require('../models/Transaction');

exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) { next(err); }
};

exports.deleteUser = async (req, res, next) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (err) { next(err); }
};

exports.getAllTransactions = async (req, res, next) => {
  try {
    const txs = await Transaction.find().populate('userId stockId').sort({ timestamp: -1 });
    res.json(txs);
  } catch (err) { next(err); }
};
