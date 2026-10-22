import React from 'react';
import { Link } from 'react-router-dom';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './Manufacturing.css';

import mapImg from './assets/map-org.png';
import flagBrazilI from './assets/flag-imgae-1.webp';
import flagItaly from './assets/flag-imgae-2.webp';
import flagTurkey from './assets/flag-imgae-3.webp';
import flagMexico from './assets/flag-imgae-4.webp';
import flagIndia from './assets/flag-imgae-5.webp';
import flagSweden from './assets/flag-imgae-6.webp';
import flagNetherlands from './assets/flag-imgae-7.webp';
import flagBrazilII from './assets/flag-imgae-8.webp';
import flagSpain from './assets/flag-imgae-9.webp';
import flagUsa from './assets/flag-imgae-10.webp';
import flagBelgium from './assets/flag-imgae-11.webp';

// Locations list with badges and pinpoint coordinates matching exact design
export const defaultManufacturingLocations = [
  {
    id: 'usa',
    label: 'USA',
    type: 'formulations',
    flag: flagUsa,
    badgePos: { left: '21.55%', top: '27.50%' },
    pins: [{ left: '21.55%', top: '32.67%', color: 'orange' }]
  },
  {
    id: 'mexico',
    label: 'Mexico',
    type: 'sales',
    flag: flagMexico,
    badgePos: { left: '23.10%', top: '41.00%' },
    pins: [{ left: '23.10%', top: '46.09%', color: 'purple' }]
  },
  {
    id: 'brazil-1',
    label: 'Brazil I',
    type: 'formulations',
    flag: flagBrazilI,
    badgePos: { left: '33.50%', top: '57.00%' },
    pins: [{ left: '36.90%', top: '62.66%', color: 'orange' }]
  },
  {
    id: 'brazil-2',
    label: 'Brazil II',
    type: 'formulations',
    flag: flagBrazilII,
    badgePos: { left: '40.50%', top: '57.00%' },
    pins: [{ left: '38.70%', top: '62.19%', color: 'orange' }]
  },
  {
    id: 'sweden',
    label: 'Sweden',
    type: 'sales',
    flag: flagSweden,
    badgePos: { left: '56.80%', top: '12.00%' },
    pins: [{ left: '56.80%', top: '17.74%', color: 'purple' }]
  },
  {
    id: 'netherlands',
    label: 'Netherlands',
    type: 'sales',
    flag: flagNetherlands,
    badgePos: { left: '46.50%', top: '26.00%' },
    pins: [{ left: '51.09%', top: '30.88%', color: 'purple' }]
  },
  {
    id: 'belgium',
    label: 'Belgium',
    type: 'sales',
    flag: flagBelgium,
    badgePos: { left: '53.50%', top: '24.50%' },
    pins: [{ left: '53.50%', top: '29.64%', color: 'purple' }]
  },
  {
    id: 'spain',
    label: 'Spain',
    type: 'formulations',
    flag: flagSpain,
    badgePos: { left: '46.00%', top: '34.00%' },
    pins: [{ left: '51.20%', top: '32.56%', color: 'orange' }]
  },
  {
    id: 'italy',
    label: 'Italy',
    type: 'sales',
    flag: flagItaly,
    badgePos: { left: '57.04%', top: '35.50%' },
    pins: [{ left: '57.04%', top: '30.08%', color: 'purple' }]
  },
  {
    id: 'turkey',
    label: 'Turkey',
    type: 'formulations',
    flag: flagTurkey,
    badgePos: { left: '64.50%', top: '26.00%' },
    pins: [{ left: '63.35%', top: '31.39%', color: 'orange' }]
  },
  {
    id: 'india',
    label: 'India - AH Formulations',
    type: 'formulations',
    flag: flagIndia,
    badgePos: { left: '83.50%', top: '39.00%' },
    pins: [
      { left: '78.60%', top: '44.34%', color: 'orange' },
      { left: '78.95%', top: '48.07%', color: 'blue' }
    ]
  }
];

const Manufacturing = ({
  locations = defaultManufacturingLocations,
  title = 'Manufacturing Footprint',
  description = 'Manufacturing is the backbone of our platform. Our network brings together scale, scientific depth, quality discipline and regulatory readiness to make our products dependable in every market we serve - supporting the complex portfolios today and the capacities we are building for tomorrow.',
  buttonText = 'Read More',
  buttonLink = '/manufacturing',
  className = '',
  ...rest
}) => {
  return (
    <section
      className={`mfg-section ${className}`.trim()}
      aria-label={title}
      {...rest}
    >
      {/* Section Header */}
      <SecHeading
        title={title}
        description={description}
        className="mfg-header"
      />
      {/* World Map Area */}
      <div className="mfg-map-card" aria-label="Interactive Footprint Map">
        <div className="mfg-map-container">
          {/* Map Base Graphic */}
          <img
            src={mapImg}
            alt="World Map Footprint"
            className="mfg-map-bg"
            loading="lazy"
          />
        </div>

      </div>

      {/* Action / Read More Button */}
      {buttonText && (
        <div className="mfg-action-wrapper">
          <Link to={buttonLink || '/manufacturing'} className="mfg-read-more-btn">
            {buttonText}
          </Link>
        </div>
      )}
    </section>
  );
};

export default Manufacturing;
