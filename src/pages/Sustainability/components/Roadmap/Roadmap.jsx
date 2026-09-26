import React, { useState } from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './Roadmap.css';
import roadmapImg from './assets/roadmap.webp';
import mobileRoadmapImg from './assets/mobile-roadmap.webp';

const Roadmap = () => {
  const [activeTab, setActiveTab] = useState('ESG Roadmap');

  const tabs = [
    { id: 'ESG Roadmap', label: 'ESG Roadmap' },
    { id: 'CSR', label: 'CSR' },
    { id: 'ESG Reports', label: 'ESG Reports' },
    { id: 'Downloads', label: 'Downloads' },
  ];

  return (
    <section className="sustainability-roadmap-section">
      {/* Top Navigation Tabs */}
      <div className="sustainability-tabs-wrapper">
        <div className="sustainability-tabs-container">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`sustainability-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Section Content */}
      <div className="sustainability-roadmap-content">
        <div className="sustainability-roadmap-container">
          {/* Section Heading */}
          <SecHeading
            title="ESG Roadmap"
            description="A decade-long commitment to progressive improvement across Environment, Health & Safety, and Sustainability performance."
            align="center"
            descAlign="center"
            maxWidth={750}
          />

          {/* Roadmap Visual Banner Graphic */}
          <div className="roadmap-graphic-wrapper">
            <picture>
              <source media="(max-width: 768px)" srcSet={mobileRoadmapImg} />
              <img
                src={roadmapImg}
                alt="ESG Roadmap - Environment, Health & Safety, Sustainability"
                className="roadmap-graphic-img"
                loading="lazy"
              />
            </picture>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
