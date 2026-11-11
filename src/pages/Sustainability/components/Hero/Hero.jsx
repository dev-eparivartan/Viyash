import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';
import heroBg from './assets/hero-bg.webp';

const Hero = () => {
  const scrollToReports = (e) => {
    if (e) e.preventDefault();
    const el = document.getElementById('esg-reports') || document.getElementById('downloads');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="sustainability-hero-wrapper">
      {/* Main Banner */}
      <section
        className="sustainability-hero-section"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="sustainability-hero-overlay" />

        <div className="sustainability-hero-container">
          <div className="sustainability-hero-grid">
            {/* Left Content */}
            <div className="sustainability-hero-left">
              <h1 className="sustainability-hero-title">
                ENVIRONMENTAL, SOCIAL
                <br />
                &amp; GOVERNANCE (ESG)
              </h1>

              <p className="sustainability-hero-desc">
                Driving Sustainable Growth Through Responsible Science - embedding environmental
                stewardship, social equity, and strong governance across every facet of our global
                operations.
              </p>

              <div className="sustainability-hero-actions">
                <a
                  href="#esg-reports"
                  onClick={scrollToReports}
                  className="btn-download-esg"
                  title="Download ESG Report"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="btn-icon-left"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <span>Download ESG Report</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="btn-icon-arrow"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </a>

                <Link to="/corporate-governance" className="btn-view-policies" title="View ESG Policies">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="btn-icon-left"
                  >
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                  </svg>
                  <span>View ESG Policies</span>
                </Link>
              </div>
            </div>

            {/* Right Side: Venn Diagram Graphic */}
            <div className="sustainability-hero-right">
              <div className="esg-venn-wrapper">
                <svg viewBox="0 0 400 360" className="esg-venn-svg">
                  {/* Top Circle: Environmental */}
                  <circle
                    cx="200"
                    cy="120"
                    r="95"
                    fill="rgba(16, 185, 129, 0.08)"
                    stroke="rgba(52, 211, 153, 0.55)"
                    strokeWidth="1.5"
                  />
                  {/* Bottom Left Circle: Social */}
                  <circle
                    cx="140"
                    cy="215"
                    r="95"
                    fill="rgba(6, 182, 212, 0.08)"
                    stroke="rgba(34, 211, 238, 0.55)"
                    strokeWidth="1.5"
                  />
                  {/* Bottom Right Circle: Governance */}
                  <circle
                    cx="260"
                    cy="215"
                    r="95"
                    fill="rgba(14, 165, 233, 0.08)"
                    stroke="rgba(56, 189, 248, 0.55)"
                    strokeWidth="1.5"
                  />

                  {/* Center Overlap Circle */}
                  <circle
                    cx="200"
                    cy="183"
                    r="34"
                    fill="rgba(255, 255, 255, 0.16)"
                    stroke="rgba(255, 255, 255, 0.65)"
                    strokeWidth="1.5"
                  />
                  <text
                    x="200"
                    y="188"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="13"
                    fontWeight="700"
                    letterSpacing="1"
                  >
                    ESG
                  </text>

                  {/* Environmental Text */}
                  <text
                    x="200"
                    y="82"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11.5"
                    fontWeight="700"
                    letterSpacing="0.8"
                  >
                    ENVIRONMENTAL
                  </text>
                  <text
                    x="200"
                    y="98"
                    textAnchor="middle"
                    fill="rgba(255, 255, 255, 0.75)"
                    fontSize="9"
                    fontWeight="400"
                  >
                    ISO 14001 • ZLD • Solar
                  </text>

                  {/* Social Text */}
                  <text
                    x="125"
                    y="235"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11.5"
                    fontWeight="700"
                    letterSpacing="0.8"
                  >
                    SOCIAL
                  </text>
                  <text
                    x="125"
                    y="251"
                    textAnchor="middle"
                    fill="rgba(255, 255, 255, 0.75)"
                    fontSize="9"
                    fontWeight="400"
                  >
                    ISO 45001 • Safety
                  </text>

                  {/* Governance Text */}
                  <text
                    x="275"
                    y="235"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11.5"
                    fontWeight="700"
                    letterSpacing="0.8"
                  >
                    GOVERNANCE
                  </text>
                  <text
                    x="275"
                    y="251"
                    textAnchor="middle"
                    fill="rgba(255, 255, 255, 0.75)"
                    fontSize="9"
                    fontWeight="400"
                  >
                    Ethics • Policy
                  </text>
                </svg>
              </div>
            </div>
          </div>

          {/* Bottom Glassmorphic Key Metrics Bar */}
          <div className="sustainability-metrics-bar">
            <div className="metric-col">
              <span className="metric-value">EcoVadis 59</span>
              <span className="metric-label">Sustainability Score</span>
            </div>
            <div className="metric-divider" />

            <div className="metric-col">
              <span className="metric-value">2780 KWp</span>
              <span className="metric-label">Solar PV Installed</span>
            </div>
            <div className="metric-divider" />

            <div className="metric-col">
              <span className="metric-value">ZLD</span>
              <span className="metric-label">Zero Liquid Discharge</span>
            </div>
            <div className="metric-divider" />

            <div className="metric-col">
              <span className="metric-value">SBTi</span>
              <span className="metric-label">Validated Targets</span>
            </div>
            <div className="metric-divider" />

            <div className="metric-col">
              <span className="metric-value">GRI Based</span>
              <span className="metric-label">ESG Reporting</span>
            </div>
            <div className="metric-divider" />

            <div className="metric-col">
              <span className="metric-value">ISO 14001</span>
              <span className="metric-label">Environment Certified</span>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Banner Bottom Bar (Breadcrumb) */}
      <nav className="sustainability-hero-bottom-bar" aria-label="Breadcrumb">
        <div className="sustainability-hero-breadcrumb">
          <Link to="/" className="breadcrumb-link" title="Navigate to Home">
            <svg
              className="breadcrumb-icon"
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10 14V8.66667C10 8.48986 9.92976 8.32029 9.80474 8.19526C9.67971 8.07024 9.51014 8 9.33333 8H6.66667C6.48986 8 6.32029 8.07024 6.19526 8.19526C6.07024 8.32029 6 8.48986 6 8.66667V14"
                stroke="#4A5565"
                strokeWidth="1.33333"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2 6.66697C1.99995 6.47302 2.04222 6.28139 2.12386 6.10545C2.20549 5.92951 2.32453 5.7735 2.47267 5.6483L7.13933 1.64897C7.37999 1.44558 7.6849 1.33398 8 1.33398C8.3151 1.33398 8.62001 1.44558 8.86067 1.64897L13.5273 5.6483C13.6755 5.7735 13.7945 5.92951 13.8761 6.10545C13.9578 6.28139 14 6.47302 14 6.66697V12.667C14 13.0206 13.8595 13.3597 13.6095 13.6098C13.3594 13.8598 13.0203 14.0003 12.6667 14.0003H3.33333C2.97971 14.0003 2.64057 13.8598 2.39052 13.6098C2.14048 13.3597 2 13.0206 2 12.667V6.66697Z"
                stroke="#4A5565"
                strokeWidth="1.33333"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Home</span>
          </Link>

          <svg
            className="breadcrumb-separator"
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 12L10 8L6 4"
              stroke="#4A5565"
              strokeWidth="1.33333"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <span className="breadcrumb-current" aria-current="page">
            Sustainability 
          </span>
        </div>
      </nav>
    </div>
  );
};

export default Hero;

