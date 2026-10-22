import React from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './Values.css';

const valuesData = [
  // Row 1: Integrity & Collaboration
  {
    id: 'integrity',
    row: 1,
    title: 'Integrity',
    icon: (
      <svg
        viewBox="0 0 44 44"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22 5 C 22 5, 11 8.5, 11 12 V 23 C 11 31.5 16 37.5 22 40 C 28 37.5 33 31.5 33 23 V 12 C 33 8.5, 22 5, 22 5 Z" />
        <path d="M22 17 V 27" />
        <path d="M17 22 H 27" />
      </svg>
    ),
    bgColor: '#FAF2F8',
    borderColor: '#F3D2EB',
    textColor: '#581C87',
    iconColor: '#581C87',
  },
  {
    id: 'collaboration',
    row: 1,
    title: 'Collaboration',
    icon: (
      <svg
        viewBox="0 0 44 44"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="22" r="4.5" />
        <circle cx="32" cy="12" r="4.5" />
        <circle cx="32" cy="32" r="4.5" />
        <path d="M16 20 L 28 14" />
        <path d="M16 24 L 28 30" />
      </svg>
    ),
    bgColor: '#EFF6FF',
    borderColor: '#BFDBFE',
    textColor: '#1D4ED8',
    iconColor: '#1D4ED8',
  },
  // Row 2: Continuous improvement, Accountability, Adaptability
  {
    id: 'continuous-improvement',
    row: 2,
    title: 'Continuous\nimprovement',
    icon: (
      <svg
        viewBox="0 0 44 44"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <g transform="rotate(45 22 22)">
          <line x1="15.5" y1="9" x2="28.5" y2="9" />
          <path d="M17.5 9 V 28 A 4.5 4.5 0 0 0 26.5 28 V 9" />
          <line x1="17.5" y1="21" x2="26.5" y2="21" />
        </g>
      </svg>
    ),
    bgColor: '#F0FDF4',
    borderColor: '#BBF7D0',
    textColor: '#15803D',
    iconColor: '#15803D',
  },
  {
    id: 'accountability',
    row: 2,
    title: 'Accountability',
    icon: (
      <svg
        viewBox="0 0 44 44"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="10" y="8" width="24" height="30" rx="3.5" />
        <path d="M16 8 V 5 C 16 4.2 16.7 3.5 17.5 3.5 H 26.5 C 27.3 3.5 28 4.2 28 5 V 8" />
        <line x1="16" y1="17" x2="28" y2="17" />
        <line x1="16" y1="23" x2="28" y2="23" />
        <line x1="16" y1="29" x2="24" y2="29" />
      </svg>
    ),
    bgColor: '#FEFCE8',
    borderColor: '#FEF08A',
    textColor: '#854D0E',
    iconColor: '#854D0E',
  },
  {
    id: 'adaptability',
    row: 2,
    title: 'Adaptability',
    icon: (
      <svg
        viewBox="0 0 44 44"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M15 10 C 15 17, 20 22, 22 22 C 24 22, 29 27, 29 34" />
        <path d="M29 10 C 29 17, 24 22, 22 22 C 20 22, 15 27, 15 34" />
        <line x1="15" y1="10" x2="29" y2="10" />
        <line x1="16.5" y1="15" x2="27.5" y2="15" />
        <line x1="16.5" y1="29" x2="27.5" y2="29" />
        <line x1="15" y1="34" x2="29" y2="34" />
      </svg>
    ),
    bgColor: '#FFF1F2',
    borderColor: '#FECDD3',
    textColor: '#BE123C',
    iconColor: '#BE123C',
  },
];

const ValueHexCard = ({ item }) => {
  return (
    <div
      className={`values-hex-card values-hex-${item.id}`}
      id={`value-hex-${item.id}`}
    >
      {/* Crisp vector pointy-topped hexagon frame with subtle colored border */}
      <svg
        className="values-hex-shape"
        viewBox="0 0 240 278"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <polygon
          points="120,2 238,70 238,208 120,276 2,208 2,70"
          fill={item.bgColor}
          stroke={item.borderColor}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>

      {/* Hexagon Content */}
      <div className="values-hex-content">
        <div className="values-hex-icon" style={{ color: item.iconColor }}>
          {item.icon}
        </div>
        <h3
          className="values-hex-title"
          style={{ color: item.textColor }}
        >
          {item.title}
        </h3>
      </div>
    </div>
  );
};

const Values = ({ heading = 'Our Values' }) => {
  const row1 = valuesData.filter((item) => item.row === 1);
  const row2 = valuesData.filter((item) => item.row === 2);

  return (
    <section className="values-section" aria-label="Our Values">
      <div className="values-structure">
        {/* Section Heading */}
        <div className="values-header">
          <SecHeading title={heading} />
        </div>

        {/* Honeycomb Container */}
        <div className="values-honeycomb-wrapper">
          <div className="values-honeycomb">
            {/* Row 1: Integrity & Collaboration */}
            <div className="values-hex-row values-hex-row-1">
              {row1.map((item) => (
                <ValueHexCard key={item.id} item={item} />
              ))}
            </div>

            {/* Row 2: Continuous improvement, Accountability, Adaptability */}
            <div className="values-hex-row values-hex-row-2">
              {row2.map((item) => (
                <ValueHexCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Values;
