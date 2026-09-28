import React from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './Impact.css';

import imgHealthcare from './assets/image-1.webp';
import imgEnvironment from './assets/image-2.webp';
import imgEducation from './assets/image-3.webp';
import imgCommunity from './assets/image-4.webp';

const Impact = () => {
  const impactCards = [
    {
      id: 'health',
      chipLabel: 'Health',
      chipType: 'health',
      image: imgHealthcare,
      title: 'Healthcare Outreach',
      description:
        'Free medical camps, essential medicine distribution, and preventive healthcare programs for underserved communities near our manufacturing sites.',
    },
    {
      id: 'environment',
      chipLabel: 'Environment',
      chipType: 'environment',
      image: imgEnvironment,
      title: 'Environmental Community Programs',
      description:
        'Tree plantation drives, watershed conservation, and community-level environmental awareness programs aligned with our zero-waste mission.',
    },
    {
      id: 'education',
      chipLabel: 'Education',
      chipType: 'education',
      image: imgEducation,
      title: 'Skill Development Initiatives',
      description:
        'Vocational training, pharmaceutical laboratory skills programs, and industry-relevant education for youth in communities adjacent to our operations.',
    },
    {
      id: 'community',
      chipLabel: 'Community',
      chipType: 'community',
      image: imgCommunity,
      title: 'Local Community Engagement',
      description:
        'Structured engagement with local panchayats, village communities, and NGO partners - addressing identified community needs through multi-year CSR programs.',
    },
  ];

  return (
    <section id="csr" className="sustainability-impact-section">
      <div className="sustainability-impact-container">
        {/* Section Heading */}
        <SecHeading
          title="Community Impact"
          description="Creating long-term value for communities through targeted healthcare, environmental, and skill development initiatives under our CSR mandate."
          align="center"
          descAlign="center"
          maxWidth={780}
        />

        {/* Green Card: CSR Investment Banner */}
        <div className="csr-investment-banner">
          <div className="csr-investment-left">
            <h3 className="csr-investment-title">CSR Investment FY 2024–25</h3>
            <p className="csr-investment-tagline">
              Statutory 2% mandate + voluntary contributions across focus areas
            </p>
          </div>

          <div className="csr-investment-metrics">
            <div className="csr-metric-item">
              <span className="csr-metric-value">₹12 Cr</span>
              <span className="csr-metric-label">CSR Spend FY25</span>
            </div>

            <div className="csr-metric-item">
              <span className="csr-metric-value">4</span>
              <span className="csr-metric-label">Focus Areas</span>
            </div>

            <div className="csr-metric-item">
              <span className="csr-metric-value">25+</span>
              <span className="csr-metric-label">Projects Executed</span>
            </div>
          </div>
        </div>

        {/* 4 Cards Grid */}
        <div className="impact-cards-grid">
          {impactCards.map((card) => (
            <div key={card.id} className="impact-card">
              {/* Image Box */}
              <div className="impact-card-image-box">
                <img
                  src={card.image}
                  alt={card.title}
                  className="impact-card-img"
                  loading="lazy"
                />
                <div className="impact-card-gradient-overlay" />
                <span className={`impact-chip impact-chip--${card.chipType}`}>
                  {card.chipLabel}
                </span>
              </div>

              {/* White Content Box */}
              <div className="impact-card-content">
                <h4 className="impact-card-title">{card.title}</h4>
                <p className="impact-card-desc">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Impact;
