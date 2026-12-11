import React, { useState } from 'react';
import { 
  FaHome, 
  FaBox, 
  FaUsers, 
  FaShoppingBag, 
  FaUserCircle, 
  FaCog,
  FaSignOutAlt,
  FaChevronLeft,
  FaChevronRight
} from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';
import '../style/Sidebar.css';
import assets from '../assets/assets';

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  const navItems = [
    { path: "/", icon: <FaHome />, label: "Home" },
    { path: "/products", icon: <FaBox />, label: "Products" },
    { path: "/users", icon: <FaUsers />, label: "Users" },
    { path: "/orders", icon: <FaShoppingBag />, label: "Orders" },
    { path: "/account", icon: <FaUserCircle />, label: "Account" },
    { path: "/settings", icon: <FaCog />, label: "Settings" }
  ];

  return (
    <div className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        <h2>{collapsed ? "ΣΛ" : "ΣΛƬӨPΉIΛ"}</h2>
        <button onClick={toggleSidebar} className="collapse-btn">
          
        </button>
      </div>
      
      <div className="profile">
        <img src={assets.admin} alt="admin" />
        {!collapsed && (
          <>
            <p>Mr. Chef</p>
            <span>Admin</span>
          </>
        )}
      </div>
      
      <nav>
        {navItems.map((item) => (
          <Link 
            to={item.path} 
            key={item.path}
            className={location.pathname === item.path ? "active" : ""}
            title={collapsed ? item.label : ""}
          >
            {item.icon}
            {!collapsed && <span>{item.label}</span>}
          </Link>
        ))}
      </nav>
      <div className="sidebar-footer">
        {!collapsed && <p>its club</p>}
        <Link to="/logout" className="logout-btn">
          <FaSignOutAlt />
          {!collapsed && <span>Logout</span>}
        </Link>
      </div>
    </div>
  );
}