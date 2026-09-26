import React from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import teamImg from './assets/image-1.webp';
import './Diversity.css';

const Diversity = () => {
  const diversityItems = [
    {
      id: 'equal-opportunity',
      title: 'Equal Opportunity Employer',
      tag: 'All roles are open to candidates regardless of gender, caste, religion, or nationality.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M10.6654 14V12.6667C10.6654 11.9594 10.3844 11.2811 9.88432 10.781C9.38422 10.281 8.70594 10 7.9987 10H3.9987C3.29145 10 2.61318 10.281 2.11308 10.781C1.61298 11.2811 1.33203 11.9594 1.33203 12.6667V14" stroke="#003D7A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M5.9987 7.33333C7.47146 7.33333 8.66536 6.13943 8.66536 4.66667C8.66536 3.19391 7.47146 2 5.9987 2C4.52594 2 3.33203 3.19391 3.33203 4.66667C3.33203 6.13943 4.52594 7.33333 5.9987 7.33333Z" stroke="#003D7A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M14.668 13.9993V12.6659C14.6675 12.0751 14.4709 11.5011 14.1089 11.0341C13.7469 10.5672 13.2401 10.2336 12.668 10.0859" stroke="#003D7A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M10.668 2.08594C11.2416 2.2328 11.75 2.5664 12.1131 3.03414C12.4761 3.50188 12.6732 4.07716 12.6732 4.66927C12.6732 5.26138 12.4761 5.83666 12.1131 6.3044C11.75 6.77214 11.2416 7.10574 10.668 7.2526" stroke="#003D7A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
    {
      id: 'gender-diversity',
      title: 'Gender Diversity & Inclusion',
      tag: 'Active programs to increase women representation across manufacturing and leadership roles.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M13.8667 3.46667C13.5186 3.11833 13.1053 2.842 12.6504 2.65349C12.1955 2.46497 11.7079 2.36798 11.2156 2.36798C10.7232 2.36798 10.2356 2.46497 9.7807 2.65349C9.3258 2.842 8.91249 3.11833 8.56445 3.46667L8 4.03113L7.43555 3.46667C6.73238 2.7635 5.77873 2.36838 4.78445 2.36838C3.79017 2.36838 2.83652 2.7635 2.13335 3.46667C1.43018 4.16984 1.03506 5.12349 1.03506 6.11777C1.03506 7.11205 1.43018 8.0657 2.13335 8.76887L8 14.6355L13.8667 8.76887C14.215 8.42083 14.4914 8.00752 14.6799 7.55262C14.8684 7.09772 14.9654 6.61014 14.9654 6.11777C14.9654 5.6254 14.8684 5.13782 14.6799 4.68292C14.4914 4.22802 14.215 3.81471 13.8667 3.46667Z" stroke="#003D7A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
    {
      id: 'safe-workplace',
      title: 'Safe & Respectful Workplace',
      tag: 'Zero tolerance for discrimination, harassment, or unsafe working conditions at any site.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M8 14.6667C8 14.6667 13.3333 12 13.3333 8.66667V3.33333L8 1.33333L2.66667 3.33333V8.66667C2.66667 12 8 14.6667 8 14.6667Z" stroke="#003D7A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
    {
      id: 'ethical-governance',
      title: 'Ethical Governance & Compliance',
      tag: 'Global Code of Conduct governs all employee interactions and business relationships.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M8 9.33333C9.47276 9.33333 10.6667 8.13943 10.6667 6.66667C10.6667 5.19391 9.47276 4 8 4C6.52724 4 5.33333 5.19391 5.33333 6.66667C5.33333 8.13943 6.52724 9.33333 8 9.33333Z" stroke="#003D7A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M5.5 8.5L4 14.6667L8 12.6667L12 14.6667L10.5 8.5" stroke="#003D7A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
    {
      id: 'international-workforce',
      title: 'International Workforce',
      tag: 'Teams spanning India, Europe, and LATAM - bringing diverse perspectives and expertise.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="6.66667" stroke="#003D7A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M1.33398 8H14.6673" stroke="#003D7A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M8 1.33333C9.65685 3.14923 10.6 5.51865 10.6 8C10.6 10.4813 9.65685 12.8508 8 14.6667C6.34315 12.8508 5.4 10.4813 5.4 8C5.4 5.51865 6.34315 3.14923 8 1.33333Z" stroke="#003D7A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
  ];

  return (
    <section className="diversity-section" id="diversity" aria-label="Diversity and Inclusion">
      <div className="diversity-container">
        {/* Section Header */}
        <SecHeading
          title="Built on Respect. Powered by Diversity."
          align="center"
          descAlign="center"
          className="diversity-heading"
        />
        <p className="diversity-subtitle">
          We believe diverse teams build better science. Viyash is committed to creating an environment where every individual is respected, valued, and empowered to contribute their best - regardless of background or identity.
        </p>

        {/* 2-Column Content Layout */}
        <div className="diversity-content-grid">
          {/* Left Side Image */}
          <div
            className="diversity-image-card"
            style={{ backgroundImage: `url(${teamImg})` }}
            role="img"
            aria-label="Viyash diverse scientific team working together in lab"
          />

          {/* Right Side Cards */}
          <div className="diversity-cards-list">
            {diversityItems.map((item) => (
              <div key={item.id} className="diversity-card">
                <div className="diversity-svg-card">
                  {item.icon}
                </div>
                <div className="diversity-card-text">
                  <h4 className="diversity-card-title">{item.title}</h4>
                  <p className="diversity-card-tag">{item.tag}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Diversity;
