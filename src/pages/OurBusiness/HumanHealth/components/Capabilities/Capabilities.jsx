import React from 'react';
import SecHeading from '../../../../../components/SecHeading/SecHeading';
import './Capabilities.css';

const Capabilities = () => {
  return (
    <section className="human-capabilities-section" aria-label="APPCO and Capabilities">
      <div className="human-capabilities-container">
        {/* Title using SecHeading */}
        <SecHeading
          title="APPCO and Capabilities"
          description="Built on manufacturing scale, scientific depth, and technical precision"
          align="center"
          descAlign="center"
          maxWidth={800}
        />

        {/* Coming Soon Card Container */}
        <div className="human-capabilities-card">
          <div className="human-capabilities-icon-box">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M25.13 17.5H19.8333C19.2145 17.5 18.621 17.7458 18.1834 18.1834C17.7458 18.621 17.5 19.2145 17.5 19.8333V25.13"
                stroke="#003D7A"
                strokeWidth="2.33333"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M8.16797 3.89648V5.83315C8.16797 6.76141 8.53672 7.65165 9.1931 8.30802C9.84947 8.9644 10.7397 9.33315 11.668 9.33315C12.2868 9.33315 12.8803 9.57898 13.3179 10.0166C13.7555 10.4542 14.0013 11.0476 14.0013 11.6665C14.0013 12.9498 15.0513 13.9998 16.3346 13.9998C16.9535 13.9998 17.547 13.754 17.9846 13.3164C18.4221 12.8788 18.668 12.2853 18.668 11.6665C18.668 10.3832 19.718 9.33315 21.0013 9.33315H24.6996"
                stroke="#003D7A"
                strokeWidth="2.33333"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12.8323 25.609V21.0007C12.8323 20.3818 12.5865 19.7883 12.1489 19.3507C11.7113 18.9132 11.1178 18.6673 10.499 18.6673C9.88012 18.6673 9.28663 18.4215 8.84904 17.9839C8.41146 17.5463 8.16562 16.9528 8.16562 16.334V15.1673C8.16562 14.5485 7.91979 13.955 7.48221 13.5174C7.04462 13.0798 6.45113 12.834 5.83229 12.834H2.39062"
                stroke="#003D7A"
                strokeWidth="2.33333"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M13.9987 25.6673C20.442 25.6673 25.6654 20.444 25.6654 14.0007C25.6654 7.55733 20.442 2.33398 13.9987 2.33398C7.55538 2.33398 2.33203 7.55733 2.33203 14.0007C2.33203 20.444 7.55538 25.6673 13.9987 25.6673Z"
                stroke="#003D7A"
                strokeWidth="2.33333"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="human-capabilities-text">Coming Soon</span>
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
