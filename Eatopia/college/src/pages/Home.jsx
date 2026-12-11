import React from 'react';
import Dashboard from '../components/Dashboard';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home-page-wrapper"> {/* Renamed to avoid conflicts */}
      <Dashboard />
    </div>
  );
};

export default Home;