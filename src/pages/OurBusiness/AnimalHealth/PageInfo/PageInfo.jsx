import React from 'react';
import './PageInfo.css';
import cattleImg from './assets/image-1.webp';
import poultryImg from './assets/image-2.webp';
import companionImg from './assets/image-3.webp';
import aliviraLogo from './assets/alivira-badge.png';
import aliviraFullLogo from './assets/alivira-logo.webp';

const PageInfo = () => {
  const statCards = [
    {
      id: 1,
      badge: '',
      number: '140+',
      tag: 'Finished Drug Formulations',
      color: '#7C3AED',
      badgeBg: '#7C3AED',
      cardBg: 'linear-gradient(135deg, #FFFFFF 50%, #FAF5FF 100%)',
      borderColor: '#EDE9FE',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
          <path d="m8.5 8.5 7 7" />
        </svg>
      ),
    },
    {
      id: 2,
      badge: '',
      number: '100+',
      tag: 'Countries Presence',
      color: '#F59E0B',
      badgeBg: '#F59E0B',
      cardBg: 'linear-gradient(135deg, #FFFFFF 50%, #FFFBEB 100%)',
      borderColor: '#FEF3C7',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3a13 13 0 0 0 0 18 13 13 0 0 0 0-18" />
          <path d="M3 12h18" />
        </svg>
      ),
    },
    {
      id: 3,
      badge: '',
      number: '5',
      tag: 'Manufacturing Sites (USFDA, EUGMP,\nMAPA, Turkish GMP)',
      color: '#0D9488',
      badgeBg: '#0D9488',
      cardBg: 'linear-gradient(135deg, #FFFFFF 50%, #F0FDFA 100%)',
      borderColor: '#CCFBF1',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
          <path d="M17 18h1" />
          <path d="M12 18h1" />
          <path d="M7 18h1" />
        </svg>
      ),
    },
    {
      id: 4,
      badge: '',
      number: '300+',
      tag: 'Field force strength',
      color: '#10B981',
      badgeBg: '#10B981',
      cardBg: 'linear-gradient(135deg, #FFFFFF 50%, #F0FDF4 100%)',
      borderColor: '#DCFCE7',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
          <polyline points="16 7 22 7 22 13" />
        </svg>
      ),
    },
    {
      id: 5,
      badge: '',
      number: '85+',
      tag: 'Formulations under development',
      color: '#0284C7',
      badgeBg: '#0284C7',
      cardBg: 'linear-gradient(135deg, #FFFFFF 50%, #F0F9FF 100%)',
      borderColor: '#BAE6FD',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 2v7.31L4.69 18.5A2 2 0 0 0 6.4 21.5h11.2a2 2 0 0 0 1.71-3L14 9.31V2" />
          <line x1="8.5" y1="2" x2="15.5" y2="2" />
          <line x1="7" y1="15" x2="17" y2="15" />
        </svg>
      ),
    },
  ];

  const categoryCards = [
    {
      id: 1,
      title: 'Cattle',
      desc: 'Committed to continuous improvement by understanding customer needs and expectations, while delivering innovative solutions and services.',
      img: cattleImg,
    },
    {
      id: 2,
      title: 'Poultry',
      desc: 'Partnering with farmers and feed mill owners to support feed cost optimization, improved animal health, and enhanced productivity through an R&D-driven product portfolio and technical expertise.',
      img: poultryImg,
    },
    {
      id: 3,
      title: 'Companion',
      desc: 'Empowering pet owners and veterinary professionals with science-backed nutrition and innovative solutions designed to improve companion animal health, wellbeing, and quality of life.',
      img: companionImg,
    },
  ];

  return (
    <section className="animal-pageinfo-section" aria-label="Animal Health Information">
      <div className="animal-pageinfo-container">
        {/* Top Description Box with Logo on Left */}
        <div className="animal-top-desc-box">
          <div className="animal-top-logo-col">
            <img
              src={aliviraFullLogo}
              alt="Alivira Animal Health Logo"
              className="animal-top-alivira-logo"
            />
          </div>
          <div className="animal-top-text-col">
            <p className="animal-top-paragraph">
              Viyash, through its wholly owned subsidiary Alivira Animal Health Limited, operates a fully backward-integrated animal health formulations business with portfolio covering cattle, poultry, swine and companion animals.
            </p>
            <p className="animal-top-paragraph">
              Alivira has also built long-term partnerships with industry leaders to collaborate on manufacturing and distribution of finished products.
            </p>
            <p className="animal-top-paragraph">
              We have manufacturing facilities in India, Turkey, Spain and Brazil, with front-end presence in key markets serving Europe, LATAM, Middle East and the US.
            </p>
          </div>
        </div>

        {/* Middle Stat Cards Grid */}
        <div className="animal-stat-cards-grid">
          {statCards.map((card) => (
            <div
              key={card.id}
              className={`animal-stat-card animal-stat-card--${card.id}`}
              style={{
                background: card.cardBg,
                borderColor: card.borderColor,
              }}
            >
              {/* Top Row: Number on left, Icon on right */}
              <div className="animal-stat-card-header">
                <span
                  className="animal-stat-number"
                  style={{ color: card.color }}
                >
                  {card.number}
                </span>
                <div
                  className="animal-stat-icon-wrapper"
                  style={{ color: card.color }}
                  aria-hidden="true"
                >
                  {card.icon}
                </div>
              </div>

              {/* Title / Description */}
              <div className="animal-stat-card-body">
                <span className="animal-stat-tag">{card.tag}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Visit Alivira Button */}
        <a
          href="https://alivira.co.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="animal-alivira-btn"
          title="Visit Alivira Website"
        >
          <img
            src={aliviraLogo}
            alt="Alivira Logo"
            className="animal-alivira-btn-logo"
          />
          <span>Visit Alivira</span>
        </a>

        {/* Bottom Category Cards Grid */}
        <div className="animal-category-cards-grid">
          {categoryCards.map((cat) => (
            <div key={cat.id} className="animal-image-card">
              <div className="animal-image-wrapper">
                <img src={cat.img} alt={cat.title} className="animal-card-img" />
              </div>
              <div className="animal-card-body">
                <h3 className="animal-card-title">{cat.title}</h3>
                <p className="animal-card-desc">{cat.desc}</p>
                <button type="button" className="animal-card-btn">
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PageInfo;
