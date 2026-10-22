import React from 'react';
import './Hero.css';
import heroBanner from './assets/hero-bg.webp';
import cgmpLogo from './assets/cgmp-logo.webp';

const Hero = () => {
  return (
    <section className="hero-section" aria-label="Hero Section">
      {/* Left Content */}
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="hero-title-orange">
            One<br />Platform.
          </span>
          <span className="hero-title-blue">
            From Molecule<br />to Market.
          </span>
        </h1>

        <p className="hero-subtitle">
          For human and animal health.
        </p>

        <p className="hero-description">
          Viyash build across the entire pharmaceutical value chain - intermediates, active pharmaceutical ingredients and finished formulations - backed by front-end market access in human and animal health, at global manufacturing scale.
        </p>
      </div>

      {/* Right Image Container */}
      <div className="hero-image-wrapper">
        <img
          src={heroBanner}
          alt="One platform - From Molecule to Market - For human and animal health"
          className="hero-image"
        />

        {/* FDA, EMA, WHO Approved cGMP Compliant Badge */}
        <img
          src={cgmpLogo}
          alt="FDA, EMA, WHO Approved - 100% cGMP Compliant"
          className="hero-badge"
        />
      </div>
    </section>
  );
};

export default Hero;
