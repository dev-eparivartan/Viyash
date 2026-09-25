import React, { useState } from 'react';
import './Header.css';
import viyashLogo from './assets/viyash.svg';

const Header = () => {
  const [activeItem, setActiveItem] = useState('Home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About Viyash', href: '#about' },
    {
      name: 'Our Business',
      href: '#business',
      hasDropdown: true,
      dropdownItems: [
        { name: 'Active Pharmaceutical Ingredients (APIs)', href: '#apis' },
        { name: 'Formulations', href: '#formulations' },
        { name: 'Custom Synthesis & CDMO', href: '#cdmo' },
      ],
    },
    { name: 'R&D', href: '#rd' },
    { name: 'Manufacturing', href: '#manufacturing' },
    {
      name: 'Investors',
      href: '#investors',
      hasDropdown: true,
      dropdownItems: [
        { name: 'Financial Information', href: '#financials' },
        { name: 'Annual Reports', href: '#reports' },
        { name: 'Corporate Governance', href: '#governance' },
      ],
    },
  ];

  const bottomNavItems = [
    { name: 'Sustainability & CSR', href: '#sustainability' },
    { name: 'Careers', href: '#careers' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="header-wrapper">
      {/* Top Navbar */}
      <div className="navbar">
        <a href="#home" className="logo-container" aria-label="Viyash Home">
          <img src={viyashLogo} alt="Viyash Logo" className="logo" />
        </a>

        {/* Desktop Navbar Menu */}
        <nav className="nav-menu-desktop" aria-label="Main Navigation">
          <ul className="nav-list">
            {navItems.map((item) => {
              const isActive = activeItem === item.name;
              return (
                <li
                  key={item.name}
                  className={`nav-item ${item.hasDropdown ? 'has-dropdown' : ''}`}
                >
                  <a
                    href={item.href}
                    className={`nav-link ${isActive ? 'active' : 'no-active'}`}
                    onClick={(e) => {
                      if (!item.hasDropdown) {
                        setActiveItem(item.name);
                      }
                    }}
                  >
                    <span>{item.name}</span>
                    {item.hasDropdown && (
                      <span className="dropdown-icon-wrapper">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="12"
                          height="12"
                          viewBox="0 0 12 12"
                          fill="none"
                          className="dropdown-svg"
                        >
                          <path
                            d="M10.1494 4.89793L6.39941 8.64793C6.34716 8.70037 6.28506 8.74198 6.21669 8.77037C6.14831 8.79876 6.07501 8.81337 6.00098 8.81337C5.92694 8.81337 5.85364 8.79876 5.78526 8.77037C5.71689 8.74198 5.6548 8.70037 5.60254 8.64793L1.85254 4.89793C1.74687 4.79226 1.6875 4.64893 1.6875 4.49949C1.6875 4.35005 1.74687 4.20673 1.85254 4.10105C1.95821 3.99538 2.10153 3.93602 2.25098 3.93602C2.40042 3.93602 2.54374 3.99538 2.64941 4.10105L6.00144 7.45308L9.35348 4.10059C9.45915 3.99491 9.60247 3.93555 9.75191 3.93555C9.90136 3.93555 10.0447 3.99491 10.1504 4.10059C10.256 4.20626 10.3154 4.34958 10.3154 4.49902C10.3154 4.64847 10.256 4.79179 10.1504 4.89746L10.1494 4.89793Z"
                            fill="#364153"
                          />
                        </svg>
                      </span>
                    )}
                  </a>

                  {item.hasDropdown && (
                    <ul className="dropdown-menu">
                      {item.dropdownItems.map((subItem) => (
                        <li key={subItem.name} className="dropdown-item">
                          <a
                            href={subItem.href}
                            className="dropdown-link"
                            onClick={() => {
                              setActiveItem(item.name);
                            }}
                          >
                            {subItem.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          <span className={`hamburger-bar ${mobileMenuOpen ? 'open' : ''}`} />
          <span className={`hamburger-bar ${mobileMenuOpen ? 'open' : ''}`} />
          <span className={`hamburger-bar ${mobileMenuOpen ? 'open' : ''}`} />
        </button>
      </div>

      {/* Bottom Bar */}
      <div className="bottom-bar">
        <nav className="bottom-nav" aria-label="Secondary Navigation">
          <ul className="bottom-nav-list">
            {bottomNavItems.map((item) => (
              <li key={item.name} className="bottom-nav-item">
                <a href={item.href} className="bottom-nav-link">
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <ul className="mobile-nav-list">
            {navItems.map((item) => (
              <li key={item.name} className="mobile-nav-item">
                <a
                  href={item.href}
                  className={`mobile-nav-link ${activeItem === item.name ? 'active' : ''}`}
                  onClick={() => {
                    setActiveItem(item.name);
                    setMobileMenuOpen(false);
                  }}
                >
                  {item.name}
                </a>
              </li>
            ))}
            <li className="mobile-nav-divider" />
            {bottomNavItems.map((item) => (
              <li key={item.name} className="mobile-nav-item secondary">
                <a
                  href={item.href}
                  className="mobile-nav-link secondary"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
