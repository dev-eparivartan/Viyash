import React from 'react';
import './Stats.css';

const statsCardsData = [
  {
    id: 1,
    badge: 'SITES',
    value: '16',
    title: 'Manufacturing Sites',
    tag: 'Across 4 Continents',
    color: '#0070E0',
    badgeBg: '#0070E0',
    cardBg: 'linear-gradient(135deg, #FFFFFF 50%, #EFF6FF 100%)',
    borderColor: '#DBEAFE',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0070E0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <path d="M17 18h1" />
        <path d="M12 18h1" />
        <path d="M7 18h1" />
      </svg>
    ),
  },
  {
    id: 2,
    badge: 'API',
    value: '10',
    title: 'API Facilities',
    tag: 'USFDA, EU GMP & WHO-GMP',
    color: '#9333EA',
    badgeBg: '#9333EA',
    cardBg: 'linear-gradient(135deg, #FFFFFF 50%, #FAF5FF 100%)',
    borderColor: '#EDE9FE',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9333EA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="18" rx="2" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 3,
    badge: 'FDF',
    value: '6',
    title: 'FDF Facilities',
    tag: 'Finished dosage forms',
    color: '#0284C7',
    badgeBg: '#0284C7',
    cardBg: 'linear-gradient(135deg, #FFFFFF 50%, #F0FDFA 100%)',
    borderColor: '#CCFBF1',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    id: 4,
    badge: 'TEAM',
    value: '3300+',
    title: 'Skilled Employees',
    tag: 'Global workforce',
    color: '#16A34A',
    badgeBg: '#16A34A',
    cardBg: 'linear-gradient(135deg, #FFFFFF 50%, #F0FDF4 100%)',
    borderColor: '#DCFCE7',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

const Stats = () => {
  return (
    <section className="manufacturing-stats-section">
      <div className="manufacturing-stats-container">
        {/* 4 Stats Cards Grid (Matching Trusted Partner UI Style) */}
        <div className="stats-grid">
          {statsCardsData.map((card) => (
            <div
              key={card.id}
              className={`mfg-stat-card mfg-stat-card--${card.badge.toLowerCase()}`}
              style={{
                background: card.cardBg,
                borderColor: card.borderColor,
              }}
            >
              {/* Header: Badge (left) & White Icon Box (right) */}
              <div className="mfg-stat-card-header">
                <span
                  className="mfg-stat-card-badge"
                  style={{ backgroundColor: card.badgeBg }}
                >
                  {card.badge}
                </span>
                <div
                  className="mfg-stat-card-svg-box"
                  style={{ color: card.color }}
                  aria-hidden="true"
                >
                  {card.icon}
                </div>
              </div>

              {/* Body: Number, Title, Caret Tag */}
              <div className="mfg-stat-card-body">
                <div className="mfg-stat-card-value" style={{ color: card.color }}>
                  {card.value}
                </div>
                <h4 className="mfg-stat-card-title">{card.title}</h4>
                {card.tag && (
                  <div className="mfg-stat-card-tag-row">
                    <span className="mfg-stat-card-bullet" style={{ color: card.color }} aria-hidden="true">
                      <svg width="6" height="7" viewBox="0 0 6 7" fill="currentColor">
                        <path d="M0.5 0.5L5.5 3.5L0.5 6.5V0.5Z" />
                      </svg>
                    </span>
                    <span className="mfg-stat-card-tag-text">{card.tag}</span>
                  </div>
                )}
              </div>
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
