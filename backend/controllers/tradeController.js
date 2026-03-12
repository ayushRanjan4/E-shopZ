const User = require('../models/User');
const Stock = require('../models/Stock');
const Portfolio = require('../models/Portfolio');
const Transaction = require('../models/Transaction');

// Buy or sell stock
exports.trade = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { stockId, type, quantity } = req.body;
    if (!stockId || !type || !quantity || quantity <= 0) return res.status(400).json({ message: 'Invalid input' });
    const stock = await Stock.findById(stockId);
    if (!stock) return res.status(404).json({ message: 'Stock not found' });
    const user = await User.findById(userId);
    const price = stock.price;
    const totalAmount = price * quantity;

    if (type === 'BUY') {
      if (user.balance < totalAmount) return res.status(400).json({ message: 'Insufficient balance' });
      user.balance -= totalAmount;
      await user.save();
      let holding = await Portfolio.findOne({ userId, stockId });
      if (holding) {
        // Update average price
        const newQty = holding.quantity + quantity;
        holding.averagePrice = ((holding.averagePrice * holding.quantity) + (price * quantity)) / newQty;
        holding.quantity = newQty;
        await holding.save();
      } else {
        await Portfolio.create({ userId, stockId, quantity, averagePrice: price });
      }
    } else if (type === 'SELL') {
      let holding = await Portfolio.findOne({ userId, stockId });
      if (!holding || holding.quantity < quantity) return res.status(400).json({ message: 'Not enough shares to sell' });
      holding.quantity -= quantity;
      if (holding.quantity === 0) await holding.deleteOne();
      else await holding.save();
      user.balance += totalAmount;
      await user.save();
    } else {
      return res.status(400).json({ message: 'Invalid trade type' });
    }
    await Transaction.create({ userId, stockId, type, quantity, price, totalAmount });
    res.json({ message: 'Trade successful' });
  } catch (err) { next(err); }
};
