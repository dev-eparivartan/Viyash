import React, { useState, useEffect } from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './Offices.css';
import buildingImg from './assets/image-1.webp';
import plantImg from './assets/image-2.webp';

const OFFICES = [
  {
    id: 'head-office-registered-office',
    chips: [
      { text: 'Corporate HQ', theme: 'blue' },
      { text: 'Registered Office', theme: 'green' },
    ],
    title: 'Head Office / Registered Office - India',
    images: [buildingImg, plantImg],
    theme: 'blue',
    company: 'Viyash Scientific Limited',
    address: [
      "Plot No. 290, Srivalli's Corporate,",
      'Road No. 6, Madhapur, Hyderabad - 500081,',
      'Telangana State, India.',
    ],
    phone: '+91 40 2363 5000',
    email: 'info@viyash.com',
    mapsUrl: 'https://maps.google.com/?q=Plot+No.290+Srivallis+Corporate+Madhapur+Hyderabad',
  },
  {
    id: 'thane-office',
    chips: [{ text: 'Corporate Office', theme: 'blue' }],
    title: 'Thane Office',
    images: [buildingImg],
    theme: 'blue',
    company: 'Viyash Scientific Limited',
    address: [
      '301, 3rd Floor, Dosti Pinnacle,',
      'Plot No. E7, Road No. 22, Wagle Industrial Estate,',
      'Thane (W), Mumbai - 400 604, Maharashtra, India.',
    ],
    phone: '+91 22 4111 4777',
    email: 'info@viyash.com',
    mapsUrl: 'https://maps.google.com/?q=Dosti+Pinnacle+Wagle+Industrial+Estate+Thane',
  },
  {
    id: 'rd-center',
    chips: [{ text: 'R&D Center', theme: 'green' }],
    title: 'R&D Center',
    images: [plantImg],
    theme: 'green',
    company: 'Viyash Scientific Limited',
    address: [
      'Plot No. 89/A, Phase - I, IDA Jeedimetla,',
      'Quthbullapur, Medchal - Malkajgiri (Dist.)',
      '- 500055, Telangana State, India.',
    ],
    phone: '+91 40 4455 1234',
    email: 'info@viyash.com',
    mapsUrl: 'https://maps.google.com/?q=Viyash+Scientific+Limited+Jeedimetla',
  },
];

const LocationPinIcon = () => (
  <svg
    className="office-info-icon"
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M13.3346 6.66732C13.3346 9.99598 9.64197 13.4627 8.40197 14.5333C8.28645 14.6202 8.14583 14.6672 8.0013 14.6672C7.85677 14.6672 7.71615 14.6202 7.60064 14.5333C6.36064 13.4627 2.66797 9.99598 2.66797 6.66732C2.66797 5.25283 3.22987 3.89628 4.23007 2.89608C5.23026 1.89589 6.58681 1.33398 8.0013 1.33398C9.41579 1.33398 10.7723 1.89589 11.7725 2.89608C12.7727 3.89628 13.3346 5.25283 13.3346 6.66732Z"
      stroke="currentColor"
      strokeWidth="1.33333"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8 8.66602C9.10457 8.66602 10 7.77059 10 6.66602C10 5.56145 9.10457 4.66602 8 4.66602C6.89543 4.66602 6 5.56145 6 6.66602C6 7.77059 6.89543 8.66602 8 8.66602Z"
      stroke="currentColor"
      strokeWidth="1.33333"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PhoneIcon = () => (
  <svg
    className="office-info-icon"
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M14.665 11.2807V13.2807C14.6657 13.4664 14.6277 13.6502 14.5533 13.8203C14.479 13.9904 14.3699 14.1431 14.233 14.2686C14.0962 14.3941 13.9347 14.4897 13.7588 14.5492C13.5829 14.6087 13.3966 14.6308 13.2117 14.614C11.1602 14.3911 9.18966 13.6901 7.45833 12.5674C5.84755 11.5438 4.48189 10.1782 3.45833 8.56738C2.33165 6.82819 1.63049 4.84805 1.41166 2.78738C1.395 2.60303 1.41691 2.41722 1.47599 2.2418C1.53508 2.06637 1.63004 1.90518 1.75484 1.76846C1.87964 1.63175 2.03153 1.52252 2.20086 1.44773C2.37018 1.37294 2.55322 1.33422 2.73833 1.33405H4.73833C5.06187 1.33086 5.37552 1.44543 5.62084 1.6564C5.86615 1.86737 6.02638 2.16035 6.07166 2.48072C6.15608 3.12076 6.31263 3.7492 6.53833 4.35405C6.62802 4.59266 6.64744 4.85199 6.59427 5.1013C6.5411 5.35061 6.41757 5.57946 6.23833 5.76072L5.39166 6.60738C6.3407 8.27641 7.72263 9.65835 9.39166 10.6074L10.2383 9.76072C10.4196 9.58147 10.6484 9.45795 10.8977 9.40478C11.1471 9.35161 11.4064 9.37102 11.645 9.46072C12.2498 9.68642 12.8783 9.84297 13.5183 9.92738C13.8422 9.97307 14.1379 10.1362 14.3494 10.3857C14.5608 10.6352 14.6731 10.9538 14.665 11.2807Z"
      stroke="currentColor"
      strokeWidth="1.33333"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MailIcon = () => (
  <svg
    className="office-info-icon"
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M13.332 2.66602H2.66536C1.92898 2.66602 1.33203 3.26297 1.33203 3.99935V11.9993C1.33203 12.7357 1.92898 13.3327 2.66536 13.3327H13.332C14.0684 13.3327 14.6654 12.7357 14.6654 11.9993V3.99935C14.6654 3.26297 14.0684 2.66602 13.332 2.66602Z"
      stroke="currentColor"
      strokeWidth="1.33333"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14.6654 4.66602L8.68536 8.46602C8.47955 8.59497 8.24158 8.66336 7.9987 8.66336C7.75582 8.66336 7.51785 8.59497 7.31203 8.46602L1.33203 4.66602"
      stroke="currentColor"
      strokeWidth="1.33333"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const OfficeCardBanner = ({ office }) => {
  const images = office.images || [];
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (images.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % images.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [images.length, isPaused]);

  const handlePrev = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIdx((prev) => (prev + 1) % images.length);
  };

  return (
    <div
      className="office-card-image"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Slides */}
      <div className="office-carousel-slides">
        {images.map((img, idx) => (
          <div
            key={idx}
            className={`office-carousel-slide ${idx === currentIdx ? 'active' : ''}`}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}
      </div>

      <div className="office-card-gradient" />

      {/* Chips Header */}
      <div className="office-chips-group">
        {office.chips.map((chip, idx) => (
          <span key={idx} className={`office-chip office-chip--${chip.theme}`}>
            {chip.text}
          </span>
        ))}
      </div>

      {/* Carousel Controls if multiple images */}
      {images.length > 1 && (
        <>
          <button
            type="button"
            className="office-carousel-btn office-carousel-btn--prev"
            onClick={handlePrev}
            aria-label="Previous office image"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            type="button"
            className="office-carousel-btn office-carousel-btn--next"
            onClick={handleNext}
            aria-label="Next office image"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
          <div className="office-carousel-dots">
            {images.map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                className={`office-carousel-dot ${dotIdx === currentIdx ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setCurrentIdx(dotIdx);
                }}
                aria-label={`Go to image ${dotIdx + 1}`}
              />
            ))}
          </div>
        </>
      )}

      {/* Title */}
      <h3 className="office-image-title">{office.title}</h3>
    </div>
  );
};

const Offices = () => {
  return (
    <section className="offices-section" aria-label="Our Offices">
      <div className="offices-structure">
        {/* Section Heading */}
        <SecHeading
          title="Our Office"
          description="Reach our corporate and registered offices for formal communications"
          descAlign="center"
        />

        {/* Office Cards Grid */}
        <div className="offices-grid">
          {OFFICES.map((office) => (
            <article
              key={office.id}
              className={`office-card office-card--${office.theme}`}
            >
              {/* Card Image Banner / Carousel */}
              <OfficeCardBanner office={office} />

              {/* Bottom Card Content */}
              <div className="office-card-content">
                {/* Location Info */}
                <div className="office-info-row office-info-row--location">
                  <LocationPinIcon />
                  <div className="office-location-text">
                    <p className="office-company-name">{office.company}</p>
                    {office.address.map((line, idx) => (
                      <p key={idx} className="office-address-line">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Phone */}
                <div className="office-info-row">
                  <PhoneIcon />
                  <a
                    href={`tel:${office.phone.replace(/\s+/g, '')}`}
                    className="office-phone-link"
                  >
                    {office.phone}
                  </a>
                </div>

                {/* Email */}
                <div className="office-info-row">
                  <MailIcon />
                  <a
                    href={`mailto:${office.email}`}
                    className="office-email-link"
                  >
                    {office.email}
                  </a>
                </div>

                {/* Google Maps Button */}
                <a
                  href={office.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="office-maps-btn"
                >
                  <LocationPinIcon />
                  <span>View on Google Maps</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Offices;
