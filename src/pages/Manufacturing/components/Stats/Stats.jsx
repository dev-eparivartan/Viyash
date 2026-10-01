import React from 'react';
import './Stats.css';

const Stats = () => {
  const statsData = [
    { value: '16', label: 'Manufacturing Sites' },
    { value: '10', label: 'API Facilities' },
    { value: '6', label: 'FDF Facilities' },
    { value: '85%+', label: 'Backward Integrated' },
    { value: '3000+', label: 'Skilled Employees' },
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

        {/* Explore Our Facilities CTA Button */}
        <div className="stats-cta-wrapper">
          <button
            type="button"
            className="btn-explore-facilities"
            onClick={() => {
              const facilitiesEl = document.getElementById('facilities-section');
              if (facilitiesEl) {
                facilitiesEl.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            <span>Explore Our Facilities</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="cta-arrow"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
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
