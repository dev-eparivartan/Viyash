import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SecHeading from '../../../components/SecHeading/SecHeading';
import policiesList from './policiesData';
import './CopGovernance.css';

/* ── Director Images from assets ─────────────────────────────────────────── */
import imgKamal    from './assets/Image-1.7870dcb58b6b063cd58d.webp';
import imgHaribabu from './assets/Image-2.bad4c396c3662b1c87f9.webp';
import imgRajaram  from './assets/Image-3.38faffb3e18cc143e55e.webp';
import imgSrinivas from './assets/Image-4.e4be24bc228990da7c16.webp';
import imgAnuj     from './assets/Image-5.ebff54b7533923a4a0c4.webp';
import imgMilind   from './assets/Image-6.03ae49d1b13bd38b96a1.webp';
import imgRevati   from './assets/Image-7.62ad26190d44d4d3a154.webp';
import imgAmitJain from './assets/Image-8.f3747fc9c298f9b45440.webp';
import imgAbhiroop from './assets/Image-9.b508670264573efad845.webp';

const CopGovernance = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = (searchParams.get('tab') || '').toLowerCase();
  const initialTab =
    tabParam === 'board' || tabParam.includes('board') || tabParam.includes('director')
      ? 'board'
      : 'policies';

  const [activeTab, setActiveTab] = useState(initialTab);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setSearchParams({ tab: tabId });
  };

  const handleDownload = (item) => {
    if (!item || !item.filePath) return;
    const link = document.createElement('a');
    link.href = encodeURI(item.filePath);
    link.download = item.fileName || `${item.title.replace(/\s+/g, '_')}.pdf`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Directors List
  const directorsList = [
    { id: 1, name: 'Dr. Kamal Sharma', position: 'Chairman & Independent Director', img: imgKamal },
    { id: 2, name: 'Dr. Haribabu Bodepudi', position: 'Managing Director & Group CEO', img: imgHaribabu },
    { id: 3, name: 'Mr. Rajaram Narayanan', position: 'Executive Director and CEO – Animal Health', img: imgRajaram },
    { id: 4, name: 'Mr. Srinivas Vasireddy', position: 'Executive Director', img: imgSrinivas },
    { id: 5, name: 'Mr. Anuj Poddar', position: 'Non-Executive Director', img: imgAnuj },
    { id: 6, name: 'Mr. Milind Sarwate', position: 'Independent Director', img: imgMilind },
    { id: 7, name: 'Ms. Revati Kasture', position: 'Independent Director', img: imgRevati },
    { id: 8, name: 'Mr. Amit Jain', position: 'Non-Executive Director', img: imgAmitJain },
    { id: 9, name: 'Mr. Abhiroop Jayanthi', position: 'Non-Executive Director', img: imgAbhiroop },
  ];

  return (
    <main className="copgov-page">
      <section className="copgov-hero-section">
        <div className="copgov-container">
          {/* Main Title Header */}
          <SecHeading
            title="Policies and Subsidiary Financials"
            align="center"
            descAlign="center"
            className="copgov-heading"
          />

          {/* Sub-Navigation Tabs */}
          <div className="copgov-tabs-wrapper">
            <ul className="copgov-tabs-list" role="tablist">
              <li role="presentation">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'policies'}
                  className={`copgov-tab-btn ${activeTab === 'policies' ? 'active' : ''}`}
                  onClick={() => handleTabChange('policies')}
                >
                  Policies
                </button>
              </li>
              <li role="presentation">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'board'}
                  className={`copgov-tab-btn ${activeTab === 'board' ? 'active' : ''}`}
                  onClick={() => handleTabChange('board')}
                >
                  Board of Directors
                </button>
              </li>
            </ul>
          </div>

          {/* Main Content Card */}
          <div className="copgov-main-card">
            {activeTab === 'policies' ? (
              /* Policies View */
              <div className="copgov-card-body">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
                  <h3 className="copgov-section-title" style={{ margin: 0 }}>Policies</h3>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: '#003D7A', background: '#EBF3FA', padding: '4px 10px', borderRadius: '12px' }}>
                    {policiesList.length} Policies
                  </span>
                </div>
                <div className="policies-cards-grid">
                  {policiesList.map((item) => (
                    <div
                      key={item.id}
                      className="policy-card"
                      onClick={() => handleDownload(item)}
                      title={`Click to open/download ${item.title}`}
                    >
                      <div className="policy-card-top">
                        <div className="policy-pdf-badge">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#DC2626"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                            <polyline points="14 2 14 8 20 8" />
                            <line x1="16" y1="13" x2="8" y2="13" />
                            <line x1="16" y1="17" x2="8" y2="17" />
                          </svg>
                        </div>
                        <h5 className="policy-card-title">{item.title}</h5>
                      </div>

                      <div className="policy-card-bottom">
                        <span className="policy-pdf-tag">PDF</span>
                        <button
                          type="button"
                          className="policy-download-btn"
                          aria-label={`Download ${item.title}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDownload(item);
                          }}
                          title="Download PDF"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#475467"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="7 10 12 15 17 10" />
                            <line x1="12" y1="15" x2="12" y2="3" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              /* Board of Directors View */
              <div className="copgov-card-body">
                {/* Section 1: Governing Board */}
                <h3 className="copgov-section-title">Governing Board</h3>
                <div className="directors-cards-grid">
                  {directorsList.map((director) => (
                    <div key={director.id} className="director-card">
                      <div className="director-img-container">
                        <div className="director-circle-avatar">
                          <img src={director.img} alt={director.name} className="director-img" />
                        </div>
                      </div>
                      <div className="director-info">
                        <h4 className="director-name">{director.name}</h4>
                        <p className="director-position">{director.position}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Section 2: Committees of the Board of The Company */}
                <div className="committees-wrapper">
                  <h3 className="committees-main-heading">
                    Committees of the Board of The Company
                  </h3>

                  <div className="committees-tables-grid">
                    {/* Committee I */}
                    <div className="committee-block">
                      <h4 className="committee-title">I. Audit Committee</h4>
                      <table className="committee-table">
                        <tbody>
                          <tr>
                            <td className="col-num">1</td>
                            <td className="col-name">Mr. Milind Shripad Sarwate</td>
                            <td className="col-role">Independent Director, Chairman</td>
                          </tr>
                          <tr>
                            <td className="col-num">2</td>
                            <td className="col-name">Dr. Kamal Kishore Sharma</td>
                            <td className="col-role">Independent Director, Member</td>
                          </tr>
                          <tr>
                            <td className="col-num">3</td>
                            <td className="col-name">Mr. Abhiroop Jayanthi</td>
                            <td className="col-role">Non-Executive Director, Member</td>
                          </tr>
                          <tr>
                            <td className="col-num">4</td>
                            <td className="col-name">Ms. Revati Parag Kasture</td>
                            <td className="col-role">Independent Director, Member</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    {/* Committee II */}
                    <div className="committee-block">
                      <h4 className="committee-title">II. Nomination and Remuneration Committee</h4>
                      <table className="committee-table">
                        <tbody>
                          <tr>
                            <td className="col-num">1</td>
                            <td className="col-name">Mr. Milind Sarwate</td>
                            <td className="col-role">Chairman</td>
                          </tr>
                          <tr>
                            <td className="col-num">2</td>
                            <td className="col-name">Dr. Kamal Sharma</td>
                            <td className="col-role">Member</td>
                          </tr>
                          <tr>
                            <td className="col-num">3</td>
                            <td className="col-name">Mr. Amit Jain</td>
                            <td className="col-role">Member</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    {/* Committee III */}
                    <div className="committee-block">
                      <h4 className="committee-title">III. Stakeholders Relationship Committee</h4>
                      <table className="committee-table">
                        <tbody>
                          <tr>
                            <td className="col-num">1</td>
                            <td className="col-name">Ms. Revati Parag Kasture</td>
                            <td className="col-role">Independent Director, Chairperson</td>
                          </tr>
                          <tr>
                            <td className="col-num">2</td>
                            <td className="col-name">Mr. Milind Shripad Sarwate</td>
                            <td className="col-role">Independent Director, Member</td>
                          </tr>
                          <tr>
                            <td className="col-num">3</td>
                            <td className="col-name">Mr. Rajaram Narayanan</td>
                            <td className="col-role">Managing Director, Member</td>
                          </tr>
                          <tr>
                            <td className="col-num">4</td>
                            <td className="col-name">Dr. Haribabu Bodepudi</td>
                            <td className="col-role">Managing Director & Group CEO</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    {/* Committee IV */}
                    <div className="committee-block">
                      <h4 className="committee-title">IV. Corporate Social Responsibility Committee</h4>
                      <table className="committee-table">
                        <tbody>
                          <tr>
                            <td className="col-num">1</td>
                            <td className="col-name">Dr. Kamal Sharma</td>
                            <td className="col-role">Chairman</td>
                          </tr>
                          <tr>
                            <td className="col-num">2</td>
                            <td className="col-name">Mr. Rajaram Narayanan</td>
                            <td className="col-role">Member</td>
                          </tr>
                          <tr>
                            <td className="col-num">3</td>
                            <td className="col-name">Dr. Haribabu Bodepudi</td>
                            <td className="col-role">Member</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    {/* Committee V */}
                    <div className="committee-block committee-full-width">
                      <h4 className="committee-title">V. Risk Management Committee</h4>
                      <table className="committee-table">
                        <tbody>
                          <tr>
                            <td className="col-num">1</td>
                            <td className="col-name">Mr. Abhiroop Jayanthi</td>
                            <td className="col-role">Chairman</td>
                          </tr>
                          <tr>
                            <td className="col-num">2</td>
                            <td className="col-name">Mr. Milind Sarwate</td>
                            <td className="col-role">Member</td>
                          </tr>
                          <tr>
                            <td className="col-num">3</td>
                            <td className="col-name">Mr. Rajaram Narayanan</td>
                            <td className="col-role">Member</td>
                          </tr>
                          <tr>
                            <td className="col-num">4</td>
                            <td className="col-name">Dr. Haribabu Bodepudi</td>
                            <td className="col-role">Member</td>
                          </tr>
                          <tr>
                            <td className="col-num">5</td>
                            <td className="col-name">Ms. Revati Kasture</td>
                            <td className="col-role">Member</td>
                          </tr>
                          <tr>
                            <td className="col-num">6</td>
                            <td className="col-name">Mr. Ramakant Singani</td>
                            <td className="col-role">Member</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Alivira Section */}
                  <h3 className="committees-main-heading alivira-heading">
                    Committees of the Board of Alivira Animal Health Limited
                  </h3>

                  <div className="committees-tables-grid">
                    <div className="committee-block committee-full-width">
                      <h4 className="committee-title">I. Corporate Social Responsibility Committee</h4>
                      <table className="committee-table">
                        <tbody>
                          <tr>
                            <td className="col-num">1</td>
                            <td className="col-name">Dr. Kamal Sharma</td>
                            <td className="col-role">Chairman</td>
                          </tr>
                          <tr>
                            <td className="col-num">2</td>
                            <td className="col-name">Mr. Rajaram Narayanan</td>
                            <td className="col-role">Member</td>
                          </tr>
                          <tr>
                            <td className="col-num">3</td>
                            <td className="col-name">Mr. Srinivas Vasireddy</td>
                            <td className="col-role">Member</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default CopGovernance;
