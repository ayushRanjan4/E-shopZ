import React, { useEffect, useState } from 'react';
import axios from 'axios';
import StockCard from '../components/StockCard';

function Dashboard() {
  const [stocks, setStocks] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStocks();
  }, []);

  const fetchStocks = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/stocks`);
      setStocks(res.data);
    } catch (err) {
      setStocks([]);
    }
    setLoading(false);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/stocks?search=${search}`);
      setStocks(res.data);
    } catch (err) {
      setStocks([]);
    }
    setLoading(false);
  };

  return (
    <div className="container mt-4">
      <h2>Market Overview</h2>
      <form className="mb-3" onSubmit={handleSearch} style={{maxWidth: 400}}>
        <input className="form-control" placeholder="Search stocks..." value={search} onChange={e => setSearch(e.target.value)} />
      </form>
      {loading ? <div>Loading...</div> : (
        <div className="row">
          {stocks.map(stock => (
            <div className="col-md-4 mb-3" key={stock._id}>
              <StockCard stock={stock} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
