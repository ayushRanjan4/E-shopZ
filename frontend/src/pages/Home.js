import React from 'react';

const heroBg = {
  background: 'linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.7)), url(https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=1200&q=80) center/cover no-repeat',
  color: '#fff',
  minHeight: '60vh',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '1rem',
  marginTop: '2rem',
  boxShadow: '0 4px 24px rgba(0,0,0,0.2)'
};

function Home() {
  return (
    <div className="container">
      <div style={heroBg}>
        <img src="/logo192.png" alt="ShopEZ Logo" style={{width: 80, marginBottom: 24, filter: 'drop-shadow(0 2px 8px #000)'}} />
        <h1 style={{fontWeight: 700, fontSize: '2.8rem'}}>Welcome to ShopEZ</h1>
        <p style={{fontSize: '1.3rem', maxWidth: 600, margin: '1rem auto'}}>
          Simulate stock trading, manage your portfolio, and learn investing risk-free!<br/>
          <span style={{fontSize: '1rem', color: '#ffd700'}}>Your journey to smart investing starts here.</span>
        </p>
        <a href="/register" className="btn btn-warning btn-lg mt-3 shadow">Get Started</a>
      </div>
    </div>
  );
}

export default Home;
