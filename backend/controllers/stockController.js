const Stock = require('../models/Stock');

exports.getAllStocks = async (req, res, next) => {
  try {
    const { search } = req.query;
    let query = {};
    if (search) {
      query = { $or: [
        { symbol: { $regex: search, $options: 'i' } },
        { companyName: { $regex: search, $options: 'i' } }
      ]};
    }
    const stocks = await Stock.find(query);
    res.json(stocks);
  } catch (err) { next(err); }
};

exports.getStock = async (req, res, next) => {
  try {
    const stock = await Stock.findById(req.params.id);
    if (!stock) return res.status(404).json({ message: 'Stock not found' });
    res.json(stock);
  } catch (err) { next(err); }
};

exports.createStock = async (req, res, next) => {
  try {
    const stock = await Stock.create(req.body);
    res.status(201).json(stock);
  } catch (err) { next(err); }
};

exports.updateStock = async (req, res, next) => {
  try {
    const stock = await Stock.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!stock) return res.status(404).json({ message: 'Stock not found' });
    res.json(stock);
  } catch (err) { next(err); }
};

exports.deleteStock = async (req, res, next) => {
  try {
    const stock = await Stock.findByIdAndDelete(req.params.id);
    if (!stock) return res.status(404).json({ message: 'Stock not found' });
    res.json({ message: 'Stock deleted' });
  } catch (err) { next(err); }
};
