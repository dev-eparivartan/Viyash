import React from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './Capabilities.css';

const capabilitiesList = [
  {
    id: 1,
    title: 'High-Potency Liquid Delivery (Sterile & Injectables)',
    themeColor: '#003D7A',
    iconBg: '#EEF4FF',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m18 2 4 4" />
        <path d="m17 7 3-3" />
        <path d="M19 9 8.7 19.3c-.4.4-1 .4-1.4 0l-2.6-2.6c-.4-.4-.4-1 0-1.4L15 5" />
        <path d="m9 11 4 4" />
        <path d="m5 19-3 3" />
        <path d="m14 4 6 6" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'High-Volume Farm Administrations (Orals & Soluble Powders)',
    themeColor: '#00A651',
    iconBg: '#EDFAF3',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M10 2v7.31L4.69 18.5A2 2 0 0 0 6.41 21h11.18a2 2 0 0 0 1.72-2.5L14 9.31V2" />
        <line x1="8.5" y1="2" x2="15.5" y2="2" />
        <line x1="14" y1="9" x2="10" y2="9" />
        <circle cx="10" cy="15" r="1" fill="currentColor" />
        <circle cx="14" cy="17" r="1" fill="currentColor" />
        <circle cx="11" cy="18" r="0.8" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Specialized Companion products (Ectoparasitic, Topicals & Companion Orals)',
    themeColor: '#7C3AED',
    iconBg: '#F5F3FF',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="16" r="3" />
        <circle cx="6.5" cy="11.5" r="2" />
        <circle cx="17.5" cy="11.5" r="2" />
        <circle cx="9.5" cy="6.5" r="1.8" />
        <circle cx="14.5" cy="6.5" r="1.8" />
      </svg>
    ),
  },
  {
    id: 4,
    title: 'Anaesthetic & Pain Management range',
    themeColor: '#D97706',
    iconBg: '#FEF3C7',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    id: 5,
    title: 'Dermatology & Parasiticides range',
    themeColor: '#0891B2',
    iconBg: '#ECFEFF',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M12 8a3 3 0 0 1 3 3c0 2-3 5-3 5s-3-3-3-5a3 3 0 0 1 3-3z" />
      </svg>
    ),
  },
];

const Capabilities = () => {
  return (
    <section className="animal-capabilities-section" aria-label="Animal Health Capabilities">
      <div className="animal-capabilities-container">
        {/* Title using SecHeading */}
        <SecHeading
          title="Capabilities & redo the Global Market presence"
          align="center"
          maxWidth={900}
        />

        {/* 5 Capabilities Cards Grid */}
        <div className="animal-capabilities-grid">
          {capabilitiesList.map((card) => (
            <article key={card.id} className="animal-capability-card">
              <div
                className="animal-capability-icon-badge"
                style={{ backgroundColor: card.iconBg, color: card.themeColor }}
                aria-hidden="true"
              >
                {card.icon}
              </div>
              <h3 className="animal-capability-title">{card.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
