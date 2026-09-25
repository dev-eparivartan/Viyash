import React, { useRef, useState } from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './Sustainability.css';

// Carousel images
import imgEnvironmental from './assets/image-1.png';
import imgZeroLiquid from './assets/image-2.png';
import imgSolarPv from './assets/image-3.png';

// Certification logos
import logoIso from './assets/logo-1.png';
import logoEcovadis from './assets/logo-2.png';
import logoScienceTargets from './assets/logo-3.png';
import logoCdp from './assets/logo-4.png';

// Carousel items definition
const defaultSustainabilityItems = [
  {
    id: 'environmental',
    image: imgEnvironmental,
    title: 'Environmental\nCommunity Programs',
    subtitle: '',
    alt: 'Environmental Community Programs'
  },
  {
    id: 'zero-liquid',
    image: imgZeroLiquid,
    title: 'Zero Liquid Discharge',
    subtitle: 'Treated water recycling',
    alt: 'Zero Liquid Discharge Facility'
  },
  {
    id: 'solar-pv',
    image: imgSolarPv,
    title: 'Solar PV Installation',
    subtitle: '2780 kWp across sites',
    alt: 'Solar PV Installation'
  }
];

// Certification logos definition
const defaultLogos = [
  {
    id: 'iso-14001',
    src: logoIso,
    alt: 'ISO 14001 Environmental Management System',
    className: 'sustainability-logo--1'
  },
  {
    id: 'ecovadis',
    src: logoEcovadis,
    alt: 'EcoVadis Sustainability Rating',
    className: 'sustainability-logo--2'
  },
  {
    id: 'science-based-targets',
    src: logoScienceTargets,
    alt: 'Science Based Targets Driving Ambitious Corporate Climate Action',
    className: 'sustainability-logo--3'
  },
  {
    id: 'cdp',
    src: logoCdp,
    alt: 'CDP Climate Disclosure',
    className: 'sustainability-logo--4'
  }
];

/**
 * Dynamic Carousel Card Component
 */
const SustainabilityCard = ({ item }) => {
  return (
    <div className="sustainability-card">
      <img
        src={item.image}
        alt={item.alt || item.title}
        className="sustainability-card-img"
        loading="lazy"
      />
      <div className="sustainability-card-overlay" aria-hidden="true" />
      <div className="sustainability-card-content">
        <h3 className="sustainability-card-title">{item.title}</h3>
        {item.subtitle && (
          <p className="sustainability-card-subtitle">{item.subtitle}</p>
        )}
      </div>
    </div>
  );
};

/**
 * Main Sustainability Component
 */
const Sustainability = ({
  title = 'Sustainability at a glance',
  description = 'At Viyash, sustainability guides how we grow. We focus on responsible environmental practices, the health and safety of our employees, and meaningful engagement with the communities around us. Guided by strong governance and ethical business conduct, we aim to build a company that delivers long-term value for patients, partners, and stakeholders - while minimizing our impact on the environment.',
  items = defaultSustainabilityItems,
  logos = defaultLogos,
  primaryButtonText = 'Read our latest ESG Report',
  primaryButtonLink = '#',
  secondaryButtonText = 'Visit our Sustainability Page',
  secondaryButtonLink = '#',
  className = '',
  ...rest
}) => {
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef(null);

  // Duplicate items to ensure smooth infinite loop
  const duplicatedItems = [...items, ...items, ...items];

  return (
    <section
      className={`sustainability-section ${className}`.trim()}
      aria-label={title}
      {...rest}
    >
      {/* Section Header */}
      <SecHeading
        title={title}
        description={description}
        className="sustainability-header"
      />

      {/* Dynamic Auto-Scrolling Image Carousel */}
      <div
        className="sustainability-carousel-container"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        aria-label="Sustainability Initiatives Carousel"
      >
        <div
          ref={trackRef}
          className={`sustainability-carousel-track ${!isPaused ? 'is-animating' : ''}`}
        >
          {duplicatedItems.map((item, index) => (
            <SustainabilityCard
              key={`${item.id}-${index}`}
              item={item}
            />
          ))}
        </div>
      </div>

      {/* Certification Logos Row */}
      <div className="sustainability-logos-row" aria-label="Certifications and Accreditations">
        {logos.map((logo) => (
          <div
            key={logo.id}
            className={`sustainability-logo-item ${logo.className || ''}`}
          >
            <img
              src={logo.src}
              alt={logo.alt}
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {/* Call to Action Buttons */}
      <div className="sustainability-actions">
        {primaryButtonText && (
          <a
            href={primaryButtonLink}
            className="sustainability-btn sustainability-btn--primary"
          >
            <span>{primaryButtonText}</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        )}
        {secondaryButtonText && (
          <a
            href={secondaryButtonLink}
            className="sustainability-btn sustainability-btn--outline"
          >
            <span>{secondaryButtonText}</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        )}
      </div>
    </section>
  );
};

export default Sustainability;
