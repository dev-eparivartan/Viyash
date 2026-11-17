import React from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './Scale.css';

const Scale = () => {
  const topStats = [
    {
      num: '335+',
      label: 'Scientists',
      sub: '20+ PhDs',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M13.3346 17.5V15.8333C13.3346 14.9493 12.9834 14.1014 12.3583 13.4763C11.7332 12.8512 10.8854 12.5 10.0013 12.5H5.0013C4.11725 12.5 3.2694 12.8512 2.64428 13.4763C2.01916 14.1014 1.66797 14.9493 1.66797 15.8333V17.5" stroke="white" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M7.5013 9.16667C9.34225 9.16667 10.8346 7.67428 10.8346 5.83333C10.8346 3.99238 9.34225 2.5 7.5013 2.5C5.66035 2.5 4.16797 3.99238 4.16797 5.83333C4.16797 7.67428 5.66035 9.16667 7.5013 9.16667Z" stroke="white" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M18.332 17.4991V15.8324C18.3315 15.0939 18.0857 14.3764 17.6332 13.7927C17.1807 13.209 16.5471 12.7921 15.832 12.6074" stroke="white" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M13.332 2.60742C14.049 2.79101 14.6846 3.20801 15.1384 3.79268C15.5922 4.37735 15.8386 5.09645 15.8386 5.83659C15.8386 6.57673 15.5922 7.29582 15.1384 7.8805C14.6846 8.46517 14.049 8.88217 13.332 9.06576" stroke="white" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
    {
      num: '175+',
      label: 'Patents Filed',
      sub: 'Globally',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      ),
    },
    {
      num: '60+',
      label: 'Patents Granted',
      sub: 'Active IP portfolio',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="7" />
          <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
        </svg>
      ),
    },
  ];

  const filings = [
    { num: '48', code: 'USDMF' },
    { num: '31', code: 'USVMF' },
    { num: '40', code: 'CEP' },
    { num: '42', code: 'EDMF' },
    { num: '15', code: 'CADIFA' },
    { num: '16', code: 'CNDMF' },
    { num: '9', code: 'KDMF' },
  ];

  const ipPoints = [
    {
      num: '190+',
      label: 'Patents Filed',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M8 4.66602V13.9993" stroke="#003D7A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M1.9987 12C1.82189 12 1.65232 11.9298 1.52729 11.8047C1.40227 11.6797 1.33203 11.5101 1.33203 11.3333V2.66667C1.33203 2.48986 1.40227 2.32029 1.52729 2.19526C1.65232 2.07024 1.82189 2 1.9987 2H5.33203C6.03928 2 6.71755 2.28095 7.21765 2.78105C7.71775 3.28115 7.9987 3.95942 7.9987 4.66667C7.9987 3.95942 8.27965 3.28115 8.77975 2.78105C9.27984 2.28095 9.95812 2 10.6654 2H13.9987C14.1755 2 14.3451 2.07024 14.4701 2.19526C14.5951 2.32029 14.6654 2.48986 14.6654 2.66667V11.3333C14.6654 11.5101 14.5951 11.6797 14.4701 11.8047C14.3451 11.9298 14.1755 12 13.9987 12H9.9987C9.46827 12 8.95956 12.2107 8.58448 12.5858C8.20941 12.9609 7.9987 13.4696 7.9987 14C7.9987 13.4696 7.78798 12.9609 7.41291 12.5858C7.03784 12.2107 6.52913 12 5.9987 12H1.9987Z" stroke="#003D7A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
    {
      num: '55+',
      label: 'Patents Granted Globally',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#003D7A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      ),
    },
    {
      num: '26+',
      label: 'Successful Patent Litigations',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#003D7A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
      ),
    },
  ];

  return (
    <section className="scale-section" aria-label="The Science Behind the Scale">
      <div className="scale-container">
        {/* Main Section Heading */}
        <SecHeading title="The Science Behind the Scale" align="center" descAlign="center" className="scale-header" />

        {/* Top 3 Stat Cards Row */}
        <div className="scale-stats-grid">
          {topStats.map((item, idx) => (
            <div key={idx} className="scale-stat-card">
              <div className="scale-icon-box">{item.icon}</div>
              <div className="scale-stat-num">{item.num}</div>
              <div className="scale-stat-label">{item.label}</div>
              <div className="scale-stat-sub">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Subheading */}
        <h3 className="scale-subheading">Regulatory & IP Strength</h3>

        {/* Bottom 2-Column Section */}
        <div className="scale-strength-grid">
          {/* Left Card: Regulatory Filings */}
          <div className="scale-card scale-filings-card">
            <div className="scale-card-header">
              <div className="scale-card-icon-box blue-badge">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M10.0013 1.33398H4.0013C3.64768 1.33398 3.30854 1.47446 3.05849 1.72451C2.80844 1.97456 2.66797 2.3137 2.66797 2.66732V13.334C2.66797 13.6876 2.80844 14.0267 3.05849 14.2768C3.30854 14.5268 3.64768 14.6673 4.0013 14.6673H12.0013C12.3549 14.6673 12.6941 14.5268 12.9441 14.2768C13.1942 14.0267 13.3346 13.6876 13.3346 13.334V4.66732L10.0013 1.33398Z" stroke="#003D7A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M9.33203 1.33398V4.00065C9.33203 4.35427 9.47251 4.69341 9.72256 4.94346C9.9726 5.19351 10.3117 5.33398 10.6654 5.33398H13.332" stroke="#003D7A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M6.66536 6H5.33203" stroke="#003D7A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M10.6654 8.66602H5.33203" stroke="#003D7A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M10.6654 11.334H5.33203" stroke="#003D7A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h4 className="scale-card-title">Regulatory Filings Across Geographies</h4>
            </div>

            <div className="scale-filings-grid">
              {filings.map((item, idx) => (
                <div key={idx} className="scale-filing-pill">
                  <span className="filing-num">{item.num}</span>
                  <span className="filing-code">{item.code}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Card: IP Strength */}
          <div className="scale-card scale-ip-card">
            <div className="scale-card-header">
              <div className="scale-card-icon-box green-badge">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00A651" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="6" />
                  <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
                </svg>
              </div>
              <h4 className="scale-card-title">Intellectual Property Strength</h4>
            </div>

            <div className="scale-ip-list">
              {ipPoints.map((point, idx) => (
                <div key={idx} className="scale-ip-row">
                  <div className="scale-ip-icon-box">{point.icon}</div>
                  <div className="scale-ip-content">
                    <span className="scale-ip-num">{point.num}</span>
                    <span className="scale-ip-label">{point.label}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="scale-ip-divider" />

            <p className="scale-ip-footer-text">
              Extensive experience in patent litigation, lifecycle management, and regulatory filings across major global markets.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Scale;
