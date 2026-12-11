import React from "react";
import { Home, ShoppingCart, Users, Settings } from "lucide-react"; // Keep these if you still want Lucide for nav
import { FaUserCircle, FaSignOutAlt, FaBox } from 'react-icons/fa'; // Import specific Font Awesome icons
import '../styles/Sidebar.css';
import assets from '../assets/assets'; // Assuming you have an assets file with an admin image

function Sidebar({ activePage, setActivePage }) {
  // Function to handle logout, you can replace with actual logout logic
  const handleLogout = () => {
    console.log("User logging out...");
    // Implement your logout logic here, e.g., redirect to login page, clear tokens
  };

  return (
    <div className="sidebar">
      <h2>Eatophia</h2>

      {/* Profile Section */}
      <div className="sidebar-profile">
        <img src={assets.admin || "https://via.placeholder.com/80"} alt="Admin" className="profile-pic" />
        <p className="profile-name">Mr. Chef</p>
        <span className="profile-role">Admin</span>
      </div>

      <div className="sidebar-links">
        <div
          onClick={() => setActivePage("Home")}
          className={activePage === "Home" ? "active" : ""}
        >
          <Home /> Home {/* Using Lucide icon for consistency with your provided code */}
        </div>
        <div
          onClick={() => setActivePage("Products")}
          className={activePage === "Products" ? "active" : ""}
        >
          <ShoppingCart /> Products {/* Using Lucide icon */}
        </div>
        <div
          onClick={() => setActivePage("Users")}
          className={activePage === "Users" ? "active" : ""}
        >
          <Users /> Users {/* Using Lucide icon */}
        </div>
        <div
          onClick={() => setActivePage("Settings")}
          className={activePage === "Settings" ? "active" : ""}
        >
          <Settings /> Settings {/* Using Lucide icon */}
        </div>
      </div>

      {/* Logout Section */}
      <div className="sidebar-footer">
        <div className="logout-btn" onClick={handleLogout}>
          <FaSignOutAlt /> <span>Logout</span>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;