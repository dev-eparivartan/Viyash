import React from 'react';
import './Glance.css';
import viyashIcon from './assets/viyash-iocn.png';

// Dynamic cards data with exact SVGs and gradients
const defaultGlanceData = [
  {
    id: 'business-segments',
    title: '3',
    tag: 'Business Segments',
    wave: (
      <svg xmlns="http://www.w3.org/2000/svg" width="320" height="10" viewBox="0 0 320 10" preserveAspectRatio="none" fill="none" className="glance-card-wave">
        <path d="M-2 10V2.02532C12.8005 2.02532 12.8005 4.68354 27.6009 4.68354C42.2488 4.68354 42.2488 4.81013 57.0493 4.81013C71.8498 4.81013 71.8498 2.91139 86.6502 2.91139C101.451 2.91139 101.451 0.126582 116.251 0.126582C130.899 0.126582 130.899 2.53165 145.7 2.53165C160.5 2.53165 160.5 0.126582 175.3 0.126582C190.101 0.126582 190.101 4.55696 204.749 4.55696C219.549 4.55696 219.549 0.126582 234.35 0.126582C249.15 0.126582 249.15 4.55696 263.951 4.55696C278.751 4.55696 278.751 0 293.399 0C308.2 0 308.2 1.13924 323 1.13924V10H-2Z" fill="url(#wave_grad_1)"/>
        <defs>
          <linearGradient id="wave_grad_1" x1="160.5" y1="0" x2="160.5" y2="10" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2961D9" stopOpacity="0"/>
            <stop offset="1" stopColor="#2961D9"/>
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    id: 'countries',
    title: '150+',
    tag: 'Countries',
    wave: (
      <svg xmlns="http://www.w3.org/2000/svg" width="320" height="10" viewBox="0 0 320 10" preserveAspectRatio="none" fill="none" className="glance-card-wave glance-card-wave-flip">
        <path d="M320 10V4.73118C305.455 4.73118 305.455 1.93548 290.909 1.93548C276.364 1.93548 276.364 2.58065 261.818 2.58065C247.273 2.58065 247.273 2.68817 232.727 2.68817C218.182 2.68817 218.182 5.05376 203.636 5.05376C189.091 5.05376 189.091 3.44086 174.545 3.44086C160 3.44086 160 2.25806 145.455 2.25806C130.909 2.25806 130.909 3.76344 116.364 3.76344C101.818 3.76344 101.818 4.4086 87.2727 4.4086C72.7273 4.4086 72.7273 2.58065 58.1818 2.58065C43.6364 2.58065 43.6364 0 29.0909 0C14.5454 0 14.5454 0.860215 0 0.860215V10H320Z" fill="url(#wave_grad_2)"/>
        <defs>
          <linearGradient id="wave_grad_2" x1="160" y1="0" x2="160" y2="10" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00A887" stopOpacity="0"/>
            <stop offset="1" stopColor="#00A887"/>
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    id: 'global-customers',
    title: '250+',
    tag: 'Global Customers',
    wave: (
      <svg xmlns="http://www.w3.org/2000/svg" width="320" height="10" viewBox="0 0 320 10" preserveAspectRatio="none" fill="none" className="glance-card-wave glance-card-wave-flip">
        <path d="M320 10V1.02041C305.455 1.02041 305.455 4.89796 290.909 4.89796C276.364 4.89796 276.364 4.08163 261.818 4.08163C247.273 4.08163 247.273 0 232.727 0C218.182 0 218.182 3.67347 203.636 3.67347C189.091 3.67347 189.091 3.97959 174.545 3.97959C160 3.97959 160 1.83673 145.455 1.83673C130.909 1.83673 130.909 2.65306 116.364 2.65306C101.818 2.65306 101.818 2.34694 87.2727 2.34694C72.7273 2.34694 72.7273 0.204082 58.1818 0.204082C43.6364 0.204082 43.6364 1.73469 29.0909 1.73469C14.5454 1.73469 14.5454 2.44898 0 2.44898V10H320Z" fill="url(#wave_grad_3)"/>
        <defs>
          <linearGradient id="wave_grad_3" x1="160" y1="0" x2="160" y2="10" gradientUnits="userSpaceOnUse">
            <stop stopColor="#7A61FF" stopOpacity="0"/>
            <stop offset="1" stopColor="#7A61FF"/>
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    id: 'manufacturing-sites',
    title: '16',
    tag: 'Manufacturing Sites',
    wave: (
      <svg xmlns="http://www.w3.org/2000/svg" width="320" height="10" viewBox="0 0 320 10" preserveAspectRatio="none" fill="none" className="glance-card-wave">
        <path d="M-2 10V2.35294C12.7549 2.35294 12.7549 0.147059 27.5099 0.147059C42.1127 0.147059 42.1127 0 56.8676 0C71.6225 0 71.6225 2.64706 86.3775 2.64706C101.132 2.64706 101.132 1.02941 115.887 1.02941C130.49 1.02941 130.49 3.97059 145.245 3.97059C160 3.97059 160 2.94118 174.755 2.94118C189.51 2.94118 189.51 0.441176 204.113 0.441176C218.868 0.441176 218.868 3.67647 233.623 3.67647C248.377 3.67647 248.377 3.52941 263.132 3.52941C277.887 3.52941 277.887 0.294118 292.49 0.294118C307.245 0.294118 307.245 3.67647 322 3.67647V10H-2Z" fill="url(#wave_grad_4)"/>
        <defs>
          <linearGradient id="wave_grad_4" x1="160" y1="0" x2="160" y2="10" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF6B36" stopOpacity="0"/>
            <stop offset="1" stopColor="#FF6B36"/>
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    id: 'rd-scientists',
    title: '250+',
    tag: 'R&D Scientists',
    wave: (
      <svg xmlns="http://www.w3.org/2000/svg" width="320" height="10" viewBox="0 0 320 10" preserveAspectRatio="none" fill="none" className="glance-card-wave glance-card-wave-flip">
        <path d="M320 10V1.06383C305.455 1.06383 305.455 0 290.909 0C276.364 0 276.364 4.14894 261.818 4.14894C247.273 4.14894 247.273 2.12766 232.727 2.12766C218.182 2.12766 218.182 2.12766 203.636 2.12766C189.091 2.12766 189.091 0.425532 174.545 0.425532C160 0.425532 160 0.851064 145.455 0.851064C130.909 0.851064 130.909 1.91489 116.364 1.91489C101.818 1.91489 101.818 3.40426 87.2727 3.40426C72.7273 3.40426 72.7273 3.08511 58.1818 3.08511C43.6364 3.08511 43.6364 4.46808 29.0909 4.46808C14.5454 4.46808 14.5454 1.06383 0 1.06383V10H320Z" fill="url(#wave_grad_5)"/>
        <defs>
          <linearGradient id="wave_grad_5" x1="160" y1="0" x2="160" y2="10" gradientUnits="userSpaceOnUse">
            <stop stopColor="#E81F8C" stopOpacity="0"/>
            <stop offset="1" stopColor="#E81F8C"/>
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    id: 'skilled-employees',
    title: '3000+',
    tag: 'Skilled Employees',
    wave: (
      <svg xmlns="http://www.w3.org/2000/svg" width="320" height="10" viewBox="0 0 320 10" preserveAspectRatio="none" fill="none" className="glance-card-wave glance-card-wave-flip">
        <path d="M320 10V5.25806C305.455 5.25806 305.455 4.54839 290.909 4.54839C276.364 4.54839 276.364 2.06452 261.818 2.06452C247.273 2.06452 247.273 1.70968 232.727 1.70968C218.182 1.70968 218.182 2.35484 203.636 2.35484C189.091 2.35484 189.091 2.16129 174.545 2.16129C160 2.16129 160 1.58065 145.455 1.58065C130.909 1.58065 130.909 1.64516 116.364 1.64516C101.818 1.64516 101.818 1.77419 87.2727 1.77419C72.7273 1.77419 72.7273 1.09677 58.1818 1.09677C43.6364 1.09677 43.6364 2.06452 29.0909 2.06452C14.5454 2.06452 14.5454 0 0 0V10H320Z" fill="url(#wave_grad_6)"/>
        <defs>
          <linearGradient id="wave_grad_6" x1="160" y1="0" x2="160" y2="10" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4238C9" stopOpacity="0"/>
            <stop offset="1" stopColor="#4238C9"/>
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    id: 'patents-filed',
    title: '175+',
    tag: 'Patents Filed',
    wave: (
      <svg xmlns="http://www.w3.org/2000/svg" width="320" height="10" viewBox="0 0 320 10" preserveAspectRatio="none" fill="none" className="glance-card-wave">
        <path d="M-2 10V0.210526C12.7549 0.210526 12.7549 0.210526 27.5099 0.210526C42.1127 0.210526 42.1127 3.57895 56.8676 3.57895C71.6225 3.57895 71.6225 3.36842 86.3775 3.36842C101.132 3.36842 101.132 0 115.887 0C130.49 0 130.49 2 145.245 2C160 2 160 2.84211 174.755 2.84211C189.51 2.84211 189.51 0.526316 204.113 0.526316C218.868 0.526316 218.868 0.105263 233.623 0.105263C248.377 0.105263 248.377 5.1579 263.132 5.1579C277.887 5.1579 277.887 0.842105 292.49 0.842105C307.245 0.842105 307.245 4.94737 322 4.94737V10H-2Z" fill="url(#wave_grad_7)"/>
        <defs>
          <linearGradient id="wave_grad_7" x1="160" y1="0" x2="160" y2="10" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0FBA82" stopOpacity="0"/>
            <stop offset="1" stopColor="#0FBA82"/>
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    id: 'apis',
    title: '110+',
    tag: 'APIs',
    wave: (
      <svg xmlns="http://www.w3.org/2000/svg" width="320" height="10" viewBox="0 0 320 10" preserveAspectRatio="none" fill="none" className="glance-card-wave glance-card-wave-flip">
        <path d="M320 10V2.8C305.455 2.8 305.455 3.33333 290.909 3.33333C276.364 3.33333 276.364 5.33333 261.818 5.33333C247.273 5.33333 247.273 3.2 232.727 3.2C218.182 3.2 218.182 4.8 203.636 4.8C189.091 4.8 189.091 2.93333 174.545 2.93333C160 2.93333 160 2.93333 145.455 2.93333C130.909 2.93333 130.909 0 116.364 0C101.818 0 101.818 4.4 87.2727 4.4C72.7273 4.4 72.7273 3.46667 58.1818 3.46667C43.6364 3.46667 43.6364 1.06667 29.0909 1.06667C14.5454 1.06667 14.5454 5.06667 0 5.06667V10H320Z" fill="url(#wave_grad_8)"/>
        <defs>
          <linearGradient id="wave_grad_8" x1="160" y1="0" x2="160" y2="10" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F59E0A" stopOpacity="0"/>
            <stop offset="1" stopColor="#F59E0A"/>
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    id: 'drug-registrations',
    title: '1,000+',
    tag: 'Drug products Registrations',
    wave: (
      <svg xmlns="http://www.w3.org/2000/svg" width="320" height="10" viewBox="0 0 320 10" preserveAspectRatio="none" fill="none" className="glance-card-wave">
        <path d="M0 10V2.33333C14.7549 2.33333 14.7549 3.73333 29.5099 3.73333C44.1127 3.73333 44.1127 4.73333 58.8676 4.73333C73.6225 4.73333 73.6225 4.26667 88.3775 4.26667C103.132 4.26667 103.132 2.4 117.887 2.4C132.49 2.4 132.49 4.06667 147.245 4.06667C162 4.06667 162 4.26667 176.755 4.26667C191.51 4.26667 191.51 3.6 206.113 3.6C220.868 3.6 220.868 0.266667 235.623 0.266667C250.377 0.266667 250.377 2.4 265.132 2.4C279.887 2.4 279.887 0.933333 294.49 0.933333C309.245 0.933333 309.245 0 324 0V10H0Z" fill="url(#wave_grad_9)"/>
        <defs>
          <linearGradient id="wave_grad_9" x1="162" y1="0" x2="162" y2="10" gradientUnits="userSpaceOnUse">
            <stop stopColor="#05B5D4" stopOpacity="0"/>
            <stop offset="1" stopColor="#05B5D4"/>
          </linearGradient>
        </defs>
      </svg>
    )
  }
];

const Glance = ({ cards = defaultGlanceData, title = 'Viyash at a glance' }) => {
  return (
    <section className="glance-section" aria-label="Viyash at a glance">
      {/* Header with Title and Decorative Lines/Icon */}
      <div className="glance-header">
        <h2 className="glance-title">{title}</h2>
        <div className="glance-divider" aria-hidden="true">
          <div className="glance-divider-line-left" />
          <img
            src={viyashIcon}
            alt=""
            className="glance-divider-icon"
          />
          <div className="glance-divider-line-right" />
        </div>
      </div>

      {/* Dynamic Grid of Cards with card index classes for custom hover animations */}
      <div className="glance-grid">
        {cards.map((card, index) => (
          <div key={card.id} className={`glance-card glance-card-${index + 1}`}>
            <div className="glance-card-content">
              <h3 className="glance-card-title">{card.title}</h3>
              <p className="glance-card-tag">{card.tag}</p>
            </div>
            <div className="glance-card-wave-container" aria-hidden="true">
              {card.wave}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Glance;
export { defaultGlanceData };
