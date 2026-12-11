// Tally.jsx
import React from 'react';
import { TrendingUp, Calendar, Award } from 'lucide-react';

const AmountTally = () => {
  return (
    <div className="tally-container">
      <h3 className="tally-title">Amount Tally</h3>
      <div className="tally-item">
        <div className="tally-icon">
          <Calendar size={18} />
        </div>
        <div className="tally-content">
          <span>Week</span>
          <span>₹30,000</span>
        </div>
      </div>
      <div className="tally-item">
        <div className="tally-icon">
          <TrendingUp size={18} />
        </div>
        <div className="tally-content">
          <span>Month</span>
          <span>₹1,00,000</span>
        </div>
      </div>
      <div className="tally-item">
        <div className="tally-icon">
          <Award size={18} />
        </div>
        <div className="tally-content">
          <span>Year</span>
          <span>₹12,00,000</span>
        </div>
      </div>
    </div>
  );
};

export default AmountTally;