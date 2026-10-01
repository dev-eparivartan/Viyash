import React from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './FormulationCapabilities.css';

const FormulationCapabilities = () => {
  const globalReachStats = [
    {
      id: 1,
      value: '4',
      title: 'R&D Centres',
      tag: 'India, Spain, Turkey & Brazil',
      color: '#003D7A',
      iconBg: '#EEF4FF',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#003D7A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <line x1="2" y1="12" x2="22" y2="12"/>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
        </svg>
      ),
    },
    {
      id: 2,
      value: '110+',
      title: 'Scientists',
      tag: 'Formulation research specialists',
      color: '#259AD0',
      iconBg: '#E0F2FE',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#259AD0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      ),
    },
    {
      id: 3,
      value: '110+',
      title: 'Formulations under development',
      tag: 'Including 11+ first-to-file opportunities',
      color: '#0891B2',
      iconBg: '#E0F7FA',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0891B2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 2v7.31L4.69 18.5A2 2 0 0 0 6.41 21h11.18a2 2 0 0 0 1.72-2.5L14 9.31V2"/>
          <line x1="8.5" y1="2" x2="15.5" y2="2"/>
          <line x1="14" y1="9" x2="10" y2="9"/>
        </svg>
      ),
    },
    {
      id: 4,
      value: '35+',
      title: 'ANDAs filed',
      tag: 'US market for human formulations',
      color: '#F8931D',
      iconBg: '#FFF7ED',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F8931D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <polyline points="9 15 11 17 15 13"/>
        </svg>
      ),
    },
  ];

  const approachList = [
    {
      id: 1,
      title: 'Quality by Design (QbD)',
      desc: 'Systematic development process based on sound science and quality risk management principles.',
      color: '#003D7A',
      iconBg: '#EEF4FF',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#003D7A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          <path d="m9 12 2 2 4-4"/>
        </svg>
      ),
    },
    {
      id: 2,
      title: 'Lifecycle management',
      desc: 'Continuous formulation optimization and regulatory lifecycle support from development to commercial supply.',
      color: '#259AD0',
      iconBg: '#E0F2FE',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#259AD0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
        </svg>
      ),
    },
    {
      id: 3,
      title: 'Data integrity & documentation',
      desc: 'Strict adherence to global ALCOA+ data integrity standards across all laboratory procedures and submissions.',
      color: '#0891B2',
      iconBg: '#E0F7FA',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0891B2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="16" y1="13" x2="8" y2="13"/>
          <line x1="16" y1="17" x2="8" y2="17"/>
        </svg>
      ),
    },
    {
      id: 4,
      title: 'Risk-based approach',
      desc: 'Proactive critical quality attribute (CQA) risk assessments and failure mode mitigation strategies.',
      color: '#7C3AED',
      iconBg: '#F5F3FF',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
          <line x1="12" y1="9" x2="12" y2="13"/>
          <line x1="12" y1="17" x2="12.01" y2="17"/>
        </svg>
      ),
    },
    {
      id: 5,
      title: 'Supplier & material quality integration',
      desc: 'End-to-end qualification and rigorous quality surveillance across raw material sources and packaging partners.',
      color: '#F8931D',
      iconBg: '#FFF7ED',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F8931D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
        </svg>
      ),
    },
    {
      id: 6,
      title: 'Sustainability beyond compliance',
      desc: 'Greener formulation methodologies, energy-efficient manufacturing parameters, and reduced environmental impact.',
      color: '#059669',
      iconBg: '#ECFDF5',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
          title="Formulation Technical Capabilities"
          description="Viyash formulation development spans across four R&D centres: India, Spain, Turkey, and Brazil. The work is grounded in Quality by Design — lifecycle management, data integrity, and a risk-based approach carried through supplier and material quality, with products developed for filing across the US, Europe, Canada, Australia, Mexico, Brazil, and Turkey."
          align="center"
          descAlign="center"
          maxWidth={880}
        />

        {/* Global Reach Stats Cards Grid */}
        <div className="formulation-stats-grid">
          {globalReachStats.map((stat) => (
            <div key={stat.id} className="formulation-stat-card">
              {/* 1st Row: Icon + Value in the same row */}
              <div className="formulation-stat-top-row">
                <div className="formulation-stat-icon-box" style={{ background: stat.iconBg }}>
                  {stat.icon}
                </div>
                <div className="formulation-stat-value" style={{ color: stat.color }}>
                  {stat.value}
                </div>
              </div>

              {/* Next Row: Title & Description left aligned */}
              <div className="formulation-stat-content">
                <div className="formulation-stat-title">{stat.title}</div>
                <p className="formulation-stat-tag">{stat.tag}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Subheading for Approach */}
        <h3 className="formulation-subheading">Approach</h3>

        {/* Approach Cards Grid */}
        <div className="formulation-approach-grid">
          {approachList.map((item) => (
            <div key={item.id} className="formulation-approach-card">
              <div className="formulation-approach-icon-box" style={{ background: item.iconBg }}>
                {item.icon}
              </div>
              <div className="formulation-approach-content">
                <h4 className="formulation-approach-title">{item.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FormulationCapabilities;
