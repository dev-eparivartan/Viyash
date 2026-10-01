import React from 'react';
import SecHeading from '../../../../../components/SecHeading/SecHeading';
import './Capabilities.css';

const capabilitiesCards = [
  {
    id: 1,
    tag: '',
    title: 'United States Operations',
    description: 'USFDA approved facility with 1.2 bn+ solid dosages capacity',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="22" viewBox="0 0 24 22" fill="none">
        <path d="M9.56775 10.6484H13.9014M9.56775 6.3151H13.9014M13.9014 20.3984V17.1484C13.9014 16.5738 13.6731 16.0227 13.2668 15.6164C12.8604 15.21 12.3093 14.9818 11.7346 14.9818C11.1599 14.9818 10.6088 15.21 10.2024 15.6164C9.79604 16.0227 9.56775 16.5738 9.56775 17.1484V20.3984M5.23407 8.48177H3.06723C2.49255 8.48177 1.9414 8.71004 1.53504 9.11637C1.12868 9.5227 0.900391 10.0738 0.900391 10.6484V18.2318C0.900391 18.8064 1.12868 19.3575 1.53504 19.7638C1.9414 20.1702 2.49255 20.3984 3.06723 20.3984H20.402C20.9766 20.3984 21.5278 20.1702 21.9341 19.7638C22.3405 19.3575 22.5688 18.8064 22.5688 18.2318V7.39844C22.5688 6.8238 22.3405 6.2727 21.9341 5.86637C21.5278 5.46004 20.9766 5.23177 20.402 5.23177H18.2351M5.23407 20.3984V3.0651C5.23407 2.49047 5.46236 1.93937 5.86872 1.53304C6.27508 1.12671 6.82623 0.898438 7.40091 0.898438H16.0683C16.643 0.898438 17.1941 1.12671 17.6005 1.53304C18.0068 1.93937 18.2351 2.49047 18.2351 3.0651V20.3984" stroke="#1E63E9" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: 2,
    tag: '',
    title: 'India R&D',
    description: 'Specialized R&D with High-Containment suits for Oncology-Cytotoxic drugs',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 26 26" fill="none">
        <path d="M15.1677 2.16406V8.66458C15.1676 9.02805 15.2589 9.38572 15.4332 9.70467L21.4023 20.6255C21.5828 20.9556 21.6744 21.3269 21.6679 21.703C21.6614 22.0792 21.5571 22.4471 21.3652 22.7707C21.1734 23.0943 20.9006 23.3624 20.5738 23.5485C20.2469 23.7347 19.8772 23.8326 19.501 23.8325H6.50114C6.12498 23.8326 5.75528 23.7347 5.42842 23.5485C5.10155 23.3624 4.82878 23.0943 4.63694 22.7707C4.4451 22.4471 4.3408 22.0792 4.33431 21.703C4.32781 21.3269 4.41935 20.9556 4.5999 20.6255L10.569 9.70467C10.7433 9.38572 10.8346 9.02805 10.8344 8.66458V2.16406M6.99152 16.2485H19.0099M9.20895 2.16406H16.7922" stroke="#1E63E9" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: 3,
    tag: '',
    title: 'Backward Integration',
    description: "Backward integration for key API's through in-house manufacturing at 8 USFDA approved facilities",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 26 26" fill="none">
        <path d="M7.58333 11.9167V16.25C7.58333 16.8246 7.81161 17.3757 8.21794 17.7821C8.62426 18.1884 9.17536 18.4167 9.75 18.4167H14.0833M5.41667 3.25H9.75C10.9466 3.25 11.9167 4.22005 11.9167 5.41667V9.75C11.9167 10.9466 10.9466 11.9167 9.75 11.9167H5.41667C4.22005 11.9167 3.25 10.9466 3.25 9.75V5.41667C3.25 4.22005 4.22005 3.25 5.41667 3.25ZM16.25 14.0833H20.5833C21.78 14.0833 22.75 15.0534 22.75 16.25V20.5833C22.75 21.78 21.78 22.75 20.5833 22.75H16.25C15.0534 22.75 14.0833 21.78 14.0833 20.5833V16.25C14.0833 15.0534 15.0534 14.0833 16.25 14.0833Z" stroke="#1E63E9" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
];

const Capabilities = () => {
  return (
    <section className="human-capabilities-section" aria-label="Capabilities">
      <div className="human-capabilities-container">
        {/* Title using SecHeading */}
        <SecHeading
          title="Capabilities"
          description="End-to-End Infrastructure: US Commercial Site with India R&D Engine & backward integration support"
          align="center"
          descAlign="center"
          maxWidth={860}
          descClassName="human-capabilities-desc"
        />

        {/* 3 Capabilities Cards Grid */}
        <div className="human-capabilities-grid">
          {capabilitiesCards.map((card) => (
            <div key={card.id} className="human-capability-card">
              <div className="human-capability-header">
                <div className="human-capability-icon-badge" aria-hidden="true">
                  {card.icon}
                </div>
                {card.tag ? (
                  <span className="human-capability-tag">
                    {card.tag}
                  </span>
                ) : null}
              </div>
              <h3 className="human-capability-title">
                {card.title}
              </h3>
              <p className="human-capability-text">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
