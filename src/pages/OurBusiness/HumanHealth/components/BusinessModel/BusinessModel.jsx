import React from 'react';
import SecHeading from '../../../../../components/SecHeading/SecHeading';
import './BusinessModel.css';

const businessModelsData = [
  {
    id: 1,
    title: (
      <>
        CDMO / CMO Contract<br />Manufacturing
      </>
    ),
    subtitle: 'FULL-SERVICE EXECUTION',
    badgeBg: '#EDF4FF',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M10.6504 14.9818H10.6612M14.9837 14.9818H14.9946M6.31706 14.9818H6.32789M0.900391 18.2318C0.900391 18.8064 1.12866 19.3575 1.53499 19.7638C1.94132 20.1702 2.49242 20.3984 3.06706 20.3984H18.2337C18.8084 20.3984 19.3595 20.1702 19.7658 19.7638C20.1721 19.3575 20.4004 18.8064 20.4004 18.2318V6.85677C20.4005 6.7596 20.3745 6.66419 20.325 6.58054C20.2755 6.49689 20.2045 6.42808 20.1193 6.38134C20.0341 6.33459 19.9379 6.31161 19.8408 6.31483C19.7437 6.31804 19.6492 6.34733 19.5673 6.3996L14.7335 9.4806C14.6516 9.53288 14.5571 9.56216 14.46 9.56538C14.3629 9.56859 14.2667 9.54562 14.1815 9.49887C14.0963 9.45212 14.0252 9.38332 13.9758 9.29967C13.9263 9.21602 13.9003 9.12061 13.9004 9.02344V6.85677C13.9005 6.7596 13.8745 6.66419 13.825 6.58054C13.7755 6.49689 13.7045 6.42808 13.6193 6.38134C13.5341 6.33459 13.4379 6.31161 13.3408 6.31483C13.2437 6.31804 13.1492 6.34733 13.0673 6.3996L8.23456 9.4806C8.15263 9.53317 8.05805 9.56268 7.96077 9.56605C7.86348 9.56941 7.76709 9.54649 7.68173 9.49971C7.59636 9.45293 7.52519 9.38401 7.47568 9.30019C7.42617 9.21638 7.40016 9.12078 7.40039 9.02344V3.0651C7.40039 2.49047 7.17212 1.93937 6.76579 1.53304C6.35946 1.12671 5.80836 0.898438 5.23372 0.898438H3.06706C2.49242 0.898438 1.94132 1.12671 1.53499 1.53304C1.12866 1.93937 0.900391 2.49047 0.900391 3.0651V18.2318Z" stroke="#0B4EAE" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    points: [
      'Seamless technology transfer protocols',
      'Analytical method validation & transfer',
      'Tariff-free US manufacturing base at scale',
    ],
  },
  {
    id: 2,
    title: 'Co-Development',
    subtitle: 'SHARED-RISK PARTNERSHIP',
    badgeBg: '#EDF2FF',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 26 26" fill="none">
        <path d="M11.9168 18.4178L14.0836 20.5845C14.2971 20.7979 14.5504 20.9672 14.8293 21.0827C15.1081 21.1981 15.407 21.2576 15.7088 21.2576C16.0106 21.2576 16.3094 21.1981 16.5883 21.0827C16.8671 20.9672 17.1205 20.7979 17.3339 20.5845C17.5473 20.3711 17.7166 20.1178 17.8321 19.8389C17.9476 19.5601 18.007 19.2613 18.007 18.9595C18.007 18.6577 17.9476 18.3589 17.8321 18.08C17.7166 17.8012 17.5473 17.5479 17.3339 17.3345M15.1673 15.1673L17.8759 17.8756C18.3069 18.3066 18.8914 18.5487 19.501 18.5487C20.1105 18.5487 20.6951 18.3066 21.1261 17.8756C21.5571 17.4447 21.7993 16.8601 21.7993 16.2506C21.7993 15.6411 21.5571 15.0566 21.1261 14.6256L16.9224 10.4223C16.313 9.81363 15.4869 9.47177 14.6256 9.47177C13.7643 9.47177 12.9382 9.81363 12.3287 10.4223L11.3753 11.3756C10.9443 11.8066 10.3597 12.0487 9.7502 12.0487C9.14066 12.0487 8.55608 11.8066 8.12507 11.3756C7.69406 10.9446 7.45192 10.3601 7.45192 9.75058C7.45192 9.14109 7.69406 8.55655 8.12507 8.12557L11.1695 5.08139C12.1578 4.09571 13.4467 3.46781 14.8321 3.2971C16.2176 3.12639 17.6203 3.42261 18.8184 4.13888L19.3276 4.44222C19.7889 4.72062 20.3374 4.81718 20.8661 4.71305L22.7512 4.33389M22.751 3.25106L23.8344 15.1678H21.6676M3.24944 3.25106L2.16602 15.1678L9.20825 22.2095C9.63926 22.6405 10.2238 22.8826 10.8334 22.8826C11.4429 22.8826 12.0275 22.6405 12.4585 22.2095C12.8895 21.7785 13.1317 21.194 13.1317 20.5845C13.1317 19.975 12.8895 19.3905 12.4585 18.9595M3.24944 4.3344H11.9168" stroke="#1769E0" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    points: [
      'Profit-sharing arrangements',
      'Structured milestones earn-outs',
      'Collaborative R&D resource allocation',
      'Accelerated market launch timelines',
    ],
  },
  {
    id: 3,
    title: 'Out-Licensing & Supply',
    subtitle: 'GENERIC ANDA PORTFOLIO',
    badgeBg: '#E6F7F8',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 26 26" fill="none">
        <path d="M13.0004 23.8338V12.9998M13.0004 12.9998L3.56422 7.58283M13.0004 12.9998L22.4367 7.58283M17.3339 18.4168L19.5007 20.5836L23.8342 16.25M22.7508 12.0539V8.66612C22.7504 8.28615 22.6501 7.91296 22.46 7.58399C22.2698 7.25502 21.9965 6.98183 21.6674 6.79185L14.0838 2.45826C13.7544 2.26809 13.3808 2.16797 13.0004 2.16797C12.6201 2.16797 12.2464 2.26809 11.917 2.45826L4.33338 6.79185C4.00432 6.98183 3.731 7.25502 3.54085 7.58399C3.35069 7.91296 3.25039 8.28615 3.25 8.66612V17.3333C3.25058 17.7131 3.35097 18.086 3.54112 18.4148C3.73126 18.7436 4.00447 19.0166 4.33338 19.2065L11.917 23.5401C12.2463 23.7304 12.6199 23.8307 13.0003 23.8309C13.3806 23.8311 13.7543 23.7312 14.0838 23.5411L15.5138 22.7253M8.12521 4.62465L17.8724 10.202" stroke="#087DA4" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    points: [
      'Access to high-barrier generic ANDA portfolio',
      'Guaranteed tariff-free US supply security',
      'eCTD regulatory support for global filings',
      'Long-term commercial supply',
    ],
  },
];

const BusinessModel = () => {
  return (
    <section className="business-model-section" aria-label="Flexible Business Models">
      <div className="business-model-container">
        {/* Section Heading */}
        <SecHeading
          title="Flexible Business Models"
          align="center"
          maxWidth={800}
        />

        {/* 3 Business Model Cards Grid */}
        <div className="business-model-grid">
          {businessModelsData.map((item) => (
            <div key={item.id} className="business-model-card">
              {/* Icon Badge */}
              <div
                className="business-model-icon-badge"
                style={{ backgroundColor: item.badgeBg }}
                aria-hidden="true"
              >
                {item.icon}
              </div>

              {/* Card Title */}
              <h3 className="business-model-card-title">
                {item.title}
              </h3>

              {/* Card Subtitle */}
              <div className="business-model-card-subtitle">
                {item.subtitle}
              </div>

              {/* Subtle Divider Line */}
              <div className="business-model-card-divider" />

              {/* Bullet Points List */}
              <ul className="business-model-points-list">
                {item.points.map((point, index) => (
                  <li key={index} className="business-model-point-item">
                    <span className="business-model-bullet" aria-hidden="true">•</span>
                    <span className="business-model-point-text">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessModel;
export { BusinessModel as BussinessModal };
