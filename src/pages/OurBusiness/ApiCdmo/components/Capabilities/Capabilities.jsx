import React, { useState } from 'react';
import SecHeading from '../../../../../components/SecHeading/SecHeading';
import pdfHuman from './assets/Viyash_Human_API_Portfolio.pdf';
import pdfAnimal from './assets/Viyash_Animal_API_Alivira.pdf';
import pdfIntermediate from './assets/Viyash_Intermediates_Portfolio.pdf';
import './Capabilities.css';

// Hexagonal Icon Badge Component
const HexBadge = ({ children }) => (
  <div className="capabilities-hex-badge">
    <svg
      className="hex-badge-bg hex-badge-bg-default"
      viewBox="0 0 54 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <polygon
        points="27,2 51,15 51,45 27,58 3,45 3,15"
        fill="url(#hexGrad)"
      />
      <defs>
        <linearGradient id="hexGrad" x1="19" y1="0" x2="46" y2="66" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0B3D91"/>
          <stop offset="1" stopColor="#1D5BC4"/>
        </linearGradient>
      </defs>
    </svg>
    <svg
      className="hex-badge-bg hex-badge-bg-hover"
      viewBox="0 0 54 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <polygon
        points="27,2 51,15 51,45 27,58 3,45 3,15"
        fill="#FFFFFF"
      />
    </svg>
    <div className="hex-badge-icon">{children}</div>
  </div>
);

// Hex pattern watermark SVG
const HexWatermark = () => (
  <svg
    className="cap-card-molecule"
    xmlns="http://www.w3.org/2000/svg"
    width="156" height="81"
    viewBox="0 0 156 81"
    fill="none"
    aria-hidden="true"
  >
    <mask id="wm_s0" fill="white">
      <path d="M114.618 12.424L134.452 18.5339L138.852 38.5188L123.419 52.3939L103.585 46.2841L99.1845 26.2991L114.618 12.424Z"/>
    </mask>
    <path d="M114.618 12.424L134.452 18.5339L138.852 38.5188L123.419 52.3939L103.585 46.2841L99.1845 26.2991L114.618 12.424Z" strokeWidth="1.20374" stroke="url(#wm_g0)" mask="url(#wm_s0)"/>

    <mask id="wm_s1" fill="white">
      <path d="M102.731 50.7873L122.565 56.8972L126.966 76.8821L111.532 90.7572L91.6981 84.6474L87.2978 64.6624L102.731 50.7873Z"/>
    </mask>
    <path d="M102.731 50.7873L122.565 56.8972L126.966 76.8821L111.532 90.7572L91.6981 84.6474L87.2978 64.6624L102.731 50.7873Z" strokeWidth="1.20374" stroke="url(#wm_g1)" mask="url(#wm_s1)"/>

    <mask id="wm_s2" fill="white">
      <path d="M63.9346 59.3303L83.7685 65.4401L88.1688 85.4251L72.7352 99.3002L52.9012 93.1903L48.5009 73.2054L63.9346 59.3303Z"/>
    </mask>
    <path d="M63.9346 59.3303L83.7685 65.4401L88.1688 85.4251L72.7352 99.3002L52.9012 93.1903L48.5009 73.2054L63.9346 59.3303Z" strokeWidth="1.20374" stroke="url(#wm_g2)" mask="url(#wm_s2)"/>

    <mask id="wm_s3" fill="white">
      <path d="M25.1416 67.8713L44.9755 73.9812L49.3758 93.9661L33.9422 107.841L14.1083 101.731L9.70796 81.7464L25.1416 67.8713Z"/>
    </mask>
    <path d="M25.1416 67.8713L44.9755 73.9812L49.3758 93.9661L33.9422 107.841L14.1083 101.731L9.70796 81.7464L25.1416 67.8713Z" strokeWidth="1.20374" stroke="url(#wm_g3)" mask="url(#wm_s3)"/>

    <mask id="wm_s4" fill="white">
      <path d="M153.415 3.88301L173.249 9.99288L177.649 29.9778L162.216 43.8529L142.382 37.7431L137.981 17.7581L153.415 3.88301Z"/>
    </mask>
    <path d="M153.415 3.88301L173.249 9.99288L177.649 29.9778L162.216 43.8529L142.382 37.7431L137.981 17.7581L153.415 3.88301Z" strokeWidth="1.20374" stroke="url(#wm_g4)" mask="url(#wm_s4)"/>

    <mask id="wm_s5" fill="white">
      <path d="M75.8252 20.967L95.6591 27.0769L100.059 47.0618L84.6258 60.9369L64.7918 54.827L60.3916 34.8421L75.8252 20.967Z"/>
    </mask>
    <path d="M75.8252 20.967L95.6591 27.0769L100.059 47.0618L84.6258 60.9369L64.7918 54.827L60.3916 34.8421L75.8252 20.967Z" strokeWidth="1.20374" stroke="url(#wm_g5)" mask="url(#wm_s5)"/>

    <mask id="wm_s6" fill="white">
      <path d="M37.0322 29.51L56.8662 35.6198L61.2664 55.6048L45.8328 69.4799L25.9989 63.37L21.5986 43.3851L37.0322 29.51Z"/>
    </mask>
    <path d="M37.0322 29.51L56.8662 35.6198L61.2664 55.6048L45.8328 69.4799L25.9989 63.37L21.5986 43.3851L37.0322 29.51Z" strokeWidth="1.20374" stroke="url(#wm_g6)" mask="url(#wm_s6)"/>

    <defs>
      <linearGradient id="wm_g0" x1="114.618" y1="12.424" x2="123.419" y2="52.3939" gradientUnits="userSpaceOnUse">
        <stop stopColor="#003D7A"/><stop offset="1" stopColor="#0071ED"/>
      </linearGradient>
      <linearGradient id="wm_g1" x1="102.731" y1="50.7873" x2="111.532" y2="90.7572" gradientUnits="userSpaceOnUse">
        <stop stopColor="#003D7A"/><stop offset="1" stopColor="#0071ED"/>
      </linearGradient>
      <linearGradient id="wm_g2" x1="63.9346" y1="59.3303" x2="72.7352" y2="99.3002" gradientUnits="userSpaceOnUse">
        <stop stopColor="#003D7A"/><stop offset="1" stopColor="#0071ED"/>
      </linearGradient>
      <linearGradient id="wm_g3" x1="25.1416" y1="67.8713" x2="33.9422" y2="107.841" gradientUnits="userSpaceOnUse">
        <stop stopColor="#003D7A"/><stop offset="1" stopColor="#0071ED"/>
      </linearGradient>
      <linearGradient id="wm_g4" x1="153.415" y1="3.88301" x2="162.216" y2="43.8529" gradientUnits="userSpaceOnUse">
        <stop stopColor="#003D7A"/><stop offset="1" stopColor="#0071ED"/>
      </linearGradient>
      <linearGradient id="wm_g5" x1="75.8252" y1="20.967" x2="84.6258" y2="60.9369" gradientUnits="userSpaceOnUse">
        <stop stopColor="#003D7A"/><stop offset="1" stopColor="#0071ED"/>
      </linearGradient>
      <linearGradient id="wm_g6" x1="37.0322" y1="29.51" x2="45.8328" y2="69.4799" gradientUnits="userSpaceOnUse">
        <stop stopColor="#003D7A"/><stop offset="1" stopColor="#0071ED"/>
      </linearGradient>
    </defs>
  </svg>
);

const cards = [
  {
    id: 1,
    icon: (
      // Bar chart / facilities icon
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 30 30" fill="none">
        <path d="M3.75 26.25V13.75L11.25 18.75V13.75L18.75 18.75V5H23.75V26.25H3.75Z"
          strokeWidth="2.125" strokeLinecap="round" strokeLinejoin="round" stroke="white"/>
      </svg>
    ),
    value: '11+',
    title: 'Facilities',
    desc: 'Manufacturing at scale',
  },
  {
    id: 2,
    icon: (
      // Flask / domain expertise icon
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 30 30" fill="none">
        <path d="M11.2481 3.75H12.4981M12.4981 3.75H17.4981M12.4981 3.75V11.25L5.62309 23.75C5.47357 24.0333 5.3991 24.3501 5.40679 24.6703C5.41448 24.9905 5.50407 25.3034 5.66701 25.5792C5.82996 25.8549 6.06083 26.0843 6.33761 26.2455C6.61438 26.4067 6.92784 26.4943 7.24809 26.5H22.7481C23.0683 26.4943 23.3818 26.4067 23.6586 26.2455C23.9354 26.0843 24.1662 25.8549 24.3292 25.5792C24.4921 25.3034 24.5817 24.9905 24.5894 24.6703C24.5971 24.3501 24.5226 24.0333 24.3731 23.75L17.4981 11.25V3.75M17.4981 3.75H18.7481M9.37309 18.75H20.6231"
          strokeWidth="2.125" strokeLinecap="round" strokeLinejoin="round" stroke="white"/>
      </svg>
    ),
    value: null,
    title: 'Domain expertise',
    desc: 'Complex chemistry, chiral chemistry, critical reactions',
  },
  {
    id: 3,
    icon: (
      // Chain link / backward integration icon
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
        stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
      </svg>
    ),
    value: null,
    title: 'Backward integration',
    desc: 'In-house intermediates for supply reliability',
  },
  {
    id: 4,
    icon: (
      // Shield / technical expertise icon
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 30 30" fill="none">
        <path d="M15 3.75L25 7.5V15C25 21.25 20.625 25 15 26.25C9.375 25 5 21.25 5 15V7.5L15 3.75Z"
          strokeWidth="2.125" strokeLinecap="round" strokeLinejoin="round" stroke="white"/>
        <path d="M10.625 15L13.75 18.125L19.375 12.5"
          strokeWidth="2.125" strokeLinecap="round" strokeLinejoin="round" stroke="white"/>
      </svg>
    ),
    value: null,
    title: 'Technical expertise',
    desc: 'Tech transfer teams handling high-potent cytotoxic products',
  },
];

const Capabilities = () => {
  const [activeTab, setActiveTab] = useState('human-health');

  const tabs = [
    {
      id: 'human-health',
      label: 'Human Health',
      pdf: pdfHuman,
      icon: (
        // Person / Patient cross / health icon
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
        </svg>
      ),
    },
    {
      id: 'animal-health',
      label: 'Animal Health',
      pdf: pdfAnimal,
      icon: (
        // Paw print / animal health icon
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="4" r="2"/>
          <circle cx="18" cy="8" r="2"/>
          <circle cx="20" cy="16" r="2"/>
          <path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.83A3.5 3.5 0 0 1 5.5 10Z"/>
        </svg>
      ),
    },
    {
      id: 'intermediate',
      label: 'Intermediate',
      pdf: pdfIntermediate,
      icon: (
        // Molecular bond / chemical flask / reaction icon
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 18h12"/>
          <path d="M10 2v7.31L4.69 18.5A2 2 0 0 0 6.4 21.5h11.2a2 2 0 0 0 1.71-3L14 9.31V2"/>
          <line x1="8.5" y1="2" x2="15.5" y2="2"/>
        </svg>
      ),
    },
  ];

  return (
    <section className="capabilities-section" aria-label="Capabilities That Set Us Apart">
      <div className="capabilities-container">
        <SecHeading
          title="Capabilities that set us apart"
          description="The manufacturing scale, chemistry depth, and technical expertise behind every batch"
          align="center"
          descAlign="center"
          maxWidth={760}
        />

        <div className="capabilities-cards-row">
          {cards.map((card) => (
            <div key={card.id} className="capabilities-cap-card">
              {/* Hex icon */}
              <HexBadge>{card.icon}</HexBadge>

              {/* Title row — value highlighted in orange if present */}
              <div className="cap-card-title-row">
                {card.value && (
                  <span className="cap-card-value">{card.value}&nbsp;</span>
                )}
                <span className="cap-card-title">{card.title}</span>
              </div>

              {/* Description */}
              <p className="cap-card-desc">{card.desc}</p>

              {/* Hex watermark */}
              <HexWatermark />
            </div>
          ))}
        </div>

        {/* ─── Bottom Tabs: Human Health, Animal Health, Intermediate (Opens PDF) ─── */}
        <div className="capabilities-bottom-tabs-wrapper">
          <div className="capabilities-bottom-tabs" role="tablist" aria-label="Business segments">
            {tabs.map((tab) => (
              <a
                key={tab.id}
                href={tab.pdf}
                target="_blank"
                rel="noopener noreferrer"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`capabilities-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="tab-icon">{tab.icon}</span>
                <span className="tab-label">{tab.label}</span>
                <svg
                  className="tab-external-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
