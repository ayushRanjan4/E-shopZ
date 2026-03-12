import React from 'react';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';

function StockChart({ historicalPrices }) {
  const chartData = {
    labels: historicalPrices?.map(h => new Date(h.date).toLocaleDateString()) || [],
    datasets: [
      {
        label: 'Price',
        data: historicalPrices?.map(h => h.price) || [],
        fill: false,
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.1
      }
    ]
  };
  return <Line data={chartData} />;
}

export default StockChart;
