import React, { useEffect, useState } from 'react';
import axios from 'axios';
import TransactionTable from '../components/TransactionTable';

function Transactions() {
  const [txs, setTxs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTxs();
  }, []);

  const fetchTxs = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/transactions`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setTxs(res.data);
    } catch (err) {
      setTxs([]);
    }
    setLoading(false);
  };

  return (
    <div className="container mt-4">
      <h2>Transaction History</h2>
      {loading ? <div>Loading...</div> : <TransactionTable txs={txs} />}
    </div>
  );
}

export default Transactions;
