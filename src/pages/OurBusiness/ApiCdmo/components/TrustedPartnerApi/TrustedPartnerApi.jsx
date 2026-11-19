import React from 'react';
import SecHeading from '../../../../../components/SecHeading/SecHeading';
import './TrustedPartnerApi.css';

const statCardsData = [
  {
    id: 1,
    value: '110+',
    title: 'Commercial APIs',
    subMetric: {
      value: '30+',
      label: 'APIs under development',
    },
    tag: 'Presence in 150+ Countries',
    color: '#0070E0',
    cardBg: 'linear-gradient(135deg, #FFFFFF 50%, #EFF6FF 100%)',
    borderColor: '#DBEAFE',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="19" viewBox="0 0 15 19" fill="none">
        <rect x="0.832031" y="0.833984" width="13.3341" height="16.6667" stroke="#0070E0" strokeWidth="1.66667" strokeLinejoin="round" />
        <path d="M4.41797 11.25H10.5817" stroke="#0070E0" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5.55469 2.22266H9.4438" stroke="#0070E0" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 2,
    value: '10',
    title: 'Global Regulatory Approved Facilities',
    tag: 'USFDA, EU GMP, WHO-GMP',
    color: '#9333EA',
    cardBg: 'linear-gradient(135deg, #FFFFFF 50%, #FAF5FF 100%)',
    borderColor: '#EDE9FE',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="19" viewBox="0 0 15 19" fill="none">
        <rect x="0.832031" y="0.833984" width="13.3333" height="16.6695" stroke="#9333EA" strokeWidth="1.66667" strokeLinejoin="round" />
        <path d="M5.83203 9.16842L6.94314 10.5575L9.16536 7.7793" stroke="#9333EA" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 3,
    value: '250+',
    title: 'Global Customers',
    tag: 'Across regulated markets',
    color: '#0284C7',
    cardBg: 'linear-gradient(135deg, #FFFFFF 50%, #F0FDFA 100%)',
    borderColor: '#CCFBF1',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19" fill="none">
        <g clipPath="url(#clip0_1556_7613_stat)">
          <path d="M15.7917 11.25H12.6389C12.2705 11.25 11.9173 11.3963 11.6568 11.6568C11.3963 11.9173 11.25 12.2705 11.25 12.6389V15.7917" stroke="#0284C7" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5.69141 3.1543V4.30707C5.69141 4.85961 5.9109 5.38951 6.3016 5.78021C6.6923 6.17091 7.22221 6.39041 7.77474 6.39041C8.1431 6.39041 8.49636 6.53674 8.75683 6.7972C9.0173 7.05767 9.16363 7.41094 9.16363 7.7793C9.16363 8.54319 9.78863 9.16819 10.5525 9.16819C10.9209 9.16819 11.2741 9.02186 11.5346 8.76139C11.7951 8.50092 11.9414 8.14765 11.9414 7.7793C11.9414 7.01541 12.5664 6.39041 13.3303 6.39041H15.5317" stroke="#0284C7" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8.46918 16.0768V13.3338C8.46918 12.9654 8.32285 12.6121 8.06239 12.3517C7.80192 12.0912 7.44865 11.9449 7.08029 11.9449C6.71194 11.9449 6.35867 11.7985 6.0982 11.5381C5.83774 11.2776 5.69141 10.9243 5.69141 10.556V9.86154C5.69141 9.49319 5.54508 9.13992 5.28461 8.87945C5.02414 8.61899 4.67087 8.47266 4.30252 8.47266H2.25391" stroke="#0284C7" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <rect x="0.832031" y="0.833984" width="16.6667" height="16.6667" rx="8.33333" stroke="#0284C7" strokeWidth="1.66667" strokeLinejoin="round" />
        <defs>
          <clipPath id="clip0_1556_7613_stat">
            <rect x="0.832031" y="0.833984" width="16.6667" height="16.6667" rx="8.33333" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    id: 4,
    value: '100 Liter - 15 KL',
    isLongValue: true,
    title: 'Multi-scale reactor capabilities',
    tag: null,
    color: '#16A34A',
    cardBg: 'linear-gradient(135deg, #FFFFFF 50%, #F0FDF4 100%)',
    borderColor: '#DCFCE7',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M18.3346 5.83398L11.2513 12.9173L7.08464 8.75065L1.66797 14.1673" stroke="#16A34A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13.332 5.83398H18.332V10.834" stroke="#16A34A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const TrustedPartnerApi = () => {
  return (
    <section className="trusted-partner-section">
      <div className="trusted-partner-container">
        {/* Section Heading */}
        <SecHeading
          title="Trusted Partner for Complex and Niche APIs"
          align="center"
          descAlign="center"
          maxWidth={760}
        >
          <span className="heading-p1">
            Viyash supply a broad portfolio of active pharmaceutical ingredients and intermediates to customers worldwide - with all requisite regulatory approvals across both human and animal health.
          </span>
          <br /><br />
          <span className="heading-p2">
            We have also backward integrated our in-house facilities to manufacture key intermediates, enabling greater control over quality, supply reliability, and cost efficiencies.
          </span>
        </SecHeading>

        {/* 4 Stat Cards */}
        <div className="stat-cards-grid">
          {statCardsData.map((card) => (
            <div
              key={card.id}
              className={`stat-card stat-card--${card.id}`}
              style={{
                background: card.cardBg,
                borderColor: card.borderColor,
              }}
            >
              {/* Top Row: Value on left, Icon on right */}
              <div className="stat-card-header">
                <div
                  className={`stat-card-value ${card.isLongValue ? 'stat-card-value--long' : ''}`}
                  style={{ color: card.color }}
                >
                  {card.value}
                </div>
                <div
                  className="stat-card-svg-box"
                  style={{ color: card.color }}
                  aria-hidden="true"
                >
                  {card.icon}
                </div>
              </div>

              {/* Card Body: Title, Optional Sub-metric, Bullet Tag */}
              <div className="stat-card-body">
                <h4 className="stat-card-title">{card.title}</h4>
                {card.subMetric && (
                  <div className="stat-card-submetric">
                    <span className="stat-card-submetric-val" style={{ color: card.color }}>
                      {card.subMetric.value}
                    </span>
                    <span className="stat-card-submetric-lbl">
                      {card.subMetric.label}
                    </span>
                  </div>
                )}
                {card.tag && (
                  <div className="stat-card-tag-row">
                    <span className="stat-card-bullet" style={{ color: card.color }} aria-hidden="true">
                      <svg width="6" height="7" viewBox="0 0 6 7" fill="currentColor">
                        <path d="M0.5 0.5L5.5 3.5L0.5 6.5V0.5Z" />
                      </svg>
                    </span>
                    <span className="stat-card-tag-text">{card.tag}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedPartnerApi;
