import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';
import heroBg from './assets/hero-bg.webp';

const Hero = () => {
  const stats = [
    { value: '3000+', label: 'Global Employees' },
    { value: '15', label: 'Manufacturing Sites' },
    { value: '150+', label: 'Countries Served' },
    { value: '10', label: 'USFDA Approved Units' },
  ];

  return (
    <section className="careers-hero-section" aria-label="Careers Hero Header">
      {/* Hero Banner Area */}
      <div className="careers-hero-banner">
        {/* Background Image Layer with Gradient Overlay */}
        <div
          className="careers-hero-bg"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="careers-hero-overlay" />

        {/* Hero Content Container */}
        <div className="careers-hero-container">
          <div className="careers-hero-content">
            <h1 className="careers-hero-title">
              <span className="careers-title-white">CAREERS AT</span>
              <span className="careers-title-blue">VIYASH SCIENTIFIC</span>
            </h1>
            <p className="careers-hero-tag">
              Innovating Healthcare. Building Futures.
            </p>
            <p className="careers-hero-desc">
              At Viyash Scientific, we are driven by science, integrity, and global impact. Join a team shaping the future of pharmaceutical excellence across Human and Animal Health.
            </p>
          </div>
        </div>

        {/* Bottom Stat Card Row inside Hero Banner */}
        <div className="careers-hero-stats-bar">
          <div className="careers-hero-stats-grid">
            {stats.map((stat, idx) => (
              <div key={idx} className="careers-stat-col">
                <div className="careers-stat-value">{stat.value}</div>
                <div className="careers-stat-tag">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Breadcrumb Navigation Bar */}
      <nav className="careers-hero-bottom-bar" aria-label="Breadcrumb">
        <div className="careers-hero-breadcrumb">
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
            Careers
          </span>
        </div>
      </nav>
    </section>
  );
};

export default Hero;
