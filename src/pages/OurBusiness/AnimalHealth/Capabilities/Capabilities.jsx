import React from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import injectablesImg from './assets/injectables.png';
import farmAdminImg from './assets/farm-admin.jpg';
import dermatologyImg from './assets/dermatology.jpg';
import './Capabilities.css';

const Capabilities = () => {
  return (
    <section className="animal-capabilities-section" aria-label="Animal Health Capabilities">
      <div className="animal-capabilities-container">
        {/* Title using SecHeading */}
        <SecHeading
          title="Capabilities"
          align="center"
          maxWidth={900}
        />

        {/* Bento Grid Layout (3 Columns) */}
        <div className="animal-bento-grid">
          {/* Column 1: Left Tall Card (Injectables) */}
          <div className="bento-col bento-col-left">
            <div className="bento-card bento-card-image bento-card-injectables">
              <img
                src={injectablesImg}
                alt="High-Potency Liquid Delivery (Sterile & Injectables)"
                className="bento-bg-img"
              />
              <div className="bento-overlay"></div>
              <div className="bento-content">
                <div className="bento-icon-wrap" aria-hidden="true">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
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
                </div>
                <h3 className="bento-title">High-Potency Liquid Delivery (Sterile &amp; Injectables)</h3>
              </div>
            </div>
          </div>

          {/* Column 2: Middle Stacked Cards (Farm Admin + Companion) */}
          <div className="bento-col bento-col-mid">
            {/* Top Card: Farm Admin (Image) */}
            <div className="bento-card bento-card-image bento-card-farm">
              <img
                src={farmAdminImg}
                alt="High-Volume Farm Administrations"
                className="bento-bg-img"
              />
              <div className="bento-overlay"></div>
              <div className="bento-content">
                <div className="bento-icon-wrap" aria-hidden="true">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M10 2v7.31L4.69 18.5A2 2 0 0 0 6.41 21h11.18a2 2 0 0 0 1.72-2.5L14 9.31V2" />
                    <line x1="8.5" y1="2" x2="15.5" y2="2" />
                    <line x1="14" y1="9" x2="10" y2="9" />
                  </svg>
                </div>
                <h3 className="bento-title">High-Volume Farm Administrations (Orals &amp; Soluble Powders)</h3>
              </div>
            </div>

            {/* Bottom Card: Specialized Companion (Solid Orange) */}
            <div className="bento-card bento-card-solid bento-card-orange">
              <div className="bento-solid-inner">
                <div className="bento-icon-wrap bento-icon-paw" aria-hidden="true">
                  <svg
                    width="34"
                    height="34"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="15" r="3.2" />
                    <circle cx="6" cy="11" r="2" />
                    <circle cx="18" cy="11" r="2" />
                    <circle cx="9.2" cy="5.8" r="1.8" />
                    <circle cx="14.8" cy="5.8" r="1.8" />
                  </svg>
                </div>
                <h3 className="bento-title">Specialized Companion products (Ectoparasitic, Topicals &amp; Companion Orals)</h3>
              </div>
            </div>
          </div>

          {/* Column 3: Right Stacked Cards (Anesthetic + Dermatology) */}
          <div className="bento-col bento-col-right">
            {/* Top Card: Anesthetic & Pain Management (Solid Navy Blue) */}
            <div className="bento-card bento-card-solid bento-card-navy">
              <div className="bento-solid-inner">
                <div className="bento-icon-wrap bento-icon-pulse" aria-hidden="true">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                </div>
                <h3 className="bento-title">Anesthetic &amp; Pain Management range</h3>
              </div>
            </div>

            {/* Bottom Card: Dermatology & Parasiticides (Image) */}
            <div className="bento-card bento-card-image bento-card-dermatology">
              <img
                src={dermatologyImg}
                alt="Dermatology & Parasiticides range"
                className="bento-bg-img"
              />
              <div className="bento-overlay"></div>
              <div className="bento-content">
                <div className="bento-icon-wrap" aria-hidden="true">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <h3 className="bento-title">Dermatology &amp; Parasiticides range</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
