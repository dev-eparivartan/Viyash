import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SecHeading from '../../../components/SecHeading/SecHeading';
import './Regulation46.css';

const Regulation = () => {
  const navigate = useNavigate();

  const regulationsData = [
    {
      srNo: '1.1',
      description: 'Details of business',
      type: 'link',
      href: '/',
    },
    {
      srNo: '1.2',
      description: 'Memorandum of Association and Articles of Association',
      type: 'link',
      href: '/shareholder-information',
    },
    {
      srNo: '1.3',
      description: 'Brief profile of board of directors including directorship and full-time positions in body corporates',
      type: 'link',
      href: '/about-us#leadership-section',
    },
    {
      srNo: '2',
      description: 'Terms and conditions of appointment of independent directors',
      type: 'link',
      href: '/corporate-governance',
    },
    {
      srNo: '3',
      description: 'Composition of various committees of board of directors',
      type: 'link',
      href: '/corporate-governance?tab=Board+of+Directors',
    },
    {
      srNo: '4',
      description: 'Code of conduct of board of directors and senior management personnel',
      type: 'link',
      href: '/corporate-governance',
    },
    {
      srNo: '5',
      description: 'Details of establishment of vigil mechanism/ Whistle Blower policy',
      type: 'link',
      href: '/corporate-governance',
    },
    {
      srNo: '6',
      description: 'Criteria of making payments to non-executive directors',
      type: 'link',
      href: '/corporate-governance',
    },
    {
      srNo: '7',
      description: 'Policy on dealing with related party transactions',
      type: 'link',
      href: '/corporate-governance',
    },
    {
      srNo: '8',
      description: 'Policy for determining "material" subsidiaries',
      type: 'link',
      href: '/corporate-governance',
    },
    {
      srNo: '9',
      description: 'Details of familiarization programmes imparted to independent directors',
      type: 'link',
      href: '/corporate-governance',
    },
    {
      srNo: '10',
      description: 'Email address for grievance redressal and other relevant details',
      type: 'link',
      href: '/investor-contacts',
    },
    {
      srNo: '11',
      description: 'Contact information of the designated officials of the listed entity who are responsible for assisting and handling investor grievances',
      type: 'link',
      href: '/investor-contacts',
    },
    {
      srNo: '12',
      description: 'Financial results',
      type: 'link',
      href: '/financial',
    },
    {
      srNo: '13',
      description: 'Shareholding pattern',
      type: 'link',
      href: '/shareholder-information',
    },
    {
      srNo: '14',
      description: 'Details of agreements entered into with the media companies and/or their associates',
      type: 'not-applicable',
      label: 'Not applicable',
    },
    {
      srNo: '15.1',
      description: '(I) Schedule of analyst or institutional investor meet (II) Presentations prepared by the listed entity for analysts or institutional investors meet, post earnings or quarterly calls prior to beginning of such events.',
      type: 'link',
      href: '/stock-exchange-correspondence',
    },
    {
      srNo: '15.2',
      description: 'Audio recordings, video recordings, if any, and transcripts of post earnings or quarterly calls, by whatever name called, conducted physically or through digital means',
      type: 'link',
      href: '/financial',
    },
    {
      srNo: '16',
      description: 'The Name of the Company has been changed from Sequent Scientific Limited to Viyash Scientific Limited.',
      type: 'applicable',
      label: 'Applicable',
    },
    {
      srNo: '17',
      description: 'Advertisements as per regulation 47(1)',
      type: 'link',
      href: '/stock-exchange-correspondence',
    },
    {
      srNo: '18',
      description: 'Credit rating or revision in credit rating obtained',
      type: 'link',
      href: '/shareholder-information',
    },
    {
      srNo: '19',
      description: 'Separate audited financial statements of each subsidiary of the listed entity in respect of a relevant financial year',
      type: 'link',
      href: '/annual-reports',
    },
    {
      srNo: '20',
      description: 'Secretarial Compliance Report',
      type: 'link',
      href: '/stock-exchange-correspondence',
    },
    {
      srNo: '21',
      description: 'Materiality Policy as per Regulation 30(4)',
      type: 'link',
      href: '/corporate-governance',
    },
    {
      srNo: '22',
      description: 'Disclosure of contact details of KMP who are authorized for the purpose of determining materiality as required under regulation 30(5)',
      type: 'link',
      href: '/investor-contacts',
    },
    {
      srNo: '23',
      description: 'Disclosures under regulation 30(8)',
      type: 'link',
      href: '/stock-exchange-correspondence',
    },
    {
      srNo: '24',
      description: 'Statements of deviation(s) or variations(s) as specified in regulation 32',
      type: 'not-applicable',
      label: 'Not applicable',
    },
    {
      srNo: '25',
      description: 'Dividend Distribution policy as per Regulation 43A(1)',
      type: 'link',
      href: '/corporate-governance',
    },
    {
      srNo: '26.1',
      description: 'Annual return as provided under section 92 of the Companies Act, 2013',
      type: 'link',
      href: '/annual-reports',
    },
    {
      srNo: '26.2',
      description: 'Employee Benefit scheme documents framed in terms of SEBI (SBEB) Regulations, 2021',
      type: 'link',
      href: '/corporate-governance',
    },
  ];

  const handleLinkClick = (e, href) => {
    if (href.includes('#')) {
      e.preventDefault();
      const [path, hash] = href.split('#');
      navigate(path);
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  return (
    <main className="regulation-page">
      <section className="regulation-hero-section">
        <div className="regulation-container">
          {/* Main Title Header */}
          <SecHeading
            title="Disclosure under Regulation 46"
            align="center"
            descAlign="center"
            className="regulation-heading"
          />
          <p className="regulation-subtitle">
            Statutory disclosures mandated under Regulation 46 of SEBI (Listing Obligations and Disclosure Requirements) Regulations, 2015.
          </p>

          {/* Breadcrumbs Bar */}
          <div className="regulation-breadcrumb-bar">
            <nav aria-label="Breadcrumb">
              <ol className="breadcrumb-list">
                <li className="breadcrumb-item">
                  <Link to="/">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="home-icon"
                    >
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                      <polyline points="9 22 9 12 15 12 15 22" />
                    </svg>
                    Home
                  </Link>
                </li>
                <li className="breadcrumb-separator">&rsaquo;</li>
                <li className="breadcrumb-item">
                  <Link to="/annual-reports">Investors</Link>
                </li>
                <li className="breadcrumb-separator">&rsaquo;</li>
                <li className="breadcrumb-item active" aria-current="page">
                  Disclosure under Regulation 46
                </li>
              </ol>
            </nav>
          </div>

          {/* Main Table Card */}
          <div className="regulation-main-card">
            <div className="card-header-bar">
              <h3 className="card-header-title">Disclosure under Regulation 46</h3>
            </div>

            <div className="card-table-container">
              <table className="regulation-table">
                <thead>
                  <tr>
                    <th className="col-sr">SR. NO.</th>
                    <th className="col-desc">DESCRIPTION</th>
                    <th className="col-link">LINK</th>
                  </tr>
                </thead>
                <tbody>
                  {regulationsData.map((row) => (
                    <tr key={row.srNo}>
                      <td className="col-sr-val">{row.srNo}</td>
                      <td className="col-desc-val">{row.description}</td>
                      <td className="col-link-val">
                        {row.type === 'link' && (
                          row.href.startsWith('/') ? (
                            row.href.includes('#') ? (
                              <a
                                href={row.href}
                                className="reg-click-btn"
                                onClick={(e) => handleLinkClick(e, row.href)}
                              >
                                <span>Click Here</span>
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="13"
                                  height="13"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <line x1="5" y1="12" x2="19" y2="12" />
                                  <polyline points="12 5 19 12 12 19" />
                                </svg>
                              </a>
                            ) : (
                              <Link
                                to={row.href}
                                className="reg-click-btn"
                              >
                                <span>Click Here</span>
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="13"
                                  height="13"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <line x1="5" y1="12" x2="19" y2="12" />
                                  <polyline points="12 5 19 12 12 19" />
                                </svg>
                              </Link>
                            )
                          ) : (
                            <a
                              href={row.href}
                              className="reg-click-btn"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <span>Click Here</span>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="13"
                                height="13"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <line x1="5" y1="12" x2="19" y2="12" />
                                <polyline points="12 5 19 12 12 19" />
                              </svg>
                            </a>
                          )
                        )}
                        {row.type === 'not-applicable' && (
                          <span className="tag-not-applicable">{row.label}</span>
                        )}
                        {row.type === 'applicable' && (
                          <span className="tag-applicable">{row.label}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Regulation;
