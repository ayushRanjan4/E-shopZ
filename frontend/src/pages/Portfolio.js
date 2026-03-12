import React, { useEffect, useState } from 'react';
import axios from 'axios';
import PortfolioTable from '../components/PortfolioTable';

function Portfolio() {
  const [holdings, setHoldings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPortfolio();
  }, []);

  const fetchPortfolio = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/portfolio`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setHoldings(res.data);
    } catch (err) {
      setHoldings([]);
    }
    setLoading(false);
  };

  return (
    <div className="container mt-4">
      <h2>My Portfolio</h2>
      {loading ? <div>Loading...</div> : <PortfolioTable holdings={holdings} />}
    </div>
  );
}

export default Portfolio;
