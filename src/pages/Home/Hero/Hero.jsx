import React from 'react';
import './Hero.css';
import heroBanner from './assets/hero-banner.png';

const Hero = () => {
  return (
    <section className="hero-section" aria-label="Hero Section">
      {/* Left Content */}
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="hero-title-orange">
            One<br />platform.
          </span>
          <span className="hero-title-blue">
            From Molecule<br />to Market.
          </span>
        </h1>

        <p className="hero-subtitle">
          For human and animal health.
        </p>

        <p className="hero-description">
          Viyash build across the entire pharmaceutical value chain - intermediates, active pharmaceutical ingredients and finished formulations - backed by front-end market access in human and animal health, at global manufacturing scale.
        </p>
      </div>

      {/* Right Image Container */}
      <div className="hero-image-wrapper">
        <img
          src={heroBanner}
          alt="One platform - From Molecule to Market - For human and animal health"
          className="hero-image"
        />

        {/* FDA, EMA, WHO Approved cGMP Compliant Badge */}
        <div className="hero-badge" aria-label="FDA, EMA, WHO APPROVED - 100% cGMP COMPLIANT">
          <svg
            width="88"
            height="88"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="badge-svg"
          >
            {/* Scalloped outer seal shape */}
            <path
              d="M 98.00,50.00 Q 98.00,50.00 95.81,52.87 Q 93.62,55.74 94.99,59.08 Q 96.36,62.42 93.51,64.63 Q 90.65,66.84 91.11,70.42 Q 91.57,74.00 88.24,75.39 Q 84.91,76.79 84.42,80.36 Q 83.94,83.94 80.36,84.42 Q 76.79,84.91 75.39,88.24 Q 74.00,91.57 70.42,91.11 Q 66.84,90.65 64.63,93.51 Q 62.42,96.36 59.08,94.99 Q 55.74,93.62 52.87,95.81 Q 50.00,98.00 47.13,95.81 Q 44.26,93.62 40.92,94.99 Q 37.58,96.36 35.37,93.51 Q 33.16,90.65 29.58,91.11 Q 26.00,91.57 24.61,88.24 Q 23.21,84.91 19.64,84.42 Q 16.06,83.94 15.58,80.36 Q 15.09,76.79 11.76,75.39 Q 8.43,74.00 8.89,70.42 Q 9.35,66.84 6.49,64.63 Q 3.64,62.42 5.01,59.08 Q 6.38,55.74 4.19,52.87 Q 2.00,50.00 4.19,47.13 Q 6.38,44.26 5.01,40.92 Q 3.64,37.58 6.49,35.37 Q 9.35,33.16 8.89,29.58 Q 8.43,26.00 11.76,24.61 Q 15.09,23.21 15.58,19.64 Q 16.06,16.06 19.64,15.58 Q 23.21,15.09 24.61,11.76 Q 26.00,8.43 29.58,8.89 Q 33.16,9.35 35.37,6.49 Q 37.58,3.64 40.92,5.01 Q 44.26,6.38 47.13,4.19 Q 50.00,2.00 52.87,4.19 Q 55.74,6.38 59.08,5.01 Q 62.42,3.64 64.63,6.49 Q 66.84,9.35 70.42,8.89 Q 74.00,8.43 75.39,11.76 Q 76.79,15.09 80.36,15.58 Q 83.94,16.06 84.42,19.64 Q 84.91,23.21 88.24,24.61 Q 91.57,26.00 91.11,29.58 Q 90.65,33.16 93.51,35.37 Q 96.36,37.58 94.99,40.92 Q 93.62,44.26 95.81,47.13 Z"
              fill="#52B947"
            />
            {/* Inner dashed ring */}
            <circle
              cx="50"
              cy="50"
              r="41"
              stroke="#ffffff"
              strokeWidth="1.2"
              strokeDasharray="2.5 2"
              fill="none"
            />
            {/* Curved top text */}
            <defs>
              <path
                id="heroBadgeArc"
                d="M 16,50 A 34,34 0 1,1 84,50"
                fill="none"
              />
            </defs>
            <text
              fill="#ffffff"
              fontSize="6.8"
              fontFamily="Inter, sans-serif"
              fontWeight="700"
              letterSpacing="0.4"
            >
              <textPath href="#heroBadgeArc" startOffset="50%" textAnchor="middle">
                FDA. EMA. WHO APPROVED
              </textPath>
            </text>
            {/* Center text elements */}
            <text
              x="50"
              y="48"
              fill="#ffffff"
              fontSize="8.5"
              fontFamily="Inter, sans-serif"
              fontWeight="700"
              textAnchor="middle"
            >
              ✓ 100%
            </text>
            <text
              x="50"
              y="63"
              fill="#ffffff"
              fontSize="13.5"
              fontFamily="Inter, sans-serif"
              fontWeight="800"
              letterSpacing="0.5"
              textAnchor="middle"
            >
              cGMP
            </text>
            <text
              x="50"
              y="74"
              fill="#ffffff"
              fontSize="6.8"
              fontFamily="Inter, sans-serif"
              fontWeight="700"
              letterSpacing="0.6"
              textAnchor="middle"
            >
              COMPLIANT
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
