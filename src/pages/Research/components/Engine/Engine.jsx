import React from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './Engine.css';
import mapImg from './assets/map.webp';

const Engine = () => {
  const capabilitiesList = [
    {
      title: 'High-Potency Reactions',
      desc: 'Expert handling of highly active chemical processes utilizing advanced containment infrastructure and process controls.',
    },
    {
      title: 'Best-in-Class Analytical Center',
      desc: 'Equipped with state-of-the-art diagnostic and testing equipment conforming strictly to ICH and USP specifications.',
    },
    {
      title: 'Process Safety Lab',
      desc: 'Dedicated safety modeling including thermal analysis and reaction calorimetry to guarantee safe scale-up transition to commercial manufacturing.',
    },
    {
      title: 'Complex Molecules & Iron Complexes',
      desc: 'Robust design paradigms for complex API structures including iron sucrose, iron carboxymaltose, and complex metallic molecules.',
    },
  ];

  const rdStatCardsData = [
    {
      id: 1,
      value: '5',
      title: 'R&D Centres',
      tag: '1 API + 4 Formulation',
      color: '#0070E0',
      cardBg: 'linear-gradient(135deg, #FFFFFF 50%, #EFF6FF 100%)',
      borderColor: '#DBEAFE',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="19" viewBox="0 0 24 24" fill="none" stroke="#0070E0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 2v7.31L4.69 18.5A2 2 0 0 0 6.41 21h11.18a2 2 0 0 0 1.72-2.5L14 9.31V2"/>
          <line x1="8.5" y1="2" x2="15.5" y2="2"/>
          <line x1="14" y1="9" x2="10" y2="9"/>
        </svg>
      ),
    },
    {
      id: 2,
      value: '225+',
      title: 'Scientists',
      tag: 'Multi-disciplinary scientific team',
      color: '#9333EA',
      cardBg: 'linear-gradient(135deg, #FFFFFF 50%, #FAF5FF 100%)',
      borderColor: '#EDE9FE',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9333EA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      ),
    },
    {
      id: 3,
      value: '190+',
      title: 'Patents filed',
      tag: 'Global patent applications',
      color: '#0284C7',
      cardBg: 'linear-gradient(135deg, #FFFFFF 50%, #F0FDFA 100%)',
      borderColor: '#CCFBF1',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="19" viewBox="0 0 24 24" fill="none" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="16" y1="13" x2="8" y2="13"/>
          <line x1="16" y1="17" x2="8" y2="17"/>
        </svg>
      ),
    },
    {
      id: 4,
      value: '60+',
      title: 'Patents granted',
      tag: 'Active IP portfolio',
      color: '#16A34A',
      cardBg: 'linear-gradient(135deg, #FFFFFF 50%, #F0FDF4 100%)',
      borderColor: '#DCFCE7',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="7"/>
          <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
        </svg>
      ),
    },
  ];

  return (
    <section className="rd-engine-section" aria-label="One R&D">
      {/* Top Part: Title & Description */}
      <div className="rd-engine-top-container">
        <SecHeading
          title={
            <span className="engine-heading-wrapper">
              <span className="engine-heading-main">One R&amp;D</span>
              <span className="engine-heading-sub">
                From API to Formulations<br />
                For Human &amp; Animal Health
              </span>
            </span>
          }
          align="center"
          descAlign="center"
          maxWidth={880}
          desc={
            <p className="engine-top-paragraph">
              From cytotoxic API synthesis to complex sterile formulations, Viyash's R&amp;D network turns molecules into filings working as One team with proven analytical depth and regulatory record.
            </p>
          }
        />

        {/* 4 Stat Cards Grid (Matching Reference UI) */}
        <div className="engine-stat-cards-grid">
          {rdStatCardsData.map((card) => (
            <div
              key={card.id}
              className={`engine-stat-card engine-stat-card--${card.id}`}
              style={{
                background: card.cardBg,
                borderColor: card.borderColor,
              }}
            >
              {/* Top Row: Value (left) & Icon Box (right) */}
              <div className="engine-stat-card-header">
                <div
                  className="engine-stat-card-value"
                  style={{ color: card.color }}
                >
                  {card.value}
                </div>
                <div
                  className="engine-stat-card-svg-box"
                  style={{ color: card.color }}
                  aria-hidden="true"
                >
                  {card.icon}
                </div>
              </div>

              {/* Card Body: Title, Bullet Tag */}
              <div className="engine-stat-card-body">
                <h4 className="engine-stat-card-title">{card.title}</h4>
                {card.tag && (
                  <div className="engine-stat-card-tag-row">
                    <span className="engine-stat-card-bullet" style={{ color: card.color }} aria-hidden="true">
                      <svg width="6" height="7" viewBox="0 0 6 7" fill="currentColor">
                        <path d="M0.5 0.5L5.5 3.5L0.5 6.5V0.5Z" />
                      </svg>
                    </span>
                    <span className="engine-stat-card-tag-text">{card.tag}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full-Width Global Map Section */}
      <div className="engine-map-fullwidth-wrapper">
        <div className="engine-map-banner">
          <img src={mapImg} alt="One R&D Engine Global Map" className="engine-map-image" />
        </div>
      </div>

      {/* Bottom Container: Core R&D Capabilities */}
      {/* <div className="rd-engine-bottom-container">
        <div className="engine-capabilities-card">
          <div className="engine-cap-header">
            <h3 className="engine-cap-title">Core R&D Capabilities</h3>
            <p className="engine-cap-subtitle">
              Delivering excellence across complex chemical synthesis and safety benchmarks.
            </p>
          </div>

          <div className="engine-cap-divider" />

          <ul className="engine-cap-list">
            {capabilitiesList.map((item, idx) => (
              <li key={idx} className="engine-cap-item">
                <span className="engine-cap-dot" />
                <div className="engine-cap-content">
                  <h4 className="engine-item-title">{item.title}</h4>
                  <p className="engine-item-desc">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div> */}
    </section>
  );
};

export default Engine;
