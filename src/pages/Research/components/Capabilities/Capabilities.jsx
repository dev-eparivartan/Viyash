import React from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './Capabilities.css';

const Capabilities = () => {
  const infrastructureStats = [
    {
      id: 1,
      value: '1',
      title: 'R&D Centre',
      color: '#003D7A',
      iconBg: '#EEF4FF',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#003D7A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 21h18"/>
          <path d="M5 21V7l8-4v18"/>
          <path d="M19 21V11l-6-4"/>
          <line x1="9" y1="9" x2="9" y2="9.01"/>
          <line x1="9" y1="13" x2="9" y2="13.01"/>
          <line x1="9" y1="17" x2="9" y2="17.01"/>
        </svg>
      ),
    },
    {
      id: 2,
      value: '13',
      title: 'Chemical labs',
      color: '#0284C7',
      iconBg: '#E0F2FE',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 2v7.31L4.69 18.5A2 2 0 0 0 6.41 21h11.18a2 2 0 0 0 1.72-2.5L14 9.31V2"/>
          <line x1="8.5" y1="2" x2="15.5" y2="2"/>
          <line x1="14" y1="9" x2="10" y2="9"/>
        </svg>
      ),
    },
    {
      id: 3,
      value: '20',
      title: 'Analytical labs',
      color: '#0891B2',
      iconBg: '#E0F7FA',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0891B2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 18h8"/>
          <path d="M3 22h18"/>
          <path d="M14 22a7 7 0 1 0-14 0"/>
          <path d="M9 14h2"/>
          <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/>
          <path d="M12 6V3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3"/>
        </svg>
      ),
    },
    {
      id: 4,
      value: '335+',
      title: 'Scientists',
      color: '#7C3AED',
      iconBg: '#F5F3FF',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      ),
    },
    {
      id: 5,
      value: '30+',
      title: 'APIs under development',
      color: '#F8931D',
      iconBg: '#FFF7ED',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F8931D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3"/>
          <line x1="12" y1="3" x2="12" y2="9"/>
          <line x1="12" y1="15" x2="12" y2="21"/>
          <line x1="4.22" y1="7.5" x2="9.42" y2="10.5"/>
          <line x1="14.58" y1="13.5" x2="19.78" y2="16.5"/>
          <line x1="4.22" y1="16.5" x2="9.42" y2="13.5"/>
          <line x1="14.58" y1="10.5" x2="19.78" y2="7.5"/>
          <circle cx="12" cy="3" r="1.5"/>
          <circle cx="12" cy="21" r="1.5"/>
          <circle cx="4" cy="7.5" r="1.5"/>
          <circle cx="20" cy="16.5" r="1.5"/>
          <circle cx="4" cy="16.5" r="1.5"/>
          <circle cx="20" cy="7.5" r="1.5"/>
        </svg>
      ),
    },
  ];

  const technicalCapabilityCards = [
    {
      id: '01',
      title: 'Dedicated Cytotoxic Lab',
      color: '#003D7A',
      iconBg: '#EEF4FF',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#003D7A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="18" height="18" x="3" y="3" rx="4"/>
          <circle cx="8.5" cy="12" r="2.5"/>
          <circle cx="15.5" cy="12" r="2.5"/>
          <path d="M8.5 9.5V7a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v2.5"/>
        </svg>
      ),
    },
    {
      id: '02',
      title: 'Analytical Suite',
      color: '#0284C7',
      iconBg: '#E0F2FE',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 18h8"/>
          <path d="M3 22h18"/>
          <path d="M14 22a7 7 0 1 0-14 0"/>
          <path d="M9 14h2"/>
          <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/>
          <path d="M12 6V3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3"/>
        </svg>
      ),
    },
    {
      id: '03',
      title: 'Advanced Purification',
      color: '#0891B2',
      iconBg: '#E0F7FA',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0891B2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
          <path d="M10 13h4"/>
        </svg>
      ),
    },
    {
      id: '04',
      title: 'In-House Spray Drying',
      color: '#7C3AED',
      iconBg: '#F5F3FF',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v3"/>
          <path d="M18.5 5.5l-2.1 2.1"/>
          <path d="M21 12h-3"/>
          <path d="M18.5 18.5l-2.1-2.1"/>
          <path d="M12 21v-3"/>
          <path d="M5.5 18.5l2.1-2.1"/>
          <path d="M3 12h3"/>
          <path d="M5.5 5.5l2.1 2.1"/>
          <circle cx="12" cy="12" r="3"/>
        </svg>
      ),
    },
    {
      id: '05',
      title: 'Process Safety Lab',
      color: '#F8931D',
      iconBg: '#FFF7ED',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F8931D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          <line x1="12" y1="8" x2="12" y2="12"/>
          <line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
      ),
    },
    {
      id: '06',
      title: 'Complex Molecules',
      color: '#059669',
      iconBg: '#ECFDF5',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3"/>
          <circle cx="19" cy="6" r="2.5"/>
          <circle cx="5" cy="6" r="2.5"/>
          <circle cx="19" cy="18" r="2.5"/>
          <circle cx="5" cy="18" r="2.5"/>
          <line x1="12" y1="9" x2="12" y2="5"/>
          <line x1="14.5" y1="13.5" x2="17" y2="16.5"/>
          <line x1="9.5" y1="13.5" x2="7" y2="16.5"/>
          <line x1="14.5" y1="10.5" x2="17" y2="7.5"/>
          <line x1="9.5" y1="10.5" x2="7" y2="7.5"/>
        </svg>
      ),
    },
  ];

  return (
    <section className="rd-capabilities-section" aria-label="API Technical Capabilities">
      <div className="rd-capabilities-container">
        {/* Section Heading */}
        <SecHeading
          title="API R&D Capabilities"
          description="Viyash's API R&D is anchored in its strength in cytotoxics, iron complexes, inorganic compounds, and structurally complex actives. With advanced R&D and analytical instrumentation spanning multiple labs, the team develops molecules that are scientifically robust and commercially competitive, backed by rigorous stability and safety processes at every step."
          align="center"
          descAlign="center"
          maxWidth={880}
        />

        {/* Infrastructure Stats Cards Grid */}
        <div className="rd-infra-stats-grid">
          {infrastructureStats.map((stat) => (
            <div key={stat.id} className="rd-infra-stat-card">
              <div className="rd-infra-stat-icon-box" style={{ background: stat.iconBg }}>
                {stat.icon}
              </div>
              <div className="rd-infra-stat-content">
                <div className="rd-infra-stat-value" style={{ color: stat.color }}>
                  {stat.value}
                </div>
                <div className="rd-infra-stat-title">{stat.title}</div>
              </div>
            </div>
          ))}
        </div>

        {/* 6 Technical Capabilities Cards Grid */}
        <div className="technical-capabilities-grid">
          {technicalCapabilityCards.map((card) => (
            <div key={card.id} className="tech-cap-card">
              <div className="tech-cap-icon-box" style={{ background: card.iconBg }}>
                {card.icon}
              </div>
              <div className="tech-cap-content">
                <h3 className="tech-cap-title">{card.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
