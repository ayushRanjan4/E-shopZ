import React, { useState } from 'react';
import axios from 'axios';

function BuySellModal({ show, onClose, stock, onTrade }) {
  const [type, setType] = useState('BUY');
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  if (!show || !stock) return null;

  const handleTrade = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await axios.post(`${process.env.REACT_APP_API_URL}/api/trade`, {
        stockId: stock._id,
        type,
        quantity: Number(quantity)
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setSuccess(`${type} successful!`);
      setQuantity(1);
      if (onTrade) onTrade();
    } catch (err) {
      setError(err.response?.data?.message || 'Trade failed');
    }
    setLoading(false);
  };

  return (
    <div className="modal show d-block" tabIndex="-1" style={{background: 'rgba(0,0,0,0.5)'}}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{type} {stock.symbol}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleTrade}>
            <div className="modal-body">
              {error && <div className="alert alert-danger">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}
              <div className="mb-3">
                <label>Type</label>
                <select className="form-select" value={type} onChange={e => setType(e.target.value)}>
                  <option value="BUY">Buy</option>
                  <option value="SELL">Sell</option>
                </select>
              </div>
              <div className="mb-3">
                <label>Quantity</label>
                <input type="number" className="form-control" min="1" value={quantity} onChange={e => setQuantity(e.target.value)} required />
              </div>
              <div>Price per share: <b>${stock.price}</b></div>
              <div>Total: <b>${(stock.price * quantity).toFixed(2)}</b></div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
              <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Processing...' : type}</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default BuySellModal;
