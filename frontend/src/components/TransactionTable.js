import React from 'react';

function TransactionTable({ txs }) {
  return (
    <table className="table table-bordered">
      <thead>
        <tr>
          <th>Type</th>
          <th>Symbol</th>
          <th>Quantity</th>
          <th>Price</th>
          <th>Total</th>
          <th>Date</th>
        </tr>
      </thead>
      <tbody>
        {txs.map(tx => (
          <tr key={tx._id}>
            <td>{tx.type}</td>
            <td>{tx.stockId?.symbol}</td>
            <td>{tx.quantity}</td>
            <td>${tx.price.toFixed(2)}</td>
            <td>${tx.totalAmount.toFixed(2)}</td>
            <td>{new Date(tx.timestamp).toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TransactionTable;
