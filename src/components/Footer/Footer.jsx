import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import logoImg from './assets/logo.webp';
import './Footer.css';

/**
 * Footer Component
 */
const Footer = ({
  companyName = 'Viyash Pharmaceuticals',
  year = 2026,
  className = '',
  ...rest
}) => {
  const location = useLocation();

  const isLinkActive = (to) => {
    if (!to) return false;
    const [path] = to.split('?');
    if (path === '/') {
      return location.pathname === '/';
    }
    if (path === '/about-us') {
      return location.pathname === '/about-us' || location.pathname === '/about';
    }
    if (path === '/r-and-d') {
      return location.pathname === '/r-and-d' || location.pathname === '/research' || location.pathname === '/rd';
    }
    return location.pathname === path;
  };

  return (
    <footer className={`footer-container ${className}`.trim()} aria-label="Footer" {...rest}>
      <div className="footer-content">
        {/* Top Grid: Brand & Information + Navigation + Quick Links */}
        <div className="footer-top-grid">
          {/* Brand & Contact Column */}
          <div className="footer-brand-col">
            <Link to="/" aria-label="Viyash Home">
              <img
                src={logoImg}
                alt="Viyash"
                className="footer-logo"
                loading="lazy"
              />
            </Link>

            <div className="footer-brand-desc">
              <p className="footer-text">Global leader in pharmaceutical innovation</p>
              <p className="footer-text">Human health, animal health, and CDMO excellence</p>
            </div>

            <div className="footer-contact-list">
              {/* Address */}
              <div className="footer-contact-item">
                <span className="footer-contact-icon" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M16.6673 8.33464C16.6673 12.4955 12.0515 16.8288 10.5015 18.1671C10.3571 18.2757 10.1813 18.3344 10.0007 18.3344C9.81999 18.3344 9.64421 18.2757 9.49982 18.1671C7.94982 16.8288 3.33398 12.4955 3.33398 8.33464C3.33398 6.56653 4.03636 4.87083 5.28661 3.62059C6.53685 2.37035 8.23254 1.66797 10.0007 1.66797C11.7688 1.66797 13.4645 2.37035 14.7147 3.62059C15.9649 4.87083 16.6673 6.56653 16.6673 8.33464Z"
                      stroke="#0D9488"
                      strokeWidth="1.66667"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M10 10.832C11.3807 10.832 12.5 9.71274 12.5 8.33203C12.5 6.95132 11.3807 5.83203 10 5.83203C8.61929 5.83203 7.5 6.95132 7.5 8.33203C7.5 9.71274 8.61929 10.832 10 10.832Z"
                      stroke="#0D9488"
                      strokeWidth="1.66667"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span>
                  Madhapur, Hyderabad<br />
                  Rangareddi, TG 500081, India
                </span>
              </div>

              {/* Phone */}
              <div className="footer-contact-item">
                <span className="footer-contact-icon" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M18.3332 14.1014V16.6014C18.3341 16.8335 18.2866 17.0632 18.1936 17.2758C18.1006 17.4885 17.9643 17.6794 17.7933 17.8363C17.6222 17.9932 17.4203 18.1126 17.2005 18.187C16.9806 18.2613 16.7477 18.2889 16.5165 18.268C13.9522 17.9894 11.489 17.1132 9.32486 15.7097C7.31139 14.4303 5.60431 12.7232 4.32486 10.7097C2.91651 8.53572 2.04007 6.06054 1.76653 3.48472C1.7457 3.25427 1.77309 3.02202 1.84695 2.80274C1.9208 2.58346 2.03951 2.38196 2.1955 2.21107C2.3515 2.04018 2.54137 1.90364 2.75302 1.81015C2.96468 1.71666 3.19348 1.66827 3.42486 1.66805H5.92486C6.32928 1.66407 6.72136 1.80728 7.028 2.07099C7.33464 2.33471 7.53493 2.70092 7.59153 3.10138C7.69705 3.90144 7.89274 4.68699 8.17486 5.44305C8.28698 5.74132 8.31125 6.06548 8.24478 6.37712C8.17832 6.68875 8.02392 6.97481 7.79986 7.20138L6.74153 8.25972C7.92783 10.346 9.65524 12.0734 11.7415 13.2597L12.7999 12.2014C13.0264 11.9773 13.3125 11.8229 13.6241 11.7565C13.9358 11.69 14.2599 11.7143 14.5582 11.8264C15.3143 12.1085 16.0998 12.3042 16.8999 12.4097C17.3047 12.4668 17.6744 12.6707 17.9386 12.9826C18.2029 13.2945 18.3433 13.6927 18.3332 14.1014Z"
                      stroke="#0D9488"
                      strokeWidth="1.66667"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <a href="tel:+914023635000">+91 40 2363 5000</a>
              </div>

              {/* Email */}
              <div className="footer-contact-item">
                <span className="footer-contact-icon" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M16.666 3.33203H3.33268C2.41221 3.33203 1.66602 4.07822 1.66602 4.9987V14.9987C1.66602 15.9192 2.41221 16.6654 3.33268 16.6654H16.666C17.5865 16.6654 18.3327 15.9192 18.3327 14.9987V4.9987C18.3327 4.07822 17.5865 3.33203 16.666 3.33203Z"
                      stroke="#0D9488"
                      strokeWidth="1.66667"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M18.3327 5.83203L10.8577 10.582C10.6004 10.7432 10.3029 10.8287 9.99935 10.8287C9.69575 10.8287 9.39829 10.7432 9.14102 10.582L1.66602 5.83203"
                      stroke="#0D9488"
                      strokeWidth="1.66667"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <a href="mailto:info@viyash.com">info@viyash.com</a>
              </div>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="footer-nav-col">
            <h3 className="footer-col-title">Navigation</h3>
            <div className="footer-nav-columns">
              <ul className="footer-links-list">
                <li><Link to="/" className={`footer-link ${isLinkActive('/') ? 'active' : ''}`}>Home</Link></li>
                <li><Link to="/about-us" className={`footer-link ${isLinkActive('/about-us') ? 'active' : ''}`}>About Viyash</Link></li>
                <li><Link to="/our-business/api-cdmo" className={`footer-link ${isLinkActive('/our-business/api-cdmo') ? 'active' : ''}`}>API &amp; CDMO</Link></li>
                <li><Link to="/our-business/human-health" className={`footer-link ${isLinkActive('/our-business/human-health') ? 'active' : ''}`}>Human Health</Link></li>
                <li><Link to="/our-business/animal-health" className={`footer-link ${isLinkActive('/our-business/animal-health') ? 'active' : ''}`}>Animal Health</Link></li>
              </ul>
              <ul className="footer-links-list">
                <li><Link to="/r-and-d" className={`footer-link ${isLinkActive('/r-and-d') ? 'active' : ''}`}>R&amp;D</Link></li>
                <li><Link to="/manufacturing" className={`footer-link ${isLinkActive('/manufacturing') ? 'active' : ''}`}>Manufacturing</Link></li>
                <li><Link to="/sustainability" className={`footer-link ${isLinkActive('/sustainability') ? 'active' : ''}`}>Sustainability &amp; CSR</Link></li>
                <li><Link to="/careers" className={`footer-link ${isLinkActive('/careers') ? 'active' : ''}`}>Careers</Link></li>
                <li><Link to="/contact-us" className={`footer-link ${isLinkActive('/contact-us') ? 'active' : ''}`}>Contact Us</Link></li>
              </ul>
            </div>
          </div>

          {/* Quick Links / Investors Column */}
          <div className="footer-quicklinks-col">
            <h3 className="footer-col-title">Investors</h3>
            <ul className="footer-links-list">
              <li><Link to="/investors/annual-reports" className={`footer-link ${isLinkActive('/investors/annual-reports') ? 'active' : ''}`}>Annual Reports</Link></li>
              <li><Link to="/investors/financials" className={`footer-link ${isLinkActive('/investors/financials') ? 'active' : ''}`}>Financials</Link></li>
              {/* <li><Link to="/investors/corporate-governance" className={`footer-link ${isLinkActive('/investors/corporate-governance') ? 'active' : ''}`}>Corporate Governance</Link></li>
              <li><Link to="/investors/stock-exchange-correspondence" className={`footer-link ${isLinkActive('/investors/stock-exchange-correspondence') ? 'active' : ''}`}>Stock Exchange</Link></li>
              <li><Link to="/investors/shareholder-information" className={`footer-link ${isLinkActive('/investors/shareholder-information') ? 'active' : ''}`}>Shareholder Info</Link></li>
              <li><Link to="/investors/investor-contacts" className={`footer-link ${isLinkActive('/investors/investor-contacts') ? 'active' : ''}`}>Investor Contacts</Link></li> */}
            </ul>
          </div>
        </div>

        {/* Divider Line */}
        <div className="footer-divider" aria-hidden="true" />

        {/* Bottom Bar: Copyright + Social Icons + Legal Links */}
        <div className="footer-bottom-row">
          <p className="footer-copyright">
            &copy; {year} {companyName}. All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="footer-social-list" aria-label="Social Media Links">
            {/* LinkedIn */}
            <a href="https://linkedin.com" className="footer-social-btn" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M13.334 6.66797C14.6601 6.66797 15.9318 7.19475 16.8695 8.13243C17.8072 9.07012 18.334 10.3419 18.334 11.668V17.5013H15.0007V11.668C15.0007 11.2259 14.8251 10.802 14.5125 10.4895C14.1999 10.1769 13.776 10.0013 13.334 10.0013C12.892 10.0013 12.468 10.1769 12.1555 10.4895C11.8429 10.802 11.6673 11.2259 11.6673 11.668V17.5013H8.33398V11.668C8.33398 10.3419 8.86077 9.07012 9.79845 8.13243C10.7361 7.19475 12.0079 6.66797 13.334 6.66797Z"
                  stroke="#52617F"
                  strokeWidth="1.66667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M4.99935 7.5H1.66602V17.5H4.99935V7.5Z"
                  stroke="#52617F"
                  strokeWidth="1.66667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M3.33268 5.0013C4.25316 5.0013 4.99935 4.25511 4.99935 3.33464C4.99935 2.41416 4.25316 1.66797 3.33268 1.66797C2.41221 1.66797 1.66602 2.41416 1.66602 3.33464C1.66602 4.25511 2.41221 5.0013 3.33268 5.0013Z"
                  stroke="#52617F"
                  strokeWidth="1.66667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            {/* Twitter / X */}
            <a href="https://twitter.com" className="footer-social-btn" aria-label="Twitter" target="_blank" rel="noopener noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M18.3327 3.33465C18.3327 3.33465 17.7493 5.08465 16.666 6.16799C17.9993 14.5013 8.83268 20.5847 1.66602 15.8347C3.49935 15.918 5.33268 15.3347 6.66602 14.168C2.49935 12.918 0.416016 8.00132 2.49935 4.16799C4.33268 6.33465 7.16602 7.58465 9.99935 7.50132C9.24935 4.00132 13.3327 2.00132 15.8327 4.33465C16.7493 4.33465 18.3327 3.33465 18.3327 3.33465Z"
                  stroke="#52617F"
                  strokeWidth="1.66667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            {/* Facebook */}
            <a href="https://facebook.com" className="footer-social-btn" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M15.0007 1.66797H12.5007C11.3956 1.66797 10.3358 2.10696 9.55437 2.88836C8.77297 3.66976 8.33398 4.72957 8.33398 5.83464V8.33464H5.83398V11.668H8.33398V18.3346H11.6673V11.668H14.1673L15.0007 8.33464H11.6673V5.83464C11.6673 5.61362 11.7551 5.40166 11.9114 5.24538C12.0677 5.0891 12.2796 5.0013 12.5007 5.0013H15.0007V1.66797Z"
                  stroke="#52617F"
                  strokeWidth="1.66667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            {/* YouTube */}
            <a href="https://youtube.com" className="footer-social-btn" aria-label="YouTube" target="_blank" rel="noopener noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M2.08309 14.1667C1.50095 11.4194 1.50095 8.58061 2.08309 5.83333C2.15959 5.55434 2.30738 5.30006 2.51193 5.0955C2.71649 4.89095 2.97077 4.74316 3.24976 4.66667C7.7193 3.92622 12.2802 3.92622 16.7498 4.66667C17.0288 4.74316 17.283 4.89095 17.4876 5.0955C17.6921 5.30006 17.8399 5.55434 17.9164 5.83333C18.4986 8.58061 18.4986 11.4194 17.9164 14.1667C17.8399 14.4457 17.6921 14.6999 17.4876 14.9045C17.283 15.1091 17.0288 15.2568 16.7498 15.3333C12.2802 16.0739 7.71929 16.0739 3.24976 15.3333C2.97077 15.2568 2.71649 15.1091 2.51193 14.9045C2.30738 14.6999 2.15959 14.4457 2.08309 14.1667Z"
                  stroke="#52617F"
                  strokeWidth="1.66667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8.33398 12.5L12.5007 10L8.33398 7.5V12.5Z"
                  stroke="#52617F"
                  strokeWidth="1.66667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

          {/* Legal Links */}
          <div className="footer-legal-links">
            <Link to="/privacy" className={`footer-legal-link ${isLinkActive('/privacy') ? 'active' : ''}`}>Privacy Policy</Link>
            <Link to="/terms" className={`footer-legal-link ${isLinkActive('/terms') ? 'active' : ''}`}>Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
