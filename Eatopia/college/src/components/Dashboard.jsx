import React, { useEffect, useState } from 'react';
import { DollarSign, CheckCircle, ShoppingCart, Star } from 'lucide-react';
import AmountTally from '../components/Tally';
import SalesGraph from '../components/Salesgraph';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [data, setData] = useState({ orders: [], dishes: [] });

  useEffect(() => {
    Promise.all([
      fetch('http://localhost:5000/api/orders').then((res) => res.json()),
      fetch('http://localhost:5000/api/dishes').then((res) => res.json()),
    ])
      .then(([orders, dishes]) => setData({ orders, dishes }))
      .catch((error) => console.error('Failed to load dashboard data', error));
  }, []);

  const completed = data.orders.filter((order) => order.status === 'Completed');
  const earnings = completed.reduce((sum, order) => sum + (order.totalAmount || 0), 0);

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Welcome back, Admin! 👋</h1>
        <p className="dashboard-subtitle">Here's what's happening with your store today</p>
      </header>

      <div className="metrics-grid">
        <div className="card metric-card">
          <div className="metric-icon">
            <DollarSign size={24} />
          </div>
          <div className="metric-content">
            <h3>₹{earnings.toLocaleString()}</h3>
            <p>Total Earnings</p>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-icon">
            <CheckCircle size={24} />
          </div>
          <div className="metric-content">
            <h3>{completed.length}</h3>
            <p>Orders Completed</p>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-icon">
            <ShoppingCart size={24} />
          </div>
          <div className="metric-content">
            <h3>{data.dishes.length}</h3>
            <p>Available Items</p>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-icon">
            <Star size={24} />
          </div>
          <div className="metric-content">
            <h3>{data.orders.length}</h3>
            <p>Total Orders</p>
          </div>
        </div>

        <div className="card chart-card">
          <SalesGraph />
        </div>

        <div className="card tally-card">
          <AmountTally />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

