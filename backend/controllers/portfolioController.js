const Portfolio = require('../models/Portfolio');
const Stock = require('../models/Stock');

exports.getPortfolio = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const holdings = await Portfolio.find({ userId }).populate('stockId');
    // Calculate profit/loss for each holding
    const result = holdings.map(h => {
      const currentPrice = h.stockId.price;
      const profitLoss = (currentPrice - h.averagePrice) * h.quantity;
      return {
        symbol: h.stockId.symbol,
        companyName: h.stockId.companyName,
        quantity: h.quantity,
        averagePrice: h.averagePrice,
        currentPrice,
        profitLoss
      };
    });
    res.json(result);
  } catch (err) { next(err); }
};
