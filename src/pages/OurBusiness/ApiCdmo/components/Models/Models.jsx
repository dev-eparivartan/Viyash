import React from 'react';
import SecHeading from '../../../../../components/SecHeading/SecHeading';
import './Models.css';

const modelsData = [
  {
    id: 1,
    title: 'Full CDMO Partnership',
    tag: 'Ideal for: Virtual pharma, biotech, innovators',
    description:
      'End-to-end engagement covering development, scale-up, regulatory filing and long-term commercial supply - a single-partner solution.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M12.832 19.8327L15.1654 22.166C15.3952 22.3958 15.668 22.5781 15.9683 22.7025C16.2685 22.8269 16.5904 22.8909 16.9154 22.8909C17.2404 22.8909 17.5622 22.8269 17.8625 22.7025C18.1627 22.5781 18.4356 22.3958 18.6654 22.166C18.8952 21.9362 19.0775 21.6634 19.2018 21.3631C19.3262 21.0628 19.3902 20.741 19.3902 20.416C19.3902 20.091 19.3262 19.7692 19.2018 19.4689C19.0775 19.1687 18.8952 18.8958 18.6654 18.666" stroke="white" strokeWidth="2.33333" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16.3316 16.3339L19.2483 19.2506C19.7124 19.7147 20.3419 19.9755 20.9983 19.9755C21.6547 19.9755 22.2842 19.7147 22.7483 19.2506C23.2124 18.7865 23.4732 18.157 23.4732 17.5006C23.4732 16.8442 23.2124 16.2147 22.7483 15.7506L18.2216 11.2239C17.5654 10.5685 16.6758 10.2003 15.7483 10.2003C14.8208 10.2003 13.9312 10.5685 13.275 11.2239L12.2483 12.2506C11.7842 12.7147 11.1547 12.9755 10.4983 12.9755C9.84193 12.9755 9.21244 12.7147 8.74831 12.2506C8.28418 11.7865 8.02344 11.157 8.02344 10.5006C8.02344 9.84421 8.28418 9.21472 8.74831 8.75059L12.0266 5.47225C13.0909 4.41076 14.4789 3.73456 15.9707 3.55072C17.4626 3.36688 18.9732 3.68589 20.2633 4.45725L20.8116 4.78392C21.3084 5.08374 21.899 5.18772 22.4683 5.07559L24.4983 4.66725" stroke="white" strokeWidth="2.33333" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M24.4987 3.5L25.6654 16.3333H23.332" stroke="white" strokeWidth="2.33333" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3.4987 3.5L2.33203 16.3333L9.91536 23.9167C10.3795 24.3808 11.009 24.6415 11.6654 24.6415C12.3217 24.6415 12.9512 24.3808 13.4154 23.9167C13.8795 23.4525 14.1402 22.823 14.1402 22.1667C14.1402 21.5103 13.8795 20.8808 13.4154 20.4167" stroke="white" strokeWidth="2.33333" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3.5 4.66602H12.8333" stroke="white" strokeWidth="2.33333" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    points: [
      'Dedicated project management team',
      'Seamless dev-to-commercial transition',
      'Single point of contact, integrated timeline',
      'Flexible capacity reservation arrangements',
      'Joint steering committee governance',
    ],
  },
  {
    id: 2,
    title: 'API Supply Partnership',
    tag: 'Ideal for: Generic pharma companies, distributors',
    description:
      'Reliable, long-term API supply for generic pharmaceutical companies - backed by our 10 USFDA-approved API manufacturing sites.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 3.5L23.3333 8.16667V19.8333L14 24.5L4.66667 19.8333V8.16667L14 3.5Z" stroke="white" strokeWidth="2.33333" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4.66667 8.16602L14 12.8327L23.3333 8.16602" stroke="white" strokeWidth="2.33333" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 12.834V24.5007" stroke="white" strokeWidth="2.33333" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    points: [
      '48 USDMFs available for immediate engagement',
      '26 CEPs for European market access',
      'Dual-site supply continuity options',
      'Backward integration guarantee',
      'Competitive pricing through in-house intermediates',
    ],
  },
  {
    id: 3,
    title: 'Co-Development Programme',
    tag: 'Ideal for: Early-stage pharma, university spin-outs',
    description:
      'Collaborative R&D partnerships where Viyash co-invests in development costs in exchange for preferential commercial supply terms.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M18.6667 24.5V22.1667C18.6667 20.929 18.175 19.742 17.2998 18.8668C16.4247 17.9917 15.2377 17.5 14 17.5H7C5.76232 17.5 4.57534 17.9917 3.70017 18.8668C2.825 19.742 2.33333 20.929 2.33333 22.1667V24.5" stroke="white" strokeWidth="2.33333" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10.5 12.8333C13.0773 12.8333 15.1667 10.744 15.1667 8.16667C15.1667 5.58934 13.0773 3.5 10.5 3.5C7.92267 3.5 5.83333 5.58934 5.83333 8.16667C5.83333 10.744 7.92267 12.8333 10.5 12.8333Z" stroke="white" strokeWidth="2.33333" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M25.6667 24.5007V22.1673C25.6659 21.1215 25.317 20.108 24.6738 19.2842C24.0306 18.4604 23.1317 17.8767 22.1167 17.624" stroke="white" strokeWidth="2.33333" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18.6667 3.62402C19.6841 3.87515 20.5857 4.45828 21.2307 5.28254C21.8757 6.10681 22.2255 7.12165 22.2255 8.16819C22.2255 9.21473 21.8757 10.2296 21.2307 11.0538C20.5857 11.8781 19.6841 12.4612 18.6667 12.7124" stroke="white" strokeWidth="2.33333" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    points: [
      'Shared development investment model',
      'Risk-share milestones and royalty structures',
      'IP co-ownership or licensing options',
      'Early-stage compound evaluation support',
      'Joint regulatory strategy planning',
    ],
  },
  {
    id: 4,
    title: 'Technology Licensing',
    tag: 'Ideal for: Established generic, specialty pharma',
    description:
      "Licence Viyash's proprietary processes, analytical methods, or crystal form patents to accelerate your own development programmes.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M2.33333 7.00065C2.33333 5.71398 3.37999 4.66732 4.66666 4.66732H11.6667C12.9533 4.66732 14 5.71398 14 7.00065V23.334C14 22.3673 12.9533 21.0007 11.6667 21.0007H4.66666C3.37999 21.0007 2.33333 22.3673 2.33333 23.334V7.00065Z" stroke="white" strokeWidth="2.33333" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M25.6667 7.00065C25.6667 5.71398 24.62 4.66732 23.3333 4.66732H16.3333C15.0467 4.66732 14 5.71398 14 7.00065V23.334C14 22.3673 15.0467 21.0007 16.3333 21.0007H23.3333C24.62 21.0007 25.6667 22.3673 25.6667 23.334V7.00065Z" stroke="white" strokeWidth="2.33333" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    points: [
      '55+ granted patents available for licensing',
      'Process know-how transfer packages',
      'Analytical method licensing & training',
      'Crystal form / polymorph IP packages',
      'Ongoing technical support included',
    ],
  },
];

const Models = () => {
  return (
    <section className="models-section">
      <div className="models-container">
        {/* Section Heading */}
        <SecHeading
          title="Partnering Models"
          description="With a deeply integrated development-to-commercial platform, Viyash eliminates the hand-off risk inherent to fragmented CDMO partnerships. We can be your One partner – from first synthesis to commercial supply."
          align="center"
          descAlign="center"
          maxWidth={820}
        />

        {/* 4 Models Cards Grid */}
        <div className="models-grid">
          {modelsData.map((item) => (
            <div key={item.id} className="model-card">
              {/* Top Blue Part */}
              <div className="model-card-blue-header">
                <div className="model-card-svg-box">{item.icon}</div>
                <h3 className="model-card-title">{item.title}</h3>
                <div className="model-card-tag">{item.tag}</div>
              </div>

              {/* Bottom White Part */}
              <div className="model-card-white-body">
                <p className="model-card-desc">{item.description}</p>
                <ul className="model-card-points">
                  {item.points.map((pt, index) => (
                    <li key={index} className="model-card-point-item">
                      <span className="bullet-dot">•</span>
                      <span className="point-text">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Models;
