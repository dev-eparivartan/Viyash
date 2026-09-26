import React from 'react';
import './PageInfo.css';
import cattleImg from './assets/image-1.webp';
import poultryImg from './assets/image-2.webp';
import companionImg from './assets/image-3.webp';

const PageInfo = () => {
  const statCards = [
    {
      id: 1,
      number: '140+',
      tag: 'Finished Drug Formulations',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <g clipPath="url(#clip0_pill)">
            <path
              d="M7.00065 13.6673L13.6673 7.00065C13.9788 6.69537 14.2267 6.33136 14.3967 5.92967C14.5667 5.52798 14.6553 5.09658 14.6575 4.66042C14.6597 4.22426 14.5754 3.79198 14.4095 3.3886C14.2436 2.98521 13.9994 2.61871 13.691 2.3103C13.3826 2.00188 13.0161 1.75766 12.6127 1.59177C12.2093 1.42587 11.7771 1.34159 11.3409 1.34379C10.9047 1.34599 10.4733 1.43464 10.0716 1.6046C9.66995 1.77456 9.30594 2.02247 9.00065 2.33399L2.33399 9.00065C2.02247 9.30594 1.77456 9.66995 1.6046 10.0716C1.43464 10.4733 1.34599 10.9047 1.34379 11.3409C1.34159 11.7771 1.42587 12.2093 1.59177 12.6127C1.75766 13.0161 2.00188 13.3826 2.3103 13.691C2.61871 13.9994 2.98521 14.2436 3.3886 14.4095C3.79198 14.5754 4.22426 14.6597 4.66042 14.6575C5.09658 14.6553 5.52798 14.5667 5.92967 14.3967C6.33136 14.2267 6.69537 13.9788 7.00065 13.6673Z"
              stroke="#003D7A"
              strokeWidth="1.33333"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M5.66797 5.66602L10.3346 10.3327"
              stroke="#003D7A"
              strokeWidth="1.33333"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <defs>
            <clipPath id="clip0_pill">
              <rect width="16" height="16" fill="white" />
            </clipPath>
          </defs>
        </svg>
      ),
    },
    {
      id: 2,
      number: '100+',
      tag: 'Countries Presence',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="6.66667" stroke="#003D7A" strokeWidth="1.33333" />
          <path d="M1.33398 8H14.6673" stroke="#003D7A" strokeWidth="1.33333" />
          <path
            d="M8 1.33301C9.66667 3.33301 10.6667 5.66634 10.6667 7.99967C10.6667 10.333 9.66667 12.6663 8 14.6663C6.33333 12.6663 5.33333 10.333 5.33333 7.99967C5.33333 5.66634 6.33333 3.33301 8 1.33301Z"
            stroke="#003D7A"
            strokeWidth="1.33333"
          />
        </svg>
      ),
    },
    {
      id: 3,
      number: '5',
      tag: 'Manufacturing Sites (USFDA, EUGMP, MAPA, Turkish GMP)',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M1.33398 14.667H14.6673V6.66699L10.6673 9.33366V4.66699L6.66732 7.33366V2.66699L1.33398 5.33366V14.667Z"
            stroke="#003D7A"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      id: 4,
      number: '300+',
      tag: 'Field force strength',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M14.6673 4.66699L9.00065 10.3337L5.66732 7.00033L1.33398 11.3337"
            stroke="#003D7A"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.667 4.66699H14.667V8.66699"
            stroke="#003D7A"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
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
        {/* Top Description Box */}
        <div className="animal-top-desc-box">
          <p className="animal-top-paragraph">
            Viyash has a fully backward-integrated animal health formulations business, with a portfolio spanning across cattle, poultry and companion animals.
          </p>
          <p className="animal-top-paragraph">
            We have also built long term partnerships with industry leaders for collaboration across manufacturing and distribution of finished products.
          </p>
          <p className="animal-top-paragraph">
            Viyash has manufacturing facilities in India, Turkey, Spain and Brazil, with front-end presence in key markets serving Europe, LATAM, Australia and the US.
          </p>
        </div>

        {/* Middle Stat Cards Grid */}
        <div className="animal-stat-cards-grid">
          {statCards.map((card) => (
            <div key={card.id} className="animal-stat-card">
              <div className="animal-stat-svg-card">{card.icon}</div>
              <div className="animal-stat-text-box">
                <span className="animal-stat-number">{card.number}</span>
                <span className="animal-stat-tag">{card.tag}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Visit Alivira Button */}
        <a
          href="https://alivira.com"
          target="_blank"
          rel="noopener noreferrer"
          className="animal-alivira-btn"
          title="Visit Alivira Website"
        >
          Visit Alivira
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
