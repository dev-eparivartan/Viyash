import React from 'react';
import { Link } from 'react-router-dom';
import './CTA.css';

const CTA = () => {
  return (
    <section className="human-cta-section" aria-label="Schedule a Discussion CTA">
      <div className="human-cta-container">
        <div className="human-cta-card">
          <div className="human-cta-left-content">
            <div className="human-cta-icon-box">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M14 25.6663C20.4433 25.6663 25.6667 20.443 25.6667 13.9997C25.6667 7.55635 20.4433 2.33301 14 2.33301C7.55668 2.33301 2.33334 7.55635 2.33334 13.9997C2.33334 20.443 7.55668 25.6663 14 25.6663Z"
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
                  d="M14 2.33301C16.9167 5.54967 18.6667 9.61634 18.6667 13.9997C18.6667 18.383 16.9167 22.4497 14 25.6663C11.0833 22.4497 9.33334 18.383 9.33334 13.9997C9.33334 9.61634 11.0833 5.54967 14 2.33301Z"
                  stroke="white"
                  strokeWidth="2.33333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="human-cta-text-group">
              <h2 className="human-cta-title">Not sure which model fits?</h2>
              <p className="human-cta-tag">
                Our CDMO business development team will evaluate your programme and recommend the most appropriate partnership structure — at no commitment.
              </p>
            </div>
          </div>

          <Link to="/contact-us" className="human-cta-btn" title="Schedule a Discussion">
            <span className="human-cta-btn-text">Schedule a Discussion</span>
            <svg
              className="human-cta-btn-arrow"
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3.75 9H14.25"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9 3.75L14.25 9L9 14.25"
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
