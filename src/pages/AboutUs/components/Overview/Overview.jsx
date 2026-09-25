import React from 'react';
import './Overview.css';
import overviewImg from './assets/image-1.png';

const Overview = ({
  cardTitle = 'Integrated Science & Global Manufacturing',
  cardDescription = 'Viyash operates across the complete pharmaceutical value chain - from advanced intermediates and active pharmaceutical ingredients to finished formulations. Backed by front-end market access in human and animal health, we combine state-of-the-art research and world-class cGMP compliant infrastructure to deliver reliable, high-quality, and accessible medicines worldwide.',
  missionTitle = 'Our Mission',
  missionDescription = 'To deliver high-quality, affordable, and accessible healthcare solutions globally by leveraging integrated scientific expertise, world-class manufacturing, and relentless operational excellence.',
  visionTitle = 'Our Vision',
  visionDescription = 'To be a globally admired, science-led pharmaceutical leader driving healthcare innovation across human and animal health from molecule to market.',
}) => {
  return (
    <section className="overview-section" aria-label="Company Overview">
      <div className="overview-container">
        {/* Top Image + Text Card */}
        <div className="overview-top-card">
          <div
            className="overview-card-image-wrapper"
            style={{
              backgroundImage: `url(${overviewImg})`,
            }}
          >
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

        {/* Bottom Cards: Mission & Vision */}
        <div className="overview-bottom-grid">
          {/* Mission Card */}
          <div className="overview-bottom-card">
            <div className="overview-icon-wrapper" aria-hidden="true">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="26"
                height="26"
                viewBox="0 0 26 26"
                fill="none"
                className="overview-icon-svg"
              >
                <rect
                  x="1.16797"
                  y="1.16602"
                  width="23.3333"
                  height="23.3333"
                  stroke="white"
                  strokeWidth="2.33333"
                  strokeLinejoin="round"
                />
                <path
                  d="M12.8333 18.6667C16.055 18.6667 18.6667 16.055 18.6667 12.8333C18.6667 9.61167 16.055 7 12.8333 7C9.61167 7 7 9.61167 7 12.8333C7 16.055 9.61167 18.6667 12.8333 18.6667Z"
                  stroke="white"
                  strokeWidth="2.33333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12.8351 14.7776C13.909 14.7776 14.7795 13.907 14.7795 12.8331C14.7795 11.7592 13.909 10.8887 12.8351 10.8887C11.7612 10.8887 10.8906 11.7592 10.8906 12.8331C10.8906 13.907 11.7612 14.7776 12.8351 14.7776Z"
                  stroke="white"
                  strokeWidth="2.33333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3 className="overview-bottom-title">{missionTitle}</h3>
            <p className="overview-bottom-desc">{missionDescription}</p>
          </div>

          {/* Vision Card */}
          <div className="overview-bottom-card overview-bottom-card--vision">
            <div className="overview-icon-wrapper" aria-hidden="true">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 28 28"
                fill="none"
                className="overview-icon-svg"
              >
                <path
                  d="M17.5 16.334C17.7333 15.1673 18.3167 14.3507 19.25 13.4173C20.4167 12.3673 21 10.8507 21 9.33398C21 7.47747 20.2625 5.69699 18.9497 4.38424C17.637 3.07148 15.8565 2.33398 14 2.33398C12.1435 2.33398 10.363 3.07148 9.05025 4.38424C7.7375 5.69699 7 7.47747 7 9.33398C7 10.5007 7.23333 11.9007 8.75 13.4173C9.56667 14.234 10.2667 15.1673 10.5 16.334"
                  stroke="white"
                  strokeWidth="2.33333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10.5 21H17.5"
                  stroke="white"
                  strokeWidth="2.33333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M11.668 25.666H16.3346"
                  stroke="white"
                  strokeWidth="2.33333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3 className="overview-bottom-title">{visionTitle}</h3>
            <p className="overview-bottom-desc">{visionDescription}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Overview;
