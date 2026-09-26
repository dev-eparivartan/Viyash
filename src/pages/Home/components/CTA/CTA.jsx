import React from 'react';
import { Link } from 'react-router-dom';
import './CTA.css';

/**
 * CTA Component - Call To Action banner card
 */
const CTA = ({
  title = 'Not sure where to start?',
  description = 'Our dedicated team is here to guide you to the right solution for your needs',
  buttonText = 'Contact Us',
  buttonLink = '/contact-us',
  className = '',
  ...rest
}) => {
  return (
    <section className={`cta-section ${className}`.trim()} aria-label={title} {...rest}>
      <div className="cta-card">
        {/* Support / Team Icon from Specs */}
        <div className="cta-icon-wrapper" aria-hidden="true">
          <svg
            className="cta-icon"
            xmlns="http://www.w3.org/2000/svg"
            width="44"
            height="40"
            viewBox="0 0 44 40"
            fill="none"
          >
            <path
              d="M30 38V34C30 31.8783 29.1571 29.8434 27.6569 28.3431C26.1566 26.8429 24.1217 26 22 26H10C7.87827 26 5.84344 26.8429 4.34315 28.3431C2.84285 29.8434 2 31.8783 2 34V38"
              stroke="#0066CC"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M16 18C20.4183 18 24 14.4183 24 10C24 5.58172 20.4183 2 16 2C11.5817 2 8 5.58172 8 10C8 14.4183 11.5817 18 16 18Z"
              stroke="#0066CC"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M42 37.9998V33.9998C41.9987 32.2272 41.4087 30.5053 40.3227 29.1044C39.2368 27.7035 37.7163 26.7029 36 26.2598"
              stroke="#0066CC"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M30 2.25977C31.7208 2.70037 33.2461 3.70117 34.3353 5.10439C35.4245 6.50761 36.0157 8.23343 36.0157 10.0098C36.0157 11.7861 35.4245 13.5119 34.3353 14.9151C33.2461 16.3184 31.7208 17.3192 30 17.7598"
              stroke="#0066CC"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Text Content */}
        <div className="cta-text-content">
          <h2 className="cta-title">{title}</h2>
          <p className="cta-desc">{description}</p>
        </div>

        {/* Action Button from Specs */}
        {buttonText && (
          <Link to={buttonLink || '/contact-us'} className="cta-btn" aria-label={buttonText}>
            <span className="cta-btn-text">{buttonText}</span>
            <span className="cta-btn-icon" aria-hidden="true">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M4.16602 10H15.8327"
                  stroke="white"
                  strokeWidth="1.66667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 4.16602L15.8333 9.99935L10 15.8327"
                  stroke="white"
                  strokeWidth="1.66667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Link>
        )}
      </div>
    </section>
  );
};

export default CTA;
