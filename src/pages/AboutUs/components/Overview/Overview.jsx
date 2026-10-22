import React, { useState } from 'react';
import './Overview.css';
import overviewImg from './assets/image-1.webp';

const Overview = ({
  cardTitle = 'Integrated Science & Global Manufacturing',
  cardDescription = 'Viyash operates across the complete pharmaceutical value chain - from advanced intermediates and active pharmaceutical ingredients to finished formulations. Backed by front-end market access in human and animal health, we combine state-of-the-art research and world-class cGMP compliant infrastructure to deliver reliable, high-quality, and accessible medicines worldwide.',
  visionTitle = 'Our Vision',
  visionDescription = 'To improve human and animal lives by making high-quality, affordable products accessible through science, scale and trusted partnerships.',
  missionTitle = 'Our Mission',
  missionDescription = 'To be a world-class pharmaceutical leader trusted globally for pharma products in quality, innovation, integrity and compliance across human and animal health.',
}) => {
  const [flippedCard, setFlippedCard] = useState(null);

  const toggleFlip = (cardKey) => {
    setFlippedCard((prev) => (prev === cardKey ? null : cardKey));
  };

  return (
    <section className="overview-section" aria-label="Company Overview">
      <div className="overview-container">
        {/* Top Image + Text Card */}
        <div className="overview-top-card">
          <div className="overview-card-image-wrapper">
            <img
              src={overviewImg}
              alt={cardTitle}
              className="overview-card-img"
              loading="lazy"
            />
          </div>

          <div className="overview-card-text-wrapper">
            <h3 className="overview-card-title">{cardTitle}</h3>
            <p className="overview-card-desc">{cardDescription}</p>
          </div>
        </div>

        {/* Bottom Interactive Cards: Vision & Mission */}
        <div className="overview-bottom-grid">
          {/* Vision Card */}
          <div
            className={`overview-card-container ${flippedCard === 'vision' ? 'is-flipped' : ''}`}
            onClick={() => toggleFlip('vision')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleFlip('vision');
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`${visionTitle}. Click or hover to read description.`}
          >
            <div className="overview-card-inner">
              {/* Front Face: Blue / Target Icon / Title */}
              <div className="overview-card-face overview-card-front overview-card-front--vision">
                <div className="overview-card-icon-badge" aria-hidden="true">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="12" r="6" />
                    <circle cx="12" cy="12" r="2" fill="currentColor" />
                  </svg>
                </div>
                <div className="overview-card-front-content">
                  <h3 className="overview-card-main-title">{visionTitle}</h3>
                  <span className="overview-card-instruction">Hover or tap to read</span>
                </div>
              </div>

              {/* Back Face: Dark Navy / Centered Text */}
              <div className="overview-card-face overview-card-back overview-card-back--vision">
                <p className="overview-card-back-desc">{visionDescription}</p>
              </div>
            </div>
          </div>

          {/* Mission Card */}
          <div
            className={`overview-card-container ${flippedCard === 'mission' ? 'is-flipped' : ''}`}
            onClick={() => toggleFlip('mission')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleFlip('mission');
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`${missionTitle}. Click or hover to read description.`}
          >
            <div className="overview-card-inner">
              {/* Front Face: Orange / Lightbulb Icon / Title */}
              <div className="overview-card-face overview-card-front overview-card-front--mission">
                <div className="overview-card-icon-badge" aria-hidden="true">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 2a6 6 0 0 0-6 6c0 2.22 1.21 4.16 3 5.2V16a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-2.8c1.79-1.04 3-2.98 3-5.2a6 6 0 0 0-6-6z" />
                    <path d="M9 20h6" />
                    <path d="M10 23h4" />
                  </svg>
                </div>
                <div className="overview-card-front-content">
                  <h3 className="overview-card-main-title">{missionTitle}</h3>
                  <span className="overview-card-instruction">Hover or tap to read</span>
                </div>
              </div>

              {/* Back Face: White / Centered Dark Text */}
              <div className="overview-card-face overview-card-back overview-card-back--mission">
                <p className="overview-card-back-desc">{missionDescription}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Overview;
