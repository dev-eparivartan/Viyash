import React from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './Engine.css';
import mapImg from './assets/map-org.png';

const Engine = () => {
  const capabilitiesList = [
    {
      title: 'High-Potency Reactions',
      desc: 'Expert handling of highly active chemical processes utilizing advanced containment infrastructure and process controls.',
    },
    {
      title: 'Best-in-Class Analytical Center',
      desc: 'Equipped with state-of-the-art diagnostic and testing equipment conforming strictly to ICH and USP specifications.',
    },
    {
      title: 'Process Safety Lab',
      desc: 'Dedicated safety modeling including thermal analysis and reaction calorimetry to guarantee safe scale-up transition to commercial manufacturing.',
    },
    {
      title: 'Complex Molecules & Iron Complexes',
      desc: 'Robust design paradigms for complex API structures including iron sucrose, iron carboxymaltose, and complex metallic molecules.',
    },
  ];

  const rdStatCardsData = [
    {
      id: 1,
      badge: 'CENTRES',
      value: '5',
      title: 'R&D Centres',
      tag: '1 API + 4 Formulation',
      color: '#0070E0',
      badgeBg: '#0070E0',
      cardBg: 'linear-gradient(135deg, #FFFFFF 50%, #EFF6FF 100%)',
      borderColor: '#DBEAFE',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="19" viewBox="0 0 24 24" fill="none" stroke="#0070E0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 2v7.31L4.69 18.5A2 2 0 0 0 6.41 21h11.18a2 2 0 0 0 1.72-2.5L14 9.31V2"/>
          <line x1="8.5" y1="2" x2="15.5" y2="2"/>
          <line x1="14" y1="9" x2="10" y2="9"/>
        </svg>
      ),
    },
    {
      id: 2,
      badge: 'SCIENTISTS',
      value: '335+',
      title: 'Scientists',
      tag: 'Multi-disciplinary scientific team',
      color: '#9333EA',
      badgeBg: '#9333EA',
      cardBg: 'linear-gradient(135deg, #FFFFFF 50%, #FAF5FF 100%)',
      borderColor: '#EDE9FE',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9333EA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      ),
    },
    {
      id: 3,
      badge: 'PATENTS',
      value: '190+',
      title: 'Patents filed',
      tag: 'Global patent applications',
      color: '#0284C7',
      badgeBg: '#0284C7',
      cardBg: 'linear-gradient(135deg, #FFFFFF 50%, #F0FDFA 100%)',
      borderColor: '#CCFBF1',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="19" viewBox="0 0 24 24" fill="none" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="16" y1="13" x2="8" y2="13"/>
          <line x1="16" y1="17" x2="8" y2="17"/>
        </svg>
      ),
    },
    {
      id: 4,
      badge: 'PORTFOLIO',
      value: '60+',
      title: 'Patents granted',
      tag: 'Active IP portfolio',
      color: '#16A34A',
      badgeBg: '#16A34A',
      cardBg: 'linear-gradient(135deg, #FFFFFF 50%, #F0FDF4 100%)',
      borderColor: '#DCFCE7',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="7"/>
          <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
        </svg>
      ),
    },
  ];

  return (
    <section className="rd-engine-section" aria-label="One R&D">
      {/* Top Part: Title & Description */}
      <div className="rd-engine-top-container">
        <SecHeading
          title={
            <span className="engine-heading-wrapper">
              <span className="engine-heading-main">One R&amp;D</span>
              <span className="engine-heading-sub">
                From API to Formulations<br />
                For Human &amp; Animal Health
              </span>
            </span>
          }
          align="center"
          descAlign="center"
          maxWidth={880}
          desc={
            <p className="engine-top-paragraph">
              From cytotoxic API synthesis to complex sterile formulations, Viyash's R&amp;D network turns molecules into filings working as One team with proven analytical depth and regulatory record.
            </p>
          }
        />

        {/* 4 Stat Cards Grid (Matching Reference UI) */}
        <div className="engine-stat-cards-grid">
          {rdStatCardsData.map((card) => (
            <div
              key={card.id}
              className={`engine-stat-card engine-stat-card--${card.badge.toLowerCase()}`}
              style={{
                background: card.cardBg,
                borderColor: card.borderColor,
              }}
            >
              {/* Top Row: Ribbon Badge (left) & Icon Box (right) */}
              <div className="engine-stat-card-header">
                <span
                  className="engine-stat-card-badge"
                  style={{ backgroundColor: card.badgeBg }}
                >
                  {card.badge}
                </span>
                <div
                  className="engine-stat-card-svg-box"
                  style={{ color: card.color }}
                  aria-hidden="true"
                >
                  {card.icon}
                </div>
              </div>

              {/* Card Body: Number, Title, Bullet Tag */}
              <div className="engine-stat-card-body">
                <div
                  className="engine-stat-card-value"
                  style={{ color: card.color }}
                >
                  {card.value}
                </div>
                <h4 className="engine-stat-card-title">{card.title}</h4>
                {card.tag && (
                  <div className="engine-stat-card-tag-row">
                    <span className="engine-stat-card-bullet" style={{ color: card.color }} aria-hidden="true">
                      <svg width="6" height="7" viewBox="0 0 6 7" fill="currentColor">
                        <path d="M0.5 0.5L5.5 3.5L0.5 6.5V0.5Z" />
                      </svg>
                    </span>
                    <span className="engine-stat-card-tag-text">{card.tag}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full-Width Global Map Section with Seamless Arch Header */}
      <div className="engine-map-fullwidth-wrapper">
        {/* Floating Stat Arch */}
        {/* <div className="engine-stat-arch">
          <div className="engine-stat-item">
            <div className="stat-top-row">
              <span className="engine-stat-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="20" viewBox="0 0 15 20" fill="none">
                  <path d="M14.7368 7.38789C14.7368 3.30718 11.4384 0 7.36842 0C3.29846 0 0 3.30718 0 7.38789C0 10.426 1.83372 13.0381 4.45012 14.1704L7.36842 20L10.2867 14.1704C12.9031 13.0381 14.7368 10.426 14.7368 7.38789Z" fill="url(#paint0_linear_1556_15278)"/>
                  <path d="M10.8011 7.38779C10.8011 9.28241 9.26923 10.8295 7.36842 10.8295C5.46762 10.8295 3.93579 9.29362 3.93579 7.38779C3.93579 5.48196 5.46762 3.94608 7.36842 3.94608C9.26923 3.94608 10.8011 5.48196 10.8011 7.38779Z" fill="white"/>
                  <defs>
                    <linearGradient id="paint0_linear_1556_15278" x1="5.3558" y1="0.818386" x2="10.3892" y2="17.1114" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#EB6365"/>
                      <stop offset="1" stopColor="#D9292C"/>
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              <span className="stat-num">16+</span>
            </div>
            <span className="stat-label engine-arch-label">State of the art facilities</span>
          </div>

          <div className="engine-stat-divider" />

          <div className="engine-stat-item">
            <div className="stat-top-row">
              <span className="engine-stat-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="23" height="20" viewBox="0 0 23 20" fill="none">
                  <path d="M0.415978 1.47192L5.57571 0L5.99968 9.19951L5.57571 18.391L0.679964 19.9829C0.599523 20.0031 0.515559 20.0046 0.434418 19.9876C0.353277 19.9705 0.27708 19.9352 0.211585 19.8843C0.14609 19.8335 0.0930101 19.7684 0.0563554 19.694C0.0197006 19.6196 0.000430211 19.5379 0 19.455V1.99989C0 1.75191 0.175991 1.53592 0.415978 1.47192ZM11.1834 1.59992L16.7751 0L17.1991 9.19951L16.7911 18.399L11.1834 19.9989L10.3995 10.7994L11.1834 1.59992Z" fill="white"/>
                  <path d="M11.1834 1.59992L5.57571 0V18.391L11.1834 19.9989V1.59992ZM21.9191 1.47192L16.7751 0L16.7754 18.399L21.6471 19.9829C21.9911 20.0709 22.3271 19.807 22.3271 19.455V1.99989C22.3271 1.75191 22.1591 1.53592 21.9191 1.47192Z" fill="#E6E6E6"/>
                  <path d="M1.56032 2.6718L5.57611 1.59985L6.40007 9.19945L5.57611 16.7991L1.84831 17.935C1.76685 17.9575 1.68129 17.9609 1.59829 17.945C1.5153 17.9291 1.43709 17.8942 1.36976 17.8431C1.30243 17.792 1.24778 17.7261 1.21008 17.6505C1.17237 17.5748 1.15261 17.4915 1.15234 17.407V3.19977C1.15234 2.95178 1.32033 2.73579 1.56032 2.6718ZM11.1518 3.19977L16.7755 1.61585L17.5995 9.19945L16.7755 16.7911L11.1518 18.391L10.3995 10.7994L11.1518 3.19977Z" fill="#00A6ED"/>
                  <path d="M11.1518 3.19977L5.57597 1.61585V16.7911L11.1518 18.391V3.19977ZM20.7512 2.6718L16.7755 1.61585L16.7754 16.8151L20.4632 17.951C20.8152 18.047 21.1591 17.783 21.1591 17.423V3.19977C21.1591 2.95178 20.9912 2.73579 20.7512 2.6718Z" fill="#0074BA"/>
                  <path d="M9.85536 10.1116L10.2793 9.68764C10.3369 9.63725 10.4073 9.60685 10.4729 9.57725L10.4953 9.56765H10.8393C11.0153 9.56765 11.1593 9.42366 11.1593 9.24767V9.09568C11.1593 8.91968 11.0153 8.77569 10.8393 8.77569H10.6873C10.5113 8.77569 10.3673 8.6317 10.3673 8.45571V7.50376C10.3673 7.32777 10.5113 7.18377 10.6873 7.18377H10.8393C11.0153 7.18377 11.1593 7.03978 11.1593 6.86379V6.7118C11.1593 6.53581 11.3033 6.39182 11.4793 6.39182H12.6312C12.7112 6.39182 12.7912 6.36782 12.8472 6.31182L14.2471 5.05589C14.3111 4.99189 14.3511 4.9039 14.3511 4.8159V4.7919C14.3511 4.35192 14.7111 3.99194 15.1511 3.99194H15.4711C15.7351 3.99194 15.951 4.20793 15.951 4.47192C15.951 4.64791 16.095 4.7919 16.271 4.7919H17.223C17.399 4.7919 17.543 4.64791 17.543 4.47192V4.31993C17.543 4.14394 17.6869 3.99994 17.8629 3.99994H17.8949C18.5749 3.99994 19.1349 4.55191 19.1349 5.23988V6.7918C19.1349 7.01578 18.9589 7.19177 18.7349 7.19177C18.5109 7.19177 18.3349 7.01578 18.3349 6.7918V6.7118C18.3349 6.53581 18.1909 6.39182 18.0149 6.39182H17.8629C17.6869 6.39182 17.543 6.53581 17.543 6.7118V7.66375C17.543 7.83974 17.6869 7.98373 17.8629 7.98373C17.9153 7.98384 17.9668 7.99678 18.013 8.02143C18.0591 8.04608 18.0986 8.08168 18.1278 8.12511C18.157 8.16854 18.1751 8.21847 18.1805 8.27053C18.186 8.32259 18.1786 8.37519 18.1589 8.42371L17.455 10.1756C17.407 10.2956 17.287 10.3756 17.159 10.3756H16.263C16.087 10.3756 15.943 10.2316 15.943 10.0556V9.90363C15.943 9.72764 15.799 9.58365 15.6231 9.58365H15.4711C15.2951 9.58365 15.1511 9.72764 15.1511 9.90363V10.0556C15.1511 10.2316 15.0071 10.3756 14.8311 10.3756H14.6791C14.5031 10.3756 14.3591 10.2316 14.3591 10.0556V9.90363C14.3591 9.72764 14.2151 9.58365 14.0391 9.58365H13.8871C13.7112 9.58365 13.5672 9.72764 13.5672 9.90363V10.3036C13.5672 10.3516 13.5592 10.3996 13.5352 10.4476L12.8072 11.9115C12.7832 11.9595 12.7752 12.0075 12.7752 12.0555V13.0475C12.7752 13.3914 12.6392 13.7194 12.3992 13.9594L12.0712 14.2874C12.041 14.3182 12.0049 14.3426 11.9651 14.3591C11.9252 14.3756 11.8824 14.3839 11.8393 14.3834H11.4953C11.3193 14.3834 11.1753 14.2394 11.1753 14.0634V12.3115C11.1753 12.1355 11.0313 11.9915 10.8553 11.9915H10.5113C10.4682 11.992 10.4254 11.9837 10.3855 11.9672C10.3457 11.9507 10.3095 11.9263 10.2793 11.8955L9.85536 11.4715C9.67937 11.2956 9.57538 11.0476 9.57538 10.7916C9.57538 10.5356 9.67137 10.2956 9.85536 10.1116ZM7.1755 14.7914C7.1755 15.0154 6.99951 15.1914 6.77552 15.1914C6.55954 15.1914 6.37554 15.0154 6.39154 14.8154V13.7194C6.39217 13.6867 6.3861 13.6543 6.37372 13.624C6.36134 13.5937 6.3429 13.5663 6.31955 13.5434L6.01556 13.2395C5.74358 12.9675 5.59159 12.5915 5.59159 12.2075V11.3116C5.59221 11.2789 5.58614 11.2464 5.57376 11.2161C5.56138 11.1859 5.54295 11.1584 5.51959 11.1356L4.51964 10.1356C4.41245 10.0284 4.23886 9.90923 4.05087 9.78044C3.65169 9.50605 3.19171 9.19087 3.19171 8.86369V6.97579C3.19171 6.82219 3.32371 6.6822 3.4205 6.57981C3.5197 6.47341 3.58209 6.40782 3.4237 6.40782C3.27171 6.40782 3.12772 6.47181 3.02372 6.57581L2.01577 7.58375C1.85578 7.73575 1.5918 7.63175 1.5918 7.40776V7.30377C1.5918 7.23977 1.6158 7.17578 1.66379 7.12778L1.85578 6.93579C2.19177 6.59981 2.38375 6.13583 2.38375 5.65586V5.35987C2.38375 5.05589 2.63174 4.8079 2.93573 4.8079H3.4317C3.73568 4.8079 3.98367 5.05589 3.98367 5.35987C3.98367 5.49586 4.09566 5.60786 4.23166 5.60786H4.31165C4.67963 5.60786 5.03162 5.45587 5.2796 5.18388L5.77558 4.64791C6.15956 4.23993 6.69553 4.00794 7.2555 4.00794H8.53543C9.1114 4.00794 9.57538 4.47192 9.57538 5.04789C9.57538 5.40787 9.43138 5.75185 9.1754 6.00784L8.84741 6.33582C8.82406 6.3587 8.80562 6.38612 8.79324 6.41638C8.78086 6.44664 8.7748 6.47912 8.77542 6.51181V6.8078C8.77542 7.03178 8.59943 7.20777 8.37544 7.20777C8.15145 7.20777 7.97546 7.03178 7.97546 6.8078V5.20788C7.97546 4.98389 7.79947 4.8079 7.57548 4.8079C7.35149 4.8079 7.1755 4.98389 7.1755 5.20788V5.35987C7.1755 5.49586 7.06351 5.60786 6.92752 5.60786H6.30355C6.15956 5.60786 6.04756 5.71985 6.05556 5.86384L6.07156 6.14383C6.07956 6.27982 5.96757 6.39982 5.82357 6.39982C5.68758 6.39982 5.57559 6.51181 5.57559 6.6478V6.7998C5.57559 7.02378 5.75158 7.19977 5.97557 7.19977C6.19955 7.19977 6.37554 7.02378 6.37554 6.7998C6.37554 6.57581 6.55154 6.39982 6.77552 6.39982C6.99951 6.39982 7.1755 6.57581 7.1755 6.7998V7.09578C7.1755 7.15978 7.1995 7.22377 7.2475 7.27177L7.79947 7.82374C7.89546 7.91974 7.89546 8.07973 7.79947 8.17572L7.56748 8.40771C7.31949 8.6557 6.97551 8.79969 6.62353 8.79969C6.48754 8.79969 6.37554 8.91168 6.37554 9.04768V9.19967C6.37554 9.42366 6.19955 9.59965 5.97557 9.59965C5.75158 9.59965 5.57559 9.42366 5.57559 9.19967V9.04768C5.57559 8.91168 5.46359 8.79969 5.3276 8.79969H5.02362C4.88762 8.79969 4.77563 8.91168 4.77563 9.04768V9.49565C4.77563 9.55965 4.79963 9.62365 4.84763 9.67164L6.30355 11.1276C6.35155 11.1756 6.41554 11.1996 6.47954 11.1996H6.83152C7.05551 11.1996 7.2795 11.2476 7.47949 11.3516L8.41544 11.8155C8.63943 11.9195 8.77542 12.1435 8.77542 12.3915C8.77542 12.6315 8.63142 12.8555 8.41544 12.9675L7.92746 13.2155C7.46349 13.4474 7.1755 13.9114 7.1755 14.4314V14.7914ZM15.975 11.6075C15.975 11.8555 16.063 12.0955 16.215 12.2875L16.383 12.4875C16.623 12.7835 17.015 12.9195 17.383 12.8315C17.4373 12.8189 17.4858 12.7884 17.5206 12.7448C17.5555 12.7013 17.5746 12.6473 17.575 12.5915V12.2955C17.575 12.1675 17.6709 12.0635 17.7909 12.0475L17.9109 12.0315C18.1589 12.0075 18.3749 12.1995 18.3749 12.4475C18.3749 12.6395 18.5109 12.8155 18.7029 12.8555L18.8789 12.8955C19.0309 12.9275 19.1749 12.8155 19.1749 12.6555V11.9835C19.1749 11.5435 18.8149 11.1836 18.3749 11.1836H17.6869C17.615 11.1836 17.551 11.2156 17.503 11.2636L17.207 11.5915C17.1733 11.6288 17.129 11.655 17.0801 11.6666C17.0312 11.6782 17.9799 11.6746 16.9331 11.6564C16.8862 11.6382 16.846 11.6062 16.8178 11.5646C16.7896 11.523 16.7746 11.4738 16.775 11.4236C16.775 11.2876 16.663 11.1756 16.527 11.1756H16.223C16.087 11.1916 15.975 11.3036 15.975 11.4396V11.6075ZM17.175 15.1994C16.951 15.1994 16.775 15.0234 16.775 14.7994V14.2634C16.775 13.8954 17.071 13.5914 17.439 13.5914H18.7269C18.9749 13.5914 19.1749 13.7914 19.1749 14.0394V14.7994C19.1749 15.0234 18.9989 15.1994 18.7749 15.1994H17.175Z" fill="#00D26A"/>
                </svg>
              </span>
              <span className="stat-num">4</span>
            </div>
            <span className="stat-label engine-arch-label">Continents</span>
          </div>

          <div className="engine-stat-divider" />

          <div className="engine-stat-item">
            <div className="stat-top-row">
              <span className="engine-stat-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path fillRule="evenodd" clipRule="evenodd" d="M3.6933 19.9468C5.13818 19.9748 7.21372 20.0001 9.99992 20.0001C12.7861 20.0001 14.8617 19.9748 16.3065 19.9468C18.1319 19.9113 19.9998 18.7899 19.9998 16.6668C19.9998 14.5437 18.1319 13.4224 16.3061 13.3869C14.8617 13.3589 12.7861 13.3335 9.99992 13.3335C7.21372 13.3335 5.13818 13.3589 3.6933 13.3869C1.86843 13.4224 0 14.5442 0 16.6668C0 18.7899 1.86799 19.9113 3.6933 19.9468Z" fill="#2859C5"/>
                  <path fillRule="evenodd" clipRule="evenodd" d="M4.66723 18.0001C4.31361 18.0001 3.97447 17.8597 3.72443 17.6096C3.47438 17.3596 3.33391 17.0204 3.33391 16.6668C3.33391 16.3132 3.47438 15.9741 3.72443 15.724C3.97447 15.474 4.31361 15.3335 4.66723 15.3335C5.02085 15.3335 5.35998 15.474 5.61003 15.724C5.86008 15.9741 6.00055 16.3132 6.00055 16.6668C6.00055 17.0204 5.86008 17.3596 5.61003 17.6096C5.35998 17.8597 5.02085 18.0001 4.66723 18.0001ZM8.6672 16.6668C8.6672 17.0204 8.80767 17.3596 9.05772 17.6096C9.30777 17.8597 9.6469 18.0001 10.0005 18.0001C10.3541 18.0001 10.6933 17.8597 10.9433 17.6096C11.1934 17.3596 11.3338 17.0204 11.3338 16.6668C11.3338 16.3132 11.1934 15.9741 10.9433 15.724C10.6933 15.474 10.3541 15.3335 10.0005 15.3335C9.6469 15.3335 9.30777 15.474 9.05772 15.724C8.80767 15.9741 8.6672 16.3132 8.6672 16.6668ZM15.3338 18.0001C14.9802 18.0001 14.6411 17.8597 14.391 17.6096C14.141 17.3596 14.0005 17.0204 14.0005 16.6668C14.0005 16.3132 14.141 15.9741 14.391 15.724C14.6411 15.474 14.9802 15.3335 15.3338 15.3335C15.6874 15.3335 16.0266 15.474 16.2766 15.724C16.5267 15.9741 16.6671 16.3132 16.6671 16.6668C16.6671 17.0204 16.5267 17.3596 16.2766 17.6096C16.0266 17.8597 15.6874 18.0001 15.3338 18.0001Z" fill="#8FBFFA"/>
                  <path d="M9.99942 12.0002C7.35233 12.0002 5.4919 11.9304 4.31591 11.8633C3.07459 11.7922 2.0466 10.8797 1.92615 9.6015C1.8466 8.75929 1.77727 7.57352 1.77727 6.0002C1.77727 4.42688 1.8466 3.24111 1.92615 2.39889C2.0466 1.12068 3.07459 0.207798 4.31591 0.137132C5.4919 0.0704658 7.35233 0.000244141 9.99942 0.000244141C12.6465 0.000244141 14.5069 0.0700214 15.6829 0.137132C16.9243 0.208243 17.9523 1.12068 18.0727 2.39889C18.1523 3.24111 18.2216 4.42732 18.2216 6.0002C18.2216 7.57307 18.1523 8.75929 18.0727 9.6015C17.9523 10.8797 16.9243 11.7926 15.6829 11.8633C14.5069 11.9299 12.6465 12.0002 9.99942 12.0002Z" fill="#8FBFFA"/>
                  <path d="M12.2091 0.0179342C12.1813 1.1752 12.1289 2.33174 12.0522 3.4868C12.0472 3.56291 12.0223 3.63638 11.9802 3.69996C11.9381 3.76355 11.8801 3.81505 11.812 3.84937C11.7438 3.8837 11.6679 3.89968 11.5918 3.89572C11.5156 3.89176 11.4418 3.868 11.3776 3.82679L10.1194 3.02813C10.0838 3.00552 10.0424 2.99352 10.0003 2.99352C9.95807 2.99352 9.91676 3.00552 9.88114 3.02813L8.62338 3.82679C8.55917 3.86822 8.48525 3.89216 8.40895 3.89623C8.33265 3.90031 8.2566 3.88438 8.18835 3.85003C8.12009 3.81568 8.062 3.76409 8.01981 3.70038C7.97762 3.63667 7.95281 3.56305 7.94783 3.4868C7.87111 2.33159 7.8188 1.1749 7.79094 0.0174898C9.26357 -0.00597714 10.7365 -0.005829 12.2091 0.0179342Z" fill="#2859C5"/>
                  <path fillRule="evenodd" clipRule="evenodd" d="M10.6659 9.11138C10.6659 8.93457 10.7362 8.76501 10.8612 8.63998C10.9862 8.51496 11.1558 8.44472 11.3326 8.44472H14.8881C15.0649 8.44472 15.2345 8.51496 15.3595 8.63998C15.4846 8.76501 15.5548 8.93457 15.5548 9.11138C15.5548 9.28819 15.4846 9.45776 15.3595 9.58278C15.2345 9.70781 15.0649 9.77804 14.8881 9.77804H11.3326C11.1558 9.77804 10.9862 9.70781 10.8612 9.58278C10.7362 9.45776 10.6659 9.28819 10.6659 9.11138ZM11.9993 6.44474C11.9993 6.26793 12.0695 6.09836 12.1945 5.97334C12.3195 5.84831 12.4891 5.77808 12.6659 5.77808H14.8881C15.0649 5.77808 15.2345 5.84831 15.3595 5.97334C15.4846 6.09836 15.5548 6.26793 15.5548 6.44474C15.5548 6.62155 15.4846 6.79111 15.3595 6.91614C15.2345 7.04116 15.0649 7.1114 14.8881 7.1114H12.6659C12.4891 7.1114 12.3195 7.04116 12.1945 6.91614C12.0695 6.79111 11.9993 6.62155 11.9993 6.44474Z" fill="#2859C5"/>
                </svg>
              </span>
              <span className="stat-num">1</span>
            </div>
            <span className="stat-label engine-arch-label">Quality standard.</span>
          </div>
        </div> */}

        {/* Map Graphic Banner */}
        <div className="engine-map-banner">
          <img src={mapImg} alt="One R&D Engine Global Map" className="engine-map-image" />
        </div>
      </div>

      {/* Bottom Container: Core R&D Capabilities */}
      {/* <div className="rd-engine-bottom-container">
        <div className="engine-capabilities-card">
          <div className="engine-cap-header">
            <h3 className="engine-cap-title">Core R&D Capabilities</h3>
            <p className="engine-cap-subtitle">
              Delivering excellence across complex chemical synthesis and safety benchmarks.
            </p>
          </div>

          <div className="engine-cap-divider" />

          <ul className="engine-cap-list">
            {capabilitiesList.map((item, idx) => (
              <li key={idx} className="engine-cap-item">
                <span className="engine-cap-dot" />
                <div className="engine-cap-content">
                  <h4 className="engine-item-title">{item.title}</h4>
                  <p className="engine-item-desc">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div> */}
    </section>
  );
};

export default Engine;
