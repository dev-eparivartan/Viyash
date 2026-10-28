import React from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './Capabilities.css';
import apiFlaskImg from './assets/api_flask.png';
import apiChemistImg from './assets/api_chemist.png';

const Capabilities = () => {
  const technicalCards = [
    {
      id: 1,
      title: 'Dedicated Cytotoxic Lab',
      color: '#1E3A8A',
      bgColor: '#EFF6FF',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="18" height="18" x="3" y="3" rx="4"/>
          <circle cx="8.5" cy="12" r="2.5"/>
          <circle cx="15.5" cy="12" r="2.5"/>
          <path d="M8.5 9.5V7a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v2.5"/>
        </svg>
      ),
    },
    {
      id: 2,
      title: 'Analytical Suite',
      color: '#065F46',
      bgColor: '#ECFDF5',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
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
      id: 3,
      title: 'Advanced Purification',
      color: '#92400E',
      bgColor: '#FFFBEC',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
          <path d="M10 13h4"/>
        </svg>
      ),
    },
    {
      id: 4,
      title: 'In-House Spray Drying',
      color: '#991B1B',
      bgColor: '#FEF2F2',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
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
      id: 5,
      title: 'Process Safety Lab',
      color: '#5B21B6',
      bgColor: '#F5F3FF',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          <line x1="12" y1="8" x2="12" y2="12"/>
          <line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
      ),
    },
    {
      id: 6,
      title: 'Complex Molecules',
      color: '#115E59',
      bgColor: '#ECFEFF',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0D9488" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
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

        {/* Bento Grid Top Section */}
        <div className="api-bento-top">
          {/* Card 1: 30+ APIs under development with Chemical Synthesis Apparatus */}
          <div className="api-bento-card api-card-apis">
            <div className="api-bento-card-content">
              <div className="api-bento-number">30+</div>
              <h3 className="api-bento-title">APIs under development</h3>
            </div>
            <div className="api-card-image-wrap api-flask-wrap">
              <img src={apiFlaskImg} alt="API chemical synthesis apparatus" className="api-card-image api-flask-img" />
            </div>
          </div>

          {/* Middle Column: 3 Stacked White Cards with Previous Content Only */}
          <div className="api-bento-middle-col">
            {/* Card 2: 1 R&D Centre */}
            <div className="api-bento-card api-card-white api-card-centre">
              <div className="api-bento-number api-num-navy">1</div>
              <h3 className="api-bento-title api-title-dark">R&D Centre</h3>
            </div>

            {/* Card 3: 13 Chemical labs */}
            <div className="api-bento-card api-card-white api-card-chem">
              <div className="api-bento-number api-num-sky">13</div>
              <h3 className="api-bento-title api-title-dark">Chemical labs</h3>
            </div>

            {/* Card 4: 20 Analytical labs */}
            <div className="api-bento-card api-card-white api-card-analyt">
              <div className="api-bento-number api-num-cyan">20</div>
              <h3 className="api-bento-title api-title-dark">Analytical labs</h3>
            </div>
          </div>

          {/* Card 5: 335+ Scientists with Chemist Scientist Photo */}
          <div className="api-bento-card api-card-scientists">
            <div className="api-bento-card-content">
              <div className="api-bento-number">225+</div>
              <h3 className="api-bento-title">Scientists</h3>
            </div>
            <div className="api-card-image-wrap api-chemist-wrap">
              <img src={apiChemistImg} alt="API research chemist scientist" className="api-card-image api-chemist-img" />
            </div>
          </div>
        </div>

        {/* Bento Grid Bottom Section: 6 Pastel Colored Cards */}
        <div className="api-bento-bottom">
          {/* Row 1: 3 cards */}
          <div className="api-bento-row api-bento-row-1">
            {technicalCards.slice(0, 3).map((card, idx) => (
              <div
                key={card.id}
                className={`api-bento-pill-card api-pill-card-${idx + 1}`}
                style={{ backgroundColor: card.bgColor }}
              >
                <div className="api-pill-icon">{card.icon}</div>
                <div className="api-pill-title" style={{ color: card.color }}>
                  {card.title}
                </div>
              </div>
            ))}
          </div>

          {/* Row 2: 3 cards */}
          <div className="api-bento-row api-bento-row-2">
            {technicalCards.slice(3, 6).map((card, idx) => (
              <div
                key={card.id}
                className={`api-bento-pill-card api-pill-card-${idx + 4}`}
                style={{ backgroundColor: card.bgColor }}
              >
                <div className="api-pill-icon">{card.icon}</div>
                <div className="api-pill-title" style={{ color: card.color }}>
                  {card.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
