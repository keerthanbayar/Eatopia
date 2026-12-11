import React, { useState, useEffect } from 'react';
import assets from '../assets/assets';
import '../styles/Topbar.css';

const Topbar = () => {
  const [currentTime, setCurrentTime] = useState('');
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="topbar">
      <div className="welcome-container">
        <span className="welcome-message">Welcome back, Admin! 👋</span>
        <span className="current-time">{currentTime}</span>
      </div>
      
      <div 
        className="profile"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <img 
          src={assets.admin} 
          alt="admin" 
          className="profile-pic" 
        />
        {isHovered && <span className="profile-tooltip">View Profile</span>}
      </div>
    </div>
  );
};

export default Topbar;