import React, { useEffect, useState } from 'react';
import axios from 'axios';

function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const [usersRes, txsRes] = await Promise.all([
        axios.get(`${process.env.REACT_APP_API_URL}/api/admin/users`, { headers: { Authorization: `Bearer ${token}` } }),
        axios.get(`${process.env.REACT_APP_API_URL}/api/admin/transactions`, { headers: { Authorization: `Bearer ${token}` } })
      ]);
      setUsers(usersRes.data);
      setTransactions(txsRes.data);
    } catch (err) {
      setUsers([]);
      setTransactions([]);
    }
    setLoading(false);
  };

  return (
    <div className="container mt-4">
      <h2>Admin Dashboard</h2>
      {loading ? <div>Loading...</div> : (
        <>
          <h4>Users</h4>
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Balance</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td>${u.balance}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <h4>All Transactions</h4>
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>User</th>
                <th>Type</th>
                <th>Symbol</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(tx => (
                <tr key={tx._id}>
                  <td>{tx.userId?.name}</td>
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
        </>
      )}
    </div>
  );
}

export default AdminPanel;
