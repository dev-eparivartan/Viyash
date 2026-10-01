import React from 'react';
import { Link } from 'react-router-dom';
import './CTA.css';

const CTA = ({
  title = "Explore What Our API & Formulation Teams Are Filing Next",
  description = "Connect with our scientific leadership to learn more about pipeline opportunities and upcoming regulatory filings.",
  buttonText = "Get in touch",
  buttonLink = "/contact-us",
}) => {
  return (
    <section className="research-cta-section" aria-label="Research and Development Closing CTA">
      <div className="research-cta-container">
        <div className="research-cta-card">
          {/* Left Info Group (Icon + Title & Description) */}
          <div className="research-cta-left-content">
            <div className="research-cta-icon-box" aria-hidden="true">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 28 28"
                fill="none"
              >
                <path
                  d="M14 25.6667C20.4433 25.6667 25.6667 20.4433 25.6667 14C25.6667 7.55668 20.4433 2.33334 14 2.33334C7.55668 2.33334 2.33334 7.55668 2.33334 14C2.33334 20.4433 7.55668 25.6667 14 25.6667Z"
                  stroke="white"
                  strokeWidth="2.33333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2.33334 14H25.6667"
                  stroke="white"
                  strokeWidth="2.33333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M14 2.33334C16.9163 5.54751 18.5779 9.68417 18.6667 14C18.5779 18.3158 16.9163 22.4525 14 25.6667C11.0837 22.4525 9.42208 18.3158 9.33334 14C9.42208 9.68417 11.0837 5.54751 14 2.33334Z"
                  stroke="white"
                  strokeWidth="2.33333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="research-cta-text-group">
              <h2 className="research-cta-title">{title}</h2>
              {description && (
                <p className="research-cta-desc">{description}</p>
              )}
            </div>
          </div>

          {/* Right Action Button */}
          <Link to={buttonLink} className="research-cta-btn">
            <span className="research-cta-btn-text">{buttonText}</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="none"
              className="research-cta-btn-arrow"
              aria-hidden="true"
            >
              <path
                d="M4.16602 10H15.8327"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10.834 5L15.834 10L10.834 15"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTA;
