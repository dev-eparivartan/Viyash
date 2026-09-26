import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';
import viyashLogo from './assets/viyash.svg';

const Header = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About Viyash', href: '/about-us' },
    {
      name: 'Our Business',
      href: '/our-business/api-cdmo',
      hasDropdown: true,
      dropdownItems: [
        { name: 'API & CDMO', href: '/our-business/api-cdmo' },
        { name: 'Human Health', href: '/our-business/human-health' },
        { name: 'Animal Health', href: '/our-business/animal-health' },
      ],
    },
    { name: 'R&D', href: '/r-and-d' },
    { name: 'Manufacturing', href: '/manufacturing' },
    {
      name: 'Investors',
      href: '/investors/annual-reports',
      hasDropdown: true,
      dropdownItems: [
        { name: 'Annual Reports', href: '/investors/annual-reports?tab=reports' },
        { name: 'Financials', href: '/investors/financials' },
        { name: 'Corporate Governance', href: '/investors/corporate-governance' },
        { name: 'Disclosure under Regulation 46', href: '/investors/disclosure-under-regulation-46' },
        { name: 'Stock Exchange Correspondence', href: '/investors/stock-exchange-correspondence' },
        { name: 'Shareholder Information', href: '/investors/shareholder-information' },
        { name: 'Composite Scheme of Arrangement', href: '/investors/composite-scheme-of-arrangement' },
        { name: 'Investor Contacts', href: '/investors/investor-contacts' },
      ],
    },
  ];

  const bottomNavItems = [
    { name: 'Sustainability & CSR', href: '/sustainability' },
    { name: 'Careers', href: '/careers' },
    { name: 'Contact', href: '/contact-us' },
  ];

  const isItemActive = (item) => {
    if (item.href === '/') {
      return location.pathname === '/';
    }
    if (item.href === '/about-us') {
      return location.pathname === '/about-us' || location.pathname === '/about';
    }
    if (item.href === '/contact-us') {
      return location.pathname === '/contact-us' || location.pathname === '/contact';
    }
    if (item.href === '/careers' || item.name === 'Careers') {
      return location.pathname === '/careers' || location.pathname === '/careers-at-viyash';
    }
    if (item.href === '/sustainability' || item.name === 'Sustainability & CSR') {
      return location.pathname === '/sustainability' || location.pathname === '/sustainability-and-csr' || location.pathname === '/sustainability-csr';
    }
    if (item.name === 'Manufacturing' || item.href === '/manufacturing') {
      return location.pathname === '/manufacturing';
    }
    if (item.name === 'R&D' || item.href === '/research') {
      return location.pathname === '/research' || location.pathname === '/rd' || location.pathname === '/r-and-d';
    }
    if (item.name === 'Our Business' || (item.href && item.href.startsWith('/our-business'))) {
      return (
        location.pathname.startsWith('/our-business') ||
        location.pathname === '/api-cdmo' ||
        location.pathname === '/human-health' ||
        location.pathname === '/animal-health' ||
        location.pathname === '/business'
      );
    }
    if (item.name === 'Investors' || (item.href && item.href.includes('annual-reports'))) {
      return (
        location.pathname.startsWith('/investors') ||
        location.pathname.includes('annual-reports') ||
        (item.dropdownItems && item.dropdownItems.some((sub) => isSubItemActive(sub))) ||
        [
          '/annual-reports',
          '/financials',
          '/corporate-governance',
          '/cop-governance',
          '/disclosure-under-regulation-46',
          '/regulation-46',
          '/stock-exchange-correspondence',
          '/stock-exchange',
          '/shareholder-information',
          '/stakeholder-info',
          '/stakeholder-information',
          '/composite-scheme-of-arrangement',
          '/scheme-of-arrangement',
          '/investor-contacts',
          '/investor-contact',
          '/annual-reports-and-financials',
        ].includes(location.pathname)
      );
    }
    return false;
  };

  const isSubItemActive = (subItem) => {
    if (!subItem.href) return false;
    if (subItem.href.startsWith('/')) {
      const [path] = subItem.href.split('?');
      if (location.pathname === path) {
        return true;
      }
      if (
        (path === '/investors/annual-reports' || path === '/annual-reports') &&
        (location.pathname === '/investors/annual-reports' || location.pathname === '/annual-reports' || location.pathname === '/annual-reports-and-financials')
      ) return true;

      if (
        (path === '/investors/financials' || path === '/financials') &&
        (location.pathname === '/investors/financials' || location.pathname === '/financials')
      ) return true;

      if (
        (path === '/investors/corporate-governance' || path === '/corporate-governance') &&
        (location.pathname === '/investors/corporate-governance' || location.pathname === '/corporate-governance' || location.pathname === '/cop-governance')
      ) return true;

      if (
        (path === '/investors/disclosure-under-regulation-46' || path === '/disclosure-under-regulation-46') &&
        (location.pathname === '/investors/disclosure-under-regulation-46' || location.pathname === '/disclosure-under-regulation-46' || location.pathname === '/regulation-46')
      ) return true;

      if (
        (path === '/investors/stock-exchange-correspondence' || path === '/stock-exchange-correspondence') &&
        (location.pathname === '/investors/stock-exchange-correspondence' || location.pathname === '/stock-exchange-correspondence' || location.pathname === '/stock-exchange')
      ) return true;

      if (
        (path === '/investors/shareholder-information' || path === '/shareholder-information') &&
        (location.pathname === '/investors/shareholder-information' || location.pathname === '/shareholder-information' || location.pathname === '/stakeholder-info' || location.pathname === '/stakeholder-information')
      ) return true;

      if (
        (path === '/investors/composite-scheme-of-arrangement' || path === '/composite-scheme-of-arrangement') &&
        (location.pathname === '/investors/composite-scheme-of-arrangement' || location.pathname === '/composite-scheme-of-arrangement' || location.pathname === '/scheme-of-arrangement')
      ) return true;

      if (
        (path === '/investors/investor-contacts' || path === '/investor-contacts') &&
        (location.pathname === '/investors/investor-contacts' || location.pathname === '/investor-contacts' || location.pathname === '/investor-contact')
      ) return true;
    }
    return false;
  };

  const [openMobileDropdowns, setOpenMobileDropdowns] = useState({});

  const toggleMobileMenu = () => {
    if (!mobileMenuOpen) {
      setOpenMobileDropdowns({});
    }
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const toggleMobileDropdown = (itemName) => {
    setOpenMobileDropdowns((prev) => ({
      ...prev,
      [itemName]: !prev[itemName],
    }));
  };

  return (
    <>
      <header className="header-wrapper">
        {/* Top Navbar */}
        <div className="navbar">
          <Link to="/" className="logo-container" aria-label="Viyash Home">
            <img src={viyashLogo} alt="Viyash Logo" className="logo" />
          </Link>

          {/* Desktop Navbar Menu */}
          <nav className="nav-menu-desktop" aria-label="Main Navigation">
            <ul className="nav-list">
              {navItems.map((item) => {
                const isActive = isItemActive(item);
                const isInternal = item.href && item.href.startsWith('/');

                return (
                  <li
                    key={item.name}
                    className={`nav-item ${item.hasDropdown ? 'has-dropdown' : ''}`}
                  >
                    {isInternal ? (
                      <Link
                        to={item.href}
                        className={`nav-link ${isActive ? 'active' : 'no-active'}`}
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
                      </Link>
                    ) : (
                      <a
                        href={item.href || '#'}
                        className={`nav-link ${isActive ? 'active' : 'no-active'}`}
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
                    )}

                    {item.hasDropdown && (
                      <ul className="dropdown-menu">
                        {item.dropdownItems.map((subItem) => {
                          const isSubActive = isSubItemActive(subItem);
                          const isSubInternal = subItem.href && subItem.href.startsWith('/');
                          return (
                            <li key={subItem.name} className="dropdown-item">
                              {isSubInternal ? (
                                <Link
                                  to={subItem.href}
                                  className={`dropdown-link ${isSubActive ? 'active' : ''}`}
                                >
                                  {subItem.name}
                                </Link>
                              ) : (
                                <a
                                  href={subItem.href}
                                  className={`dropdown-link ${isSubActive ? 'active' : ''}`}
                                >
                                  {subItem.name}
                                </a>
                              )}
                            </li>
                          );
                        })}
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
            onClick={toggleMobileMenu}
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
              {bottomNavItems.map((item) => {
                const isActive = isItemActive(item);
                const isInternal = item.href && item.href.startsWith('/');
                return (
                  <li key={item.name} className="bottom-nav-item">
                    {isInternal ? (
                      <Link
                        to={item.href}
                        className={`bottom-nav-link ${isActive ? 'active' : ''}`}
                      >
                        {item.name}
                      </Link>
                    ) : (
                      <a href={item.href} className="bottom-nav-link">
                        {item.name}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="mobile-drawer-container">
            <ul className="mobile-nav-list">
              {navItems.map((item) => {
                const isActive = isItemActive(item);
                const isInternal = item.href && item.href.startsWith('/');
                const isDropdownOpen = !!openMobileDropdowns[item.name];

                return (
                  <li key={item.name} className="mobile-nav-item">
                    {item.hasDropdown ? (
                      <div className="mobile-dropdown-container">
                        <button
                          type="button"
                          className={`mobile-nav-link mobile-dropdown-toggle ${
                            isActive ? 'active' : ''
                          }`}
                          onClick={() => toggleMobileDropdown(item.name)}
                        >
                          <span>{item.name}</span>
                          <svg
                            className={`mobile-dropdown-chevron ${
                              isDropdownOpen ? 'open' : ''
                            }`}
                            xmlns="http://www.w3.org/2000/svg"
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#364153"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="6 9 12 15 18 9" />
                          </svg>
                        </button>

                        {isDropdownOpen && (
                          <ul className="mobile-subnav-list">
                            {item.dropdownItems.map((subItem) => {
                              const isSubActive = isSubItemActive(subItem);
                              return (
                                <li key={subItem.name} className="mobile-subnav-item">
                                  {subItem.href.startsWith('/') ? (
                                    <Link
                                      to={subItem.href}
                                      className={`mobile-subnav-link ${
                                        isSubActive ? 'active' : ''
                                      }`}
                                      onClick={() => setMobileMenuOpen(false)}
                                    >
                                      {subItem.name}
                                    </Link>
                                  ) : (
                                    <a
                                      href={subItem.href}
                                      className={`mobile-subnav-link ${
                                        isSubActive ? 'active' : ''
                                      }`}
                                      onClick={() => setMobileMenuOpen(false)}
                                    >
                                      {subItem.name}
                                    </a>
                                  )}
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </div>
                    ) : isInternal ? (
                      <Link
                        to={item.href}
                        className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.name}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="mobile-drawer-bottom-bar">
              <ul className="mobile-bottom-nav-list">
                {bottomNavItems.map((item) => {
                  const isActive = isItemActive(item);
                  const isInternal = item.href && item.href.startsWith('/');
                  return (
                    <li key={item.name} className="mobile-bottom-nav-item">
                      {isInternal ? (
                        <Link
                          to={item.href}
                          className={`mobile-bottom-nav-link ${isActive ? 'active' : ''}`}
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ) : (
                        <a
                          href={item.href}
                          className={`mobile-bottom-nav-link ${isActive ? 'active' : ''}`}
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.name}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}
      </header>
      <div className="header-spacer" />
    </>
  );
};

export default Header;
