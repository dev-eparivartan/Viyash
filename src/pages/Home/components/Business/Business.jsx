import React from 'react';
import { Link } from 'react-router-dom';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './Business.css';

import imageFlasks from './assets/Image-1.webp';
import imageAnimals from './assets/image-2.webp';
import imageStethoscope from './assets/image-3.webp';

// Dynamic cards list definition
export const defaultBusinessCards = [
  {
    id: 'api-cdmo',
    title: 'Active\nPharmaceutical\nIngredients (API)\n& CDMO',
    buttonText: 'Learn More',
    buttonLink: '/our-business/api-cdmo',
    image: imageFlasks,
    imageAlt: 'Active Pharmaceutical Ingredients (API) & CDMO',
    cardModifier: 'business-card--1',
    mediaModifier: 'business-card-media--1',
    imgModifier: 'business-card-img-1'
  },
  {
    id: 'human-health',
    title: 'Human Health',
    buttonText: 'Learn More',
    buttonLink: '/our-business/human-health',
    image: imageStethoscope,
    imageAlt: 'Human Health',
    cardModifier: 'business-card--2',
    mediaModifier: 'business-card-media--2',
    imgModifier: 'business-card-img-2'
  },
  {
    id: 'animal-health',
    title: 'Animal Health',
    buttonText: 'Learn More',
    buttonLink: '/our-business/animal-health',
    image: imageAnimals,
    imageAlt: 'Animal Health',
    cardModifier: 'business-card--3',
    mediaModifier: 'business-card-media--3',
    imgModifier: 'business-card-img-3'
  }
];

const Business = ({
  cards = defaultBusinessCards,
  showHeader = true,
  title = 'Our Business',
  description = 'Viyash operates across three business lines - API & CDMO, Human Health, and Animal Health. Together, they span the full pharmaceutical value chain, from advanced intermediates and active pharmaceutical ingredients to finished formulations, supporting customers and patients across both human and animal health markets globally.',
  className = '',
  ...rest
}) => {
  return (
    <section
      className={`business-section ${className}`.trim()}
      aria-label={title || 'Our Business'}
      {...rest}
    >
      {/* Reusable Section Heading */}
      {showHeader && (title || description) && (
        <SecHeading
          title={title}
          description={description}
          className="business-header"
        />
      )}

      {/* Dynamic Business Cards */}
      <div className="business-cards-container">
        {cards.map((card, index) => (
          <div
            key={card.id || index}
            className={`business-card ${card.cardModifier || `business-card--${index + 1}`}`}
          >
            {/* Top Text & Action */}
            <div className="business-card-content">
              <h3 className="business-card-title">{card.title}</h3>
              <Link
                to={card.buttonLink || '#'}
                className="business-card-btn"
                aria-label={`${card.buttonText || 'Learn More'} about ${card.title.replace(/\n/g, ' ')}`}
              >
                <span>{card.buttonText || 'Learn More'}</span>
                <span className="business-card-btn-icon" aria-hidden="true">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                  >
                    <path
                      d="M0.833984 6.66797H12.5007"
                      stroke="white"
                      strokeWidth="1.66667"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M6.66797 0.833984L12.5013 6.66732L6.66797 12.5007"
                      stroke="white"
                      strokeWidth="1.66667"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>
            </div>

            {/* Bottom Card Media */}
            {card.image && (
              <div
                className={`business-card-media ${card.mediaModifier || ''}`}
                aria-hidden="true"
              >
                <img
                  src={card.image}
                  alt={card.imageAlt || ''}
                  className={`business-card-img ${card.imgModifier || ''}`}
                  loading="lazy"
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Business;
