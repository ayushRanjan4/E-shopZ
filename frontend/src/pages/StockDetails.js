import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import BuySellModal from '../components/BuySellModal';
import StockChart from '../components/StockChart';


function StockDetails() {
  const { id } = useParams();
  const [stock, setStock] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchStock();
    // eslint-disable-next-line
  }, [id]);

  const fetchStock = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/stocks/${id}`);
      setStock(res.data);
    } catch (err) {
      setStock(null);
    }
    setLoading(false);
  };

  if (loading) return <div className="container mt-4">Loading...</div>;
  if (!stock) return <div className="container mt-4">Stock not found.</div>;


  return (
    <div className="container mt-4">
      <h2>{stock.symbol} - {stock.companyName}</h2>
      <p>Current Price: ${stock.price}</p>
      <p>Daily High: ${stock.dailyHigh}</p>
      <p>Daily Low: ${stock.dailyLow}</p>
      <p>Market Cap: ${stock.marketCap}</p>
      <div style={{maxWidth: 600}}>
        <StockChart historicalPrices={stock.historicalPrices} />
      </div>
      <button className="btn btn-success mt-3" onClick={() => setShowModal(true)}>Buy / Sell</button>
      <BuySellModal show={showModal} onClose={() => setShowModal(false)} stock={stock} onTrade={fetchStock} />
    </div>
  );
}

export default StockDetails;
