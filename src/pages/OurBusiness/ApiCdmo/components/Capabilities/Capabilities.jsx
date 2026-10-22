import React from 'react';
import SecHeading from '../../../../../components/SecHeading/SecHeading';
import './Capabilities.css';

// Honeycomb Grid SVG showing 11 filled facilities + 1 dashed upcoming facility
const HoneycombFacilitiesSvg = () => {
  return (
    <svg
      className="capabilities-honeycomb-svg"
      viewBox="16 12 188 109"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Row 1 (Top - 4 Hexagons) */}
      <polygon
        points="26.0,12.7 46.0,12.7 56.0,30.0 46.0,47.3 26.0,47.3 16.0,30.0"
        fill="#FFFFFF"
        opacity="0.95"
      />
      <polygon
        points="68.0,12.7 88.0,12.7 98.0,30.0 88.0,47.3 68.0,47.3 58.0,30.0"
        fill="#EDF2F7"
        opacity="0.95"
      />
      <polygon
        points="110.0,12.7 130.0,12.7 140.0,30.0 130.0,47.3 110.0,47.3 100.0,30.0"
        fill="#DDE5EE"
        opacity="0.92"
      />
      <polygon
        points="152.0,12.7 172.0,12.7 182.0,30.0 172.0,47.3 152.0,47.3 142.0,30.0"
        fill="#CAD6E4"
        opacity="0.88"
      />

      {/* Row 2 (Middle - 4 Hexagons, shifted right) */}
      <polygon
        points="47.0,49.2 67.0,49.2 77.0,66.5 67.0,83.8 47.0,83.8 37.0,66.5"
        fill="#A6BDD7"
        opacity="0.85"
      />
      <polygon
        points="89.0,49.2 109.0,49.2 119.0,66.5 109.0,83.8 89.0,83.8 79.0,66.5"
        fill="#8EA9C7"
        opacity="0.82"
      />
      <polygon
        points="131.0,49.2 151.0,49.2 161.0,66.5 151.0,83.8 131.0,83.8 121.0,66.5"
        fill="#7496B8"
        opacity="0.80"
      />
      <polygon
        points="173.0,49.2 193.0,49.2 203.0,66.5 193.0,83.8 173.0,83.8 163.0,66.5"
        fill="#5E83A9"
        opacity="0.78"
      />

      {/* Row 3 (Bottom - 3 filled Hexagons + 1 dashed outline hexagon) */}
      <polygon
        points="26.0,85.7 46.0,85.7 56.0,103.0 46.0,120.3 26.0,120.3 16.0,103.0"
        fill="#577A9F"
        opacity="0.75"
      />
      <polygon
        points="68.0,85.7 88.0,85.7 98.0,103.0 88.0,120.3 68.0,120.3 58.0,103.0"
        fill="#496D91"
        opacity="0.72"
      />
      <polygon
        points="110.0,85.7 130.0,85.7 140.0,103.0 130.0,120.3 110.0,120.3 100.0,103.0"
        fill="#3D6184"
        opacity="0.70"
      />
      {/* 12th Hexagon: Dashed Outline */}
      <polygon
        points="152.0,85.7 172.0,85.7 182.0,103.0 172.0,120.3 152.0,120.3 142.0,103.0"
        fill="none"
        stroke="#6086AC"
        strokeWidth="1.8"
        strokeDasharray="4, 3"
      />
    </svg>
  );
};

// Hexagonal Icon Badge Component
const HexBadge = ({ children }) => (
  <div className="capabilities-hex-badge">
    <svg
      className="hex-badge-bg"
      viewBox="0 0 54 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <polygon
        points="27,2 51,15 51,45 27,58 3,45 3,15"
        fill="#EBF5FF"
      />
    </svg>
    <div className="hex-badge-icon">{children}</div>
  </div>
);

const Capabilities = () => {
  return (
    <section className="capabilities-section" aria-label="Capabilities That Set Us Apart">
      <div className="capabilities-container">
        {/* Section Heading */}
        <SecHeading
          title="Capabilities That Set Us Apart"
          description="The manufacturing scale, chemistry depth, and technical expertise behind every batch"
          align="center"
          descAlign="center"
          maxWidth={760}
        />

        {/* Main Card (Matching Screenshot) */}
        <div className="capabilities-card">
          {/* Left Dark Navy Card with Honeycomb and 11+ Stat */}
          <div className="capabilities-left-card">
            {/* Top Honeycomb Illustration */}
            <div className="capabilities-honeycomb-wrapper">
              <HoneycombFacilitiesSvg />
            </div>

            {/* Bottom 11+ Stat */}
            <div className="capabilities-stat-block">
              <div className="capabilities-stat-value">
                <span className="stat-number">11</span>
                <span className="stat-plus">+</span>
              </div>
              <p className="capabilities-stat-label">
                Manufacturing facilities at scale
              </p>
            </div>
          </div>

          {/* Right Side Feature Items */}
          <div className="capabilities-right-features">
            {/* Feature 1: Domain expertise */}
            <div className="capabilities-feature-row">
              <HexBadge>
                {/* Chemistry Flask Icon */}
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#003D7A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M10 2v7.31L4.69 18.5A2 2 0 0 0 6.4 21.5h11.2a2 2 0 0 0 1.71-3L14 9.31V2" />
                  <line x1="8.5" y1="2" x2="15.5" y2="2" />
                  <line x1="7" y1="15" x2="17" y2="15" />
                </svg>
              </HexBadge>
              <div className="feature-text-block">
                <h3 className="feature-title">Domain expertise</h3>
                <p className="feature-desc">
                  Complex chemistry, chiral chemistry, critical reactions
                </p>
              </div>
            </div>

            {/* Feature 2: Backward integration */}
            <div className="capabilities-feature-row">
              <HexBadge>
                {/* Chain Link Icon */}
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#003D7A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
              </HexBadge>
              <div className="feature-text-block">
                <h3 className="feature-title">Backward integration</h3>
                <p className="feature-desc">
                  In-house intermediates for supply reliability
                </p>
              </div>
            </div>

            {/* Feature 3: Technical expertise */}
            <div className="capabilities-feature-row">
              <HexBadge>
                {/* Shield with Checkmark Icon */}
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#003D7A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 11 11.5 13.5 15.5 9.5" />
                </svg>
              </HexBadge>
              <div className="feature-text-block">
                <h3 className="feature-title">Technical expertise</h3>
                <p className="feature-desc">
                  Tech transfer teams handling high-potent cytotoxic products
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
