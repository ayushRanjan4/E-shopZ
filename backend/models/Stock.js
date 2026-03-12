const mongoose = require('mongoose');

const stockSchema = new mongoose.Schema({
  symbol: { type: String, required: true, unique: true },
  companyName: { type: String, required: true },
  price: { type: Number, required: true },
  dailyHigh: { type: Number },
  dailyLow: { type: Number },
  marketCap: { type: Number },
  historicalPrices: [{ date: Date, price: Number }]
});

module.exports = mongoose.model('Stock', stockSchema);
