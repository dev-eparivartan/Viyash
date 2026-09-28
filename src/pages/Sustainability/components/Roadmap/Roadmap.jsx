import React, { useState, useEffect } from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './Roadmap.css';
import roadmapImg from './assets/roadmap.webp';
import mobileRoadmapImg from './assets/mobile-roadmap.webp';

const Roadmap = () => {
  const [activeTab, setActiveTab] = useState('esg-roadmap');

  const tabs = [
    { id: 'esg-roadmap', label: 'ESG Roadmap' },
    { id: 'csr', label: 'CSR' },
    { id: 'esg-reports', label: 'ESG Reports' },
    { id: 'downloads', label: 'Downloads' },
  ];

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    const element = document.getElementById(tabId);
    if (element) {
      const isMobile = window.innerWidth <= 768;
      const headerHeight = isMobile ? 76 : 100;
      const tabHeight = 54;
      const yOffset = -(headerHeight + tabHeight + 10);
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const isMobile = window.innerWidth <= 768;
      const headerHeight = isMobile ? 76 : 100;
      const offsetThreshold = headerHeight + 120;

      const sections = tabs.map((tab) => ({
        id: tab.id,
        element: document.getElementById(tab.id),
      }));

      const scrollPosition = window.scrollY + offsetThreshold;

      for (let i = sections.length - 1; i >= 0; i--) {
        const { id, element } = sections[i];
        if (element) {
          const top = element.offsetTop;
          if (scrollPosition >= top - 20) {
            setActiveTab(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    if (window.location.hash) {
      const hashId = window.location.hash.replace('#', '');
      if (tabs.some((t) => t.id === hashId)) {
        setTimeout(() => handleTabClick(hashId), 300);
      }
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
              onClick={() => handleTabClick(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Section Content */}
      <div id="esg-roadmap" className="sustainability-roadmap-content">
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
