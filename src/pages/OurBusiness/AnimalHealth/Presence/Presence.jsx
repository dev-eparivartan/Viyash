import React from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './Presence.css';
import mapImg from './assets/Group 239.webp';

const Presence = () => {
  const strategyPoints = [
    'Long-term relationships with global innovator companies',
    'Strong positions in Spain, Turkey, Brazil, Benelux and India',
    'Global expansion through acquisitions in Spain, Brazil, Turkey and Germany',
    'Own front-end presence in 9 core markets with ~300-strong field force',
    'Dedicated Companion Animal focus across EU and North America',
  ];

  const regionalBreakdown = [
    {
      id: 'europe',
      title: 'Europe',
      tag: 'Spain, Benelux',
      dotColor: '#003D7A',
      bgColor: '#EEF4FF',
    },
    {
      id: 'americas',
      title: 'Americas',
      tag: 'Brazil, USA',
      dotColor: '#00A651',
      bgColor: '#EDFAF3',
    },
    {
      id: 'asiapacific',
      title: 'Asia Pacific',
      tag: 'India, Australia',
      dotColor: '#7C3AED',
      bgColor: '#F5F3FF',
    },
    {
      id: 'mea',
      title: 'Middle East & Africa',
      tag: 'South Africa, GCC',
      dotColor: '#D97706',
      bgColor: '#FEF3C7',
    },
    {
      id: 'row',
      title: 'Rest of World',
      tag: 'Japan (PMDA), Korea (KDMF)',
      dotColor: '#0891B2',
      bgColor: '#ECFEFF',
    },
  ];

  return (
    <section className="presence-section" aria-label="Global Market Presence">
      <div className="presence-container">
        {/* Title using SecHeading */}
        <SecHeading
          title="Global Market Presence"
          description="Viyash has manufacturing facilities in India, Turkey, Spain and Brazil, with front-end presence in key markets serving Europe, LATAM, Australia and the US"
          align="center"
          descAlign="center"
          maxWidth={850}
        />

        {/* Main Content Layout (2 Columns) */}
        <div className="presence-grid">
          {/* Left Column: Map Card */}
          <div className="presence-map-card">
            <div className="presence-map-header">
              <div className="presence-map-icon-box">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <g clipPath="url(#clip0_presence_map)">
                    <path
                      d="M17.95 12.5H14.1667C13.7246 12.5 13.3007 12.6756 12.9882 12.9882C12.6756 13.3007 12.5 13.7246 12.5 14.1667V17.95"
                      stroke="#003D7A"
                      strokeWidth="1.66667"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M5.83203 2.7832V4.16654C5.83203 4.82958 6.09542 5.46546 6.56426 5.9343C7.03311 6.40314 7.66899 6.66654 8.33203 6.66654C8.77406 6.66654 9.19798 6.84213 9.51054 7.15469C9.8231 7.46725 9.9987 7.89118 9.9987 8.3332C9.9987 9.24987 10.7487 9.99987 11.6654 9.99987C12.1074 9.99987 12.5313 9.82427 12.8439 9.51171C13.1564 9.19915 13.332 8.77523 13.332 8.3332C13.332 7.41654 14.082 6.66654 14.9987 6.66654H17.6404"
                      stroke="#003D7A"
                      strokeWidth="1.66667"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9.16536 18.291V14.9993C9.16536 14.5573 8.98977 14.1334 8.67721 13.8208C8.36465 13.5083 7.94073 13.3327 7.4987 13.3327C7.05667 13.3327 6.63275 13.1571 6.32019 12.8445C6.00763 12.532 5.83203 12.108 5.83203 11.666V10.8327C5.83203 10.3907 5.65644 9.96673 5.34388 9.65417C5.03132 9.34161 4.60739 9.16602 4.16536 9.16602H1.70703"
                      stroke="#003D7A"
                      strokeWidth="1.66667"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M10.0013 18.3327C14.6037 18.3327 18.3346 14.6017 18.3346 9.99935C18.3346 5.39698 14.6037 1.66602 10.0013 1.66602C5.39893 1.66602 1.66797 5.39698 1.66797 9.99935C1.66797 14.6017 5.39893 18.3327 10.0013 18.3327Z"
                      stroke="#003D7A"
                      strokeWidth="1.66667"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_presence_map">
                      <rect width="20" height="20" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
              </div>
              <h3 className="presence-map-title">Veterinary Market Presence</h3>
            </div>

            <div className="presence-map-graphic-wrapper">
              <img
                src={mapImg}
                alt="Veterinary Market Presence Map"
                className="presence-map-img"
              />
            </div>
          </div>

          {/* Right Column: Stacked Cards */}
          <div className="presence-right-col">
            {/* Top Card: Market Strategy */}
            <div className="presence-strategy-card">
              <div className="presence-strategy-header">
                <div className="presence-strategy-icon-box">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M13.3346 6.66732C13.3346 9.99598 9.64197 13.4627 8.40197 14.5333C8.28645 14.6202 8.14583 14.6672 8.0013 14.6672C7.85677 14.6672 7.71615 14.6202 7.60064 14.5333C6.36064 13.4627 2.66797 9.99598 2.66797 6.66732C2.66797 5.25283 3.22987 3.89628 4.23007 2.89608C5.23026 1.89589 6.58681 1.33398 8.0013 1.33398C9.41579 1.33398 10.7723 1.89589 11.7725 2.89608C12.7727 3.89628 13.3346 5.25283 13.3346 6.66732Z"
                      stroke="#00A651"
                      strokeWidth="1.33333"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M8 8.66602C9.10457 8.66602 10 7.77059 10 6.66602C10 5.56145 9.10457 4.66602 8 4.66602C6.89543 4.66602 6 5.56145 6 6.66602C6 7.77059 6.89543 8.66602 8 8.66602Z"
                      stroke="#00A651"
                      strokeWidth="1.33333"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="presence-strategy-title">Market Strategy</h3>
              </div>

              <ul className="presence-strategy-list">
                {strategyPoints.map((pt, idx) => (
                  <li key={idx} className="presence-strategy-item">
                    <svg
                      className="presence-check-icon"
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M14.535 6.66764C14.8395 8.16184 14.6225 9.71525 13.9203 11.0688C13.218 12.4224 12.073 13.4943 10.6761 14.1058C9.27913 14.7174 7.71479 14.8315 6.24391 14.4292C4.77302 14.0269 3.4845 13.1326 2.59323 11.8953C1.70195 10.6579 1.26179 9.15246 1.34615 7.62989C1.43051 6.10733 2.0343 4.6597 3.05681 3.52842C4.07932 2.39714 5.45876 1.65059 6.96509 1.41327C8.47141 1.17595 10.0136 1.46221 11.3344 2.2243"
                        stroke="#00A651"
                        strokeWidth="1.33333"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M6 7.33268L8 9.33268L14.6667 2.66602"
                        stroke="#00A651"
                        strokeWidth="1.33333"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="presence-point-text">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Card: Regional Breakdown */}
            <div className="presence-breakdown-card">
              <h3 className="presence-breakdown-title">Regional Breakdown</h3>

              <div className="presence-breakdown-list">
                {regionalBreakdown.map((row) => (
                  <div
                    key={row.id}
                    className="presence-breakdown-row"
                    style={{ backgroundColor: row.bgColor }}
                  >
                    <div className="presence-row-left">
                      <span
                        className="presence-dot"
                        style={{ backgroundColor: row.dotColor }}
                      />
                      <span className="presence-row-title">{row.title}</span>
                    </div>
                    <span className="presence-row-tag">{row.tag}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Presence;
