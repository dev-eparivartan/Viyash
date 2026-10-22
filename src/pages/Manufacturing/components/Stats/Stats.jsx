import React from 'react';
import './Stats.css';

const Stats = () => {
  const statsData = [
    { value: '16', label: 'Manufacturing Sites' },
    { value: '10', label: 'API Facilities' },
    { value: '6', label: 'FDF Facilities' },
    { value: '3300+', label: 'Skilled Employees' },
  ];

  return (
    <section className="manufacturing-stats-section">
      <div className="manufacturing-stats-container">
        {/* 5 Stats Cards Grid */}
        <div className="stats-grid">
          {statsData.map((stat, idx) => (
            <div key={idx} className="stat-card">
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label manufacturing-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Description Paragraph */}
        <p className="stats-description">
          Viyash has an integrated, globally accredited, backward-integrated manufacturing network to execute milligram synthesis to multi-tonne commercial batches. Our facilities span across four continents, each carrying all the accreditations our customers&apos; end markets demand.
        </p>
      </div>
    </section>
  );
};

export default Stats;
