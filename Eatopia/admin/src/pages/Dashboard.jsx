import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  FaBox, FaUsers, FaShoppingBag, 
  FaSun, FaMoon, FaChartLine,
  FaBell, FaSearch
} from "react-icons/fa";
import { motion } from "framer-motion";
import "../style/Dashboard.css";

export default function Dashboard({ products = [], users = [], orders = [] }) {
  const [darkMode, setDarkMode] = useState(false);
  const [time, setTime] = useState(new Date());
  const [notifications, setNotifications] = useState(3);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark", !darkMode);
  };

  return (
    <div className={`dashboard ${darkMode ? "dark" : "light"}`}>
      <main className="main-content">
        <div className="top-bar">
          <div className="welcome-section">
            <h2>Welcome back, Admin <span className="emoji">🧙‍♂️</span></h2>
            <p className="greeting">Here's your daily overview</p>
          </div>
          
          <div className="controls">
            <div className="time-display">
              {time.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
            </div>
            <button className="notification-btn">
              <FaBell />
              {notifications > 0 && (
                <span className="notification-badge">{notifications}</span>
              )}
            </button>
            <button 
              onClick={toggleDarkMode} 
              className="mode-toggle"
              aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
            >
              {darkMode ? <FaSun /> : <FaMoon />}
            </button>
          </div>
        </div>

        {/* Card Container with Motion Animations */}
        <motion.div 
          className="card-container"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div 
            className="card" 
            onClick={() => navigate("/products")}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="card-icon">
              <FaBox />
            </div>
            <p>Products</p>
            <h3>{products.length}</h3>
            <span className="trend">
              <FaChartLine /> +12%
            </span>
          </motion.div>
          
          <motion.div 
            className="card" 
            onClick={() => navigate("/users")}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.98 }}
            transition={{ delay: 0.1 }}
          >
            <div className="card-icon">
              <FaUsers />
            </div>
            <p>Users</p>
            <h3>{users.length}</h3>
            <span className="trend">
              <FaChartLine /> +8%
            </span>
          </motion.div>
          
          <motion.div 
            className="card" 
            onClick={() => navigate("/orders")}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.98 }}
            transition={{ delay: 0.2 }}
          >
            <div className="card-icon">
              <FaShoppingBag />
            </div>
            <p>Orders</p>
            <h3>{orders.length}</h3>
            <span className="trend">
              <FaChartLine /> +15%
            </span>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}