import React from 'react';

function PortfolioTable({ holdings }) {
  return (
    <table className="table table-bordered">
      <thead>
        <tr>
          <th>Symbol</th>
          <th>Company</th>
          <th>Quantity</th>
          <th>Avg. Price</th>
          <th>Current Price</th>
          <th>Profit/Loss</th>
        </tr>
      </thead>
      <tbody>
        {holdings.map(h => (
          <tr key={h.symbol}>
            <td>{h.symbol}</td>
            <td>{h.companyName}</td>
            <td>{h.quantity}</td>
            <td>${h.averagePrice.toFixed(2)}</td>
            <td>${h.currentPrice.toFixed(2)}</td>
            <td className={h.profitLoss >= 0 ? 'text-success' : 'text-danger'}>
              ${h.profitLoss.toFixed(2)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default PortfolioTable;
