import React from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './Complexity.css';
import logo1 from './assets/logo-image-1.webp';
import logo2 from './assets/logo-image-2.webp';
import logo3 from './assets/logo-image-3.webp';
import logo4 from './assets/logo-image-4.webp';
import logo5 from './assets/logo-image-5.webp';
import logo6 from './assets/logo-image-6.webp';

const Complexity = () => {
  const card1Items = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      ),
      text: 'Fully backward-integrated value chain',
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      ),
      text: '85%+ backward integration',
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      ),
      text: '1 kg to 1,000 kg batch flexibility',
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
      text: 'Multi-site supply redundancy',
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      ),
      text: 'Dedicated animal health suites',
    },
  ];

  const card2Items = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      ),
      text: 'Critical & hazardous chemistry handling',
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
      text: 'Cytotoxic isolators (OEB 4/5)',
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 3h6v3H9z" />
          <path d="M10 6v13a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V6" />
          <line x1="8" y1="12" x2="16" y2="12" />
        </svg>
      ),
      text: 'Preparative HPLC at scale',
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      ),
      text: 'Continuous flow chemistry',
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 2v7.31L4.75 20.5a2 2 0 0 0 1.7 3h11.1a2 2 0 0 0 1.7-3L14 9.31V2" />
          <line x1="8.5" y1="2" x2="15.5" y2="2" />
          <path d="M7.8 15h8.4" />
        </svg>
      ),
      text: 'Chiral & asymmetric synthesis',
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      ),
      text: 'Polymorph / solid-state engineering',
    },
  ];

  const card3Items = [
    { logo: logo1, text: '10 USFDA approved units', alt: 'USFDA Approved' },
    { logo: logo2, text: 'EU GMP certified facilities', alt: 'EU GMP Certified' },
    { logo: logo3, text: 'WHO GMP approved', alt: 'WHO GMP Approved' },
    { logo: logo4, text: 'PMDA & KFDA filings', alt: 'PMDA & KFDA Filings' },
    { logo: logo5, text: 'COFEPRIS (Mexico) approved', alt: 'COFEPRIS Approved' },
    { logo: logo6, text: 'ANVISA (Brazil) certified', alt: 'ANVISA Certified' },
  ];

  return (
    <section className="complexity-section">
      <div className="complexity-container">
        {/* Section Header */}
        <SecHeading
          title="Built for Complexity"
          description="Viyash has created an Infrastructure and expertise for the most demanding pharmaceutical chemistries."
          align="center"
          descAlign="center"
          maxWidth={750}
          className="complexity-sec-heading"
        />

        {/* 3 Feature Cards Grid */}
        <div className="complexity-grid">
          {/* Card 1 */}
          <div className="complexity-card">
            <div className="card-header">
              <div className="card-header-icon-box">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                  <path d="M17 18h1" />
                  <path d="M12 18h1" />
                  <path d="M7 18h1" />
                </svg>
              </div>
              <h3 className="card-header-title">Diversified &amp; Flexible Network</h3>
            </div>
            <div className="card-body">
              {card1Items.map((item, idx) => (
                <div key={idx} className="card-body-item">
                  <div className="item-icon-wrapper">{item.icon}</div>
                  <span className="item-text">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 2 */}
          <div className="complexity-card">
            <div className="card-header">
              <div className="card-header-icon-box">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 2v7.31L4.75 20.5a2 2 0 0 0 1.7 3h11.1a2 2 0 0 0 1.7-3L14 9.31V2" />
                  <line x1="8.5" y1="2" x2="15.5" y2="2" />
                </svg>
              </div>
              <h3 className="card-header-title">Proven Technical Capabilities</h3>
            </div>
            <div className="card-body">
              {card2Items.map((item, idx) => (
                <div key={idx} className="card-body-item">
                  <div className="item-icon-wrapper">{item.icon}</div>
                  <span className="item-text">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 3 */}
          <div className="complexity-card">
            <div className="card-header">
              <div className="card-header-icon-box">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M18.0552 15.0391L19.8227 24.9861C19.8425 25.1032 19.8261 25.2236 19.7756 25.3311C19.7252 25.4386 19.6431 25.5282 19.5403 25.5878C19.4376 25.6474 19.3191 25.6743 19.2007 25.6647C19.0823 25.6552 18.9696 25.6097 18.8777 25.5344L14.7011 22.3996C14.4994 22.2489 14.2545 22.1675 14.0028 22.1675C13.7511 22.1675 13.5062 22.2489 13.3046 22.3996L9.1209 25.5332C9.02911 25.6084 8.91657 25.6538 8.79831 25.6634C8.68005 25.6729 8.56168 25.6462 8.45901 25.5867C8.35633 25.5273 8.27422 25.4379 8.22364 25.3306C8.17306 25.2233 8.1564 25.1031 8.1759 24.9861L9.94223 15.0391" stroke="white" strokeWidth="2.33333" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M14 16.332C17.866 16.332 21 13.198 21 9.33203C21 5.46604 17.866 2.33203 14 2.33203C10.134 2.33203 7 5.46604 7 9.33203C7 13.198 10.134 16.332 14 16.332Z" stroke="white" strokeWidth="2.33333" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="card-header-title">Global Accreditations</h3>
            </div>
            <div className="card-body">
              {card3Items.map((item, idx) => (
                <div key={idx} className="card-body-item logo-item">
                  <div className="item-logo-wrapper">
                    <img src={item.logo} alt={item.alt} className="accreditation-logo" />
                  </div>
                  <span className="item-text">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Complexity;
