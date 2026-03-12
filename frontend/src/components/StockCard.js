import React from 'react';
import { Link } from 'react-router-dom';

function StockCard({ stock }) {
  return (
    <div className="card">
      <div className="card-body">
        <h5 className="card-title">{stock.symbol} - {stock.companyName}</h5>
        <p>Price: ${stock.price}</p>
        <Link to={`/stocks/${stock._id}`} className="btn btn-primary btn-sm">View Details</Link>
      </div>
    </div>
  );
}

export default StockCard;
