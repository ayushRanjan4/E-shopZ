// Sample stock seeder
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Stock = require('../models/Stock');
dotenv.config();

const sampleStocks = [
  { symbol: 'AAPL', companyName: 'Apple Inc.', price: 180, dailyHigh: 182, dailyLow: 178, marketCap: 2800000000000, historicalPrices: [] },
  { symbol: 'GOOGL', companyName: 'Alphabet Inc.', price: 2700, dailyHigh: 2720, dailyLow: 2680, marketCap: 1800000000000, historicalPrices: [] },
  { symbol: 'AMZN', companyName: 'Amazon.com Inc.', price: 3400, dailyHigh: 3420, dailyLow: 3380, marketCap: 1700000000000, historicalPrices: [] }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    await Stock.deleteMany();
    await Stock.insertMany(sampleStocks);
    console.log('Sample stocks seeded');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
