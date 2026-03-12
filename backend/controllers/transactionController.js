const Transaction = require('../models/Transaction');

exports.getTransactions = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const filter = req.user.role === 'ADMIN' ? {} : { userId };
    const txs = await Transaction.find(filter).populate('stockId').sort({ timestamp: -1 });
    res.json(txs);
  } catch (err) { next(err); }
};
