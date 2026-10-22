import React from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './FormulationCapabilities.css';
import beakerImg from './assets/beaker_exact.png';
import scientistImg from './assets/scientist_exact.png';

const FormulationCapabilities = () => {
  const centersList = ['India', 'Spain', 'Turkey', 'Brazil'];

  const bottomCards = [
    {
      id: 1,
      title: 'Quality by Design (QbD)',
      color: '#1E3A8A',
      bgColor: '#EFF6FF',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          <path d="m9 12 2 2 4-4"/>
        </svg>
      ),
    },
    {
      id: 2,
      title: 'Lifecycle management',
      color: '#065F46',
      bgColor: '#ECFDF5',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.85.83 6.72 2.24"/>
          <polyline points="21 3 21 8 16 8"/>
        </svg>
      ),
    },
    {
      id: 3,
      title: 'Data integrity & documentation',
      color: '#92400E',
      bgColor: '#FFFBEC',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="16" y1="13" x2="8" y2="13"/>
          <line x1="16" y1="17" x2="8" y2="17"/>
          <line x1="10" y1="9" x2="8" y2="9"/>
        </svg>
      ),
    },
    {
      id: 4,
      title: 'Risk-based approach',
      color: '#991B1B',
      bgColor: '#FEF2F2',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
          <line x1="12" y1="9" x2="12" y2="13"/>
          <line x1="12" y1="17" x2="12.01" y2="17"/>
        </svg>
      ),
    },
    {
      id: 5,
      title: 'Supplier & material quality integration',
      color: '#5B21B6',
      bgColor: '#F5F3FF',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
        </svg>
      ),
    },
    {
      id: 6,
      title: 'Sustainability beyond compliance',
      color: '#115E59',
      bgColor: '#ECFEFF',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0D9488" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
        </svg>
      ),
    },
  ];

  return (
    <section className="formulation-capabilities-section" aria-label="Formulation Technical Capabilities">
      <div className="formulation-capabilities-container">
        {/* Section Heading */}
        <SecHeading
          title="Formulation R&D Capabilities"
          description="Viyash formulation development spans across four R&D centres: India, Spain, Turkey, and Brazil. The work is grounded in Quality by Design — lifecycle management, data integrity, and a risk-based approach carried through supplier and material quality, with products developed for filing across the US, Europe, Canada, Australia, Mexico, Brazil, and Turkey."
          align="center"
          descAlign="center"
          maxWidth={880}
        />

        {/* Bento Grid Top Section */}
        <div className="formulation-bento-top">
          {/* Card 1: 110+ Formulations under development with Beaker Graphic */}
          <div className="formulation-bento-card formulation-card-formulations">
            <div className="formulation-bento-card-content">
              <div className="formulation-bento-number">110+</div>
              <h3 className="formulation-bento-title">Formulations under development</h3>
              <p className="formulation-bento-subtitle">Including 11+ first-to-file opportunities</p>
            </div>
            <div className="formulation-card-image-wrap formulation-beaker-wrap">
              <img src={beakerImg} alt="Laboratory formulation beaker" className="formulation-card-image formulation-beaker-img" />
            </div>
          </div>

          {/* Middle Column: 2 Stacked White Cards */}
          <div className="formulation-bento-middle-col">
            {/* Card 2: 4 R&D Centers */}
            <div className="formulation-bento-card formulation-card-white formulation-card-centers">
              <div className="formulation-bento-number formulation-num-navy">4</div>
              <h3 className="formulation-bento-title formulation-title-dark">R&D Centers</h3>
              <div className="formulation-pills-row">
                {centersList.map((center) => (
                  <span key={center} className="formulation-country-pill">
                    {center}
                  </span>
                ))}
              </div>
            </div>

            {/* Card 3: 35+ ANDAs filed */}
            <div className="formulation-bento-card formulation-card-white formulation-card-andas">
              <div className="formulation-bento-number formulation-num-orange">35+</div>
              <h3 className="formulation-bento-title formulation-title-dark">ANDAs filed</h3>
              <p className="formulation-bento-subtitle formulation-subtitle-muted">US market for human formulations</p>
            </div>
          </div>

          {/* Card 4: 110+ Scientists with Scientist Photo */}
          <div className="formulation-bento-card formulation-card-scientists">
            <div className="formulation-bento-card-content">
              <div className="formulation-bento-number">110+</div>
              <h3 className="formulation-bento-title">Scientists</h3>
              <p className="formulation-bento-subtitle">Formulation research specialists</p>
            </div>
            <div className="formulation-card-image-wrap formulation-scientist-wrap">
              <img src={scientistImg} alt="Formulation research scientist" className="formulation-card-image formulation-scientist-img" />
            </div>
          </div>
        </div>

        {/* Bento Grid Bottom Section: 6 Pastel Colored Cards */}
        <div className="formulation-bento-bottom">
          {/* Row 1: 3 cards */}
          <div className="formulation-bento-row formulation-bento-row-1">
            {bottomCards.slice(0, 3).map((card, idx) => (
              <div
                key={card.id}
                className={`formulation-bento-pill-card formulation-pill-card-${idx + 1}`}
                style={{ backgroundColor: card.bgColor }}
              >
                <div className="formulation-pill-icon">{card.icon}</div>
                <div className="formulation-pill-title" style={{ color: card.color }}>
                  {card.title}
                </div>
              </div>
            ))}
          </div>

          {/* Row 2: 3 cards */}
          <div className="formulation-bento-row formulation-bento-row-2">
            {bottomCards.slice(3, 6).map((card, idx) => (
              <div
                key={card.id}
                className={`formulation-bento-pill-card formulation-pill-card-${idx + 4}`}
                style={{ backgroundColor: card.bgColor }}
              >
                <div className="formulation-pill-icon">{card.icon}</div>
                <div className="formulation-pill-title" style={{ color: card.color }}>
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

export default FormulationCapabilities;
