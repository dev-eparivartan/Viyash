import React from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './RegulatoryFilling.css';

const RegulatoryFilling = () => {
  const patentStats = [
    {
      id: 1,
      value: '190+',
      label: 'Patent applications filed',
      desc: 'Proactive IP ring-fencing safeguarding proprietary chemical processes and formulations',
      color: '#003D7A',
      iconBg: '#EEF4FF',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#003D7A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="16" y1="13" x2="8" y2="13"/>
          <line x1="16" y1="17" x2="8" y2="17"/>
          <polyline points="10 9 9 9 8 9"/>
        </svg>
      ),
    },
    {
      id: 2,
      value: '60+',
      label: 'Patents granted',
      desc: 'Secured patent protections across leading international intellectual property jurisdictions',
      color: '#F8931D',
      iconBg: '#FFF7ED',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F8931D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="7"/>
          <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
        </svg>
      ),
    },
  ];

  const filingsTableData = [
    { type: 'USDMF', count: 48, region: 'United States', desc: 'United States Drug Master File' },
    { type: 'USVMF', count: 31, region: 'United States (Veterinary)', desc: 'United States Veterinary Master File' },
    { type: 'EDMF', count: 33, region: 'Europe', desc: 'European Drug Master File' },
    { type: 'EDMF (Vet)', count: 9, region: 'Europe (Veterinary)', desc: 'European Drug Master File (Vet)' },
    { type: 'CEP', count: 27, region: 'Europe (EDQM)', desc: 'Certificate of Suitability' },
    { type: 'CEP (Vet)', count: 14, region: 'Europe (EDQM Vet)', desc: 'Certificate of Suitability (Veterinary)' },
    { type: 'CNDMF', count: 16, region: 'China (NMPA)', desc: 'China Drug Master File' },
    { type: 'KDMF', count: 9, region: 'South Korea (MFDS)', desc: 'Korean Drug Master File' },
    { type: 'CADIFA', count: 15, region: 'Brazil (ANVISA)', desc: 'Carta de Adequação de Dossiê de IFA' },
  ];

  const totalFilings = filingsTableData.reduce((acc, item) => acc + item.count, 0);

  // By Centre Capabilities
  const centresCapabilities = [
    {
      centre: 'Human Health (Appco)',
      tag: 'Human Health',
      tagColor: '#EA580C',
      tagBg: '#FFF7ED',
      borderColor: '#FED7AA',
      capabilities: 'OSD (non-onco) & onco-cytotoxic; generics plus complex pharmaceuticals',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
        </svg>
      ),
    },
    {
      centre: 'Animal Health (Alivira)',
      tag: 'Animal Health',
      tagColor: '#005CB9',
      tagBg: '#EFF6FF',
      borderColor: '#BFDBFE',
      capabilities: 'Generic & complex dosage forms — solid, liquid & sterile (oral solutions/suspensions, powders, premixes)',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#005CB9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="4" r="2"/>
          <circle cx="18" cy="8" r="2"/>
          <circle cx="20" cy="16" r="2"/>
          <path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.83A3.5 3.5 0 0 1 5.5 10Z"/>
        </svg>
      ),
    },
  ];

  // Global Footprint Countries
  const footprintMarkets = ['United States (ANDA)', 'European Union', 'Canada', 'Australia', 'Brazil', 'Mexico'];

  // Dosage Forms Matrix Table Data (Matching Slide)
  const dosageFormData = [
    { name: 'Oral Liquid', category: 'oral', isCategory: false, spain: null, turkey: null, brazil: 'blue', indiaAH: null, indiaHH: null },
    { name: 'Oral Solution', category: 'oral', isCategory: false, spain: 'blue', turkey: 'blue', brazil: 'blue', indiaAH: 'blue', indiaHH: 'orange' },
    { name: 'Liquid for inhalation', category: 'oral', isCategory: false, spain: 'blue', turkey: null, brazil: 'blue', indiaAH: 'blue', indiaHH: null },
    { name: 'Oral Suspension', category: 'oral', isCategory: false, spain: 'blue', turkey: 'blue', brazil: 'blue', indiaAH: 'blue', indiaHH: 'orange' },
    { name: 'Water Soluble Powder', category: 'oral', isCategory: false, spain: 'blue', turkey: null, brazil: 'blue', indiaAH: 'blue', indiaHH: 'orange' },
    { name: 'Drug Premix', category: 'oral', isCategory: false, spain: 'blue', turkey: null, brazil: null, indiaAH: null, indiaHH: null },
    { name: 'Nutritional Feed Add.', category: 'oral', isCategory: false, spain: null, turkey: null, brazil: null, indiaAH: null, indiaHH: null },
    { name: 'Injectable', category: 'injectable', isCategory: true, spain: null, turkey: null, brazil: null, indiaAH: 'blue', indiaHH: null },
    { name: 'Inj. Solution', category: 'injectable', isCategory: false, spain: null, turkey: 'blue', brazil: null, indiaAH: 'blue', indiaHH: null },
    { name: 'Inj. Suspension', category: 'injectable', isCategory: false, spain: null, turkey: 'blue', brazil: null, indiaAH: 'blue', indiaHH: null },
    { name: 'Pre-Filled Syringes', category: 'injectable', isCategory: false, spain: null, turkey: 'blue', brazil: null, indiaAH: 'blue', indiaHH: null },
    { name: 'Granules for Injection', category: 'injectable', isCategory: false, spain: null, turkey: null, brazil: null, indiaAH: 'blue', indiaHH: null },
    { name: 'Gases', category: 'topical', isCategory: true, spain: null, turkey: null, brazil: null, indiaAH: null, indiaHH: null },
    { name: 'Aerosols', category: 'topical', isCategory: false, spain: null, turkey: 'blue', brazil: null, indiaAH: null, indiaHH: null },
    { name: 'Pour On / Spot On', category: 'topical', isCategory: false, spain: null, turkey: 'blue', brazil: null, indiaAH: 'blue', indiaHH: null },
    { name: 'Disinfectants', category: 'topical', isCategory: false, spain: null, turkey: 'blue', brazil: null, indiaAH: 'blue', indiaHH: null },
    { name: 'Tablets', category: 'specialty', isCategory: false, spain: null, turkey: null, brazil: null, indiaAH: 'grey', indiaHH: 'orange' },
    { name: 'High potent formulations', category: 'specialty', isCategory: true, spain: null, turkey: null, brazil: null, indiaAH: null, indiaHH: 'grey' },
  ];

  // Active Category State
  const [selectedCategory, setSelectedCategory] = React.useState('all');

  const categories = [
    { id: 'all', label: 'All Forms', count: 18 },
    { id: 'oral', label: 'Oral & Solutions', count: 7 },
    { id: 'injectable', label: 'Injectables & Sterile', count: 5 },
    { id: 'topical', label: 'Inhalation & Topical', count: 4 },
    { id: 'specialty', label: 'Tablets & High Potent', count: 2 },
  ];

  const filteredDosageForms = selectedCategory === 'all'
    ? dosageFormData
    : dosageFormData.filter((item) => item.category === selectedCategory);

  // Senior Designer Checkmark / Status Badge Renderer
  const renderCheck = (type) => {
    if (!type) return <span className="matrix-cell-empty" />;
    if (type === 'blue') {
      return (
        <span className="matrix-status-pill status-blue" title="Active capability — Animal Health">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </span>
      );
    }
    if (type === 'orange') {
      return (
        <span className="matrix-status-pill status-orange" title="Active capability — Human Health">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </span>
      );
    }
    if (type === 'grey') {
      return (
        <span className="matrix-status-pill status-dev" title="Under development">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          <span className="dev-text">Under dev</span>
        </span>
      );
    }
    return null;
  };

  return (
    <section className="regulatory-filling-section" aria-label="Regulatory Filings">
      <div className="regulatory-filling-container">
        {/* Section Heading */}
        <SecHeading
          title="Regulatory Filings"
          description="Ring-fencing the R&D"
          align="center"
          descAlign="center"
          maxWidth={880}
        />

        {/* Top 2 IP Patent Highlights Cards */}
        <div className="regulatory-patents-grid">
          {patentStats.map((item) => (
            <div key={item.id} className="regulatory-patent-card">
              <div className="regulatory-patent-icon-box" style={{ background: item.iconBg }}>
                {item.icon}
              </div>
              <div className="regulatory-patent-content">
                <div className="regulatory-patent-value" style={{ color: item.color }}>
                  {item.value}
                </div>
                <div className="regulatory-patent-label">{item.label}</div>
                <p className="regulatory-patent-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Regulatory Filings Table Card */}
        <div className="regulatory-table-wrapper">
          <div className="regulatory-table-header">
            <div className="regulatory-table-title-group">
              <span className="regulatory-table-badge">Global Approvals</span>
              <h3 className="regulatory-table-title">Filing Portfolio Breakdown</h3>
            </div>
            <div className="regulatory-total-badge">
              Total Filings: <span className="regulatory-total-count">{totalFilings}</span>
            </div>
          </div>

          {/* Quick-glance Grid of Filing Pills */}
          <div className="regulatory-pills-grid">
            {filingsTableData.map((filing, idx) => (
              <div key={idx} className="regulatory-filing-pill">
                <span className="regulatory-pill-count">{filing.count}</span>
                <span className="regulatory-pill-code">{filing.type}</span>
              </div>
            ))}
          </div>

          {/* Detailed Table */}
          <div className="regulatory-table-scroll">
            <table className="regulatory-table">
              <thead>
                <tr>
                  <th className="col-type">Filing type</th>
                  <th className="col-desc">Description / Jurisdiction</th>
                  <th className="col-count">Count</th>
                </tr>
              </thead>
              <tbody>
                {filingsTableData.map((row, idx) => (
                  <tr key={idx}>
                    <td className="cell-type">
                      <span className="filing-type-chip">{row.type}</span>
                    </td>
                    <td className="cell-desc">
                      <span className="filing-full-desc">{row.desc}</span>
                      <span className="filing-region-tag">{row.region}</span>
                    </td>
                    <td className="cell-count">
                      <span className="filing-count-badge">{row.count}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* -----------------------------------------
            By Centre Capabilities & Global Footprint
        ----------------------------------------- */}
        <div className="regulatory-centres-wrapper">
          <div className="regulatory-section-subhead">
            <span className="regulatory-subhead-pill">Network Capabilities</span>
            <h3 className="regulatory-subhead-title">R&amp;D Centres &amp; Filing Footprint</h3>
          </div>

          {/* 2 Centre Cards */}
          <div className="regulatory-centres-grid">
            {centresCapabilities.map((item, idx) => (
              <div
                key={idx}
                className="regulatory-centre-card"
                style={{ borderColor: item.borderColor }}
              >
                <div className="regulatory-centre-card-header">
                  <div className="regulatory-centre-icon-box" style={{ background: item.tagBg }}>
                    {item.icon}
                  </div>
                  <div className="regulatory-centre-title-group">
                    <h4 className="regulatory-centre-name">{item.centre}</h4>
                    <span
                      className="regulatory-centre-badge"
                      style={{ color: item.tagColor, background: item.tagBg }}
                    >
                      {item.tag}
                    </span>
                  </div>
                </div>
                <div className="regulatory-centre-card-body">
                  <span className="regulatory-centre-label">Capabilities / Dosage forms:</span>
                  <p className="regulatory-centre-desc">{item.capabilities}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Filing Footprint Banner Card */}
          <div className="regulatory-footprint-card">
            <div className="regulatory-footprint-icon-box">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#003D7A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="2" y1="12" x2="22" y2="12"/>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
            </div>
            <div className="regulatory-footprint-content">
              <div className="regulatory-footprint-top">
                <h4 className="regulatory-footprint-title">Global Filing Footprint</h4>
                <p className="regulatory-footprint-text">
                  Generic applications filed across the <strong>EU, Canada, Australia, Brazil, and Mexico</strong>, alongside an established <strong>US ANDA</strong> track record.
                </p>
              </div>
              <div className="regulatory-footprint-chips">
                {footprintMarkets.map((market, idx) => (
                  <span key={idx} className="regulatory-market-chip">
                    {market}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* -----------------------------------------
            Dosage Forms Matrix Table (Senior Designer Redesign)
        ----------------------------------------- */}
        <div className="dosage-forms-matrix-wrapper">
          {/* Top Header Card */}
          <div className="dosage-matrix-header">
            <div className="dosage-matrix-title-group">
              <div className="dosage-matrix-badge-row">
                <span className="dosage-matrix-badge">Global Capabilities</span>
                <span className="dosage-matrix-badge-divider" />
                <span className="dosage-matrix-stat-text">18 Formulations across 4 Countries</span>
              </div>
              <h3 className="dosage-matrix-title">Dosage Forms Matrix</h3>
              <p className="dosage-matrix-desc">
                Cross-facility dosage form manufacturing and development capabilities across our European, Latin American, and Indian R&amp;D hubs.
              </p>
            </div>

            {/* Interactive Status Legend */}
            <div className="dosage-matrix-legend">
              <div className="matrix-legend-item">
                <span className="legend-indicator indicator-blue">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                </span>
                <span>Animal Health Active</span>
              </div>
              <div className="matrix-legend-item">
                <span className="legend-indicator indicator-orange">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                </span>
                <span>Human Health Active</span>
              </div>
              <div className="matrix-legend-item">
                <span className="legend-indicator indicator-dev">
                  <span className="indicator-pulse" />
                </span>
                <span>Under development</span>
              </div>
            </div>
          </div>

          {/* Interactive Category Filter Bar */}
          <div className="dosage-matrix-filter-bar">
            <div className="matrix-filter-tabs">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`matrix-filter-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                >
                  <span className="filter-label">{cat.label}</span>
                  <span className="filter-count">{cat.count}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Scroll Indicator */}
          <div className="matrix-mobile-scroll-hint">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
            <span>Scroll horizontally to view all centres</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </div>

          {/* Table Container */}
          <div className="dosage-matrix-scroll">
            <table className="dosage-matrix-table">
              <thead>
                <tr>
                  <th className="th-dosage-name">
                    <div className="column-header-card header-card-main">
                      <div className="header-card-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M10 2v7.31L4.69 18.5A2 2 0 0 0 6.41 21h11.18a2 2 0 0 0 1.72-2.5L14 9.31V2"/>
                          <line x1="8.5" y1="2" x2="15.5" y2="2"/>
                        </svg>
                      </div>
                      <span className="header-card-title">Dosage Form</span>
                    </div>
                  </th>

                  <th className="th-country">
                    <div className="column-header-card header-card-country">
                      <span className="country-flag-wrap">
                        <svg viewBox="0 0 20 20" width="20" height="20">
                          <circle cx="10" cy="10" r="10" fill="#AA151B"/>
                          <rect x="0" y="5" width="20" height="10" fill="#F1BF00"/>
                        </svg>
                      </span>
                      <span className="header-card-title">Spain</span>
                    </div>
                  </th>

                  <th className="th-country">
                    <div className="column-header-card header-card-country">
                      <span className="country-flag-wrap">
                        <svg viewBox="0 0 20 20" width="20" height="20">
                          <circle cx="10" cy="10" r="10" fill="#E30A17"/>
                          <circle cx="9" cy="10" r="4.5" fill="#FFF"/>
                          <circle cx="10.2" cy="10" r="3.6" fill="#E30A17"/>
                          <polygon points="12,10 13.5,10.5 12.8,11.8 12.2,10.6 11,10.8 11.8,9.8 11.2,8.6 12.4,9.2 13.2,8.2 12.8,9.6" fill="#FFF" transform="scale(0.8) translate(3, 2)"/>
                        </svg>
                      </span>
                      <span className="header-card-title">Turkey</span>
                    </div>
                  </th>

                  <th className="th-country">
                    <div className="column-header-card header-card-country">
                      <span className="country-flag-wrap">
                        <svg viewBox="0 0 20 20" width="20" height="20">
                          <circle cx="10" cy="10" r="10" fill="#009B3A"/>
                          <polygon points="10,3.5 17,10 10,16.5 3,10" fill="#FEDF00"/>
                          <circle cx="10" cy="10" r="4" fill="#002776"/>
                        </svg>
                      </span>
                      <span className="header-card-title">Brazil</span>
                    </div>
                  </th>

                  <th className="th-country">
                    <div className="column-header-card header-card-country">
                      <span className="country-flag-wrap">
                        <svg viewBox="0 0 20 20" width="20" height="20">
                          <circle cx="10" cy="10" r="10" fill="#FFF"/>
                          <rect x="0" y="0" width="20" height="6.6" fill="#FF9933"/>
                          <rect x="0" y="13.4" width="20" height="6.6" fill="#138808"/>
                          <circle cx="10" cy="10" r="2.4" fill="none" stroke="#000080" strokeWidth="0.8"/>
                        </svg>
                      </span>
                      <span className="header-card-title">India (AH)</span>
                    </div>
                  </th>

                  <th className="th-country th-country-hh">
                    <div className="column-header-card header-card-hh">
                      <span className="country-flag-wrap">
                        <svg viewBox="0 0 20 20" width="20" height="20">
                          <circle cx="10" cy="10" r="10" fill="#FFF"/>
                          <rect x="0" y="0" width="20" height="6.6" fill="#FF9933"/>
                          <rect x="0" y="13.4" width="20" height="6.6" fill="#138808"/>
                          <circle cx="10" cy="10" r="2.4" fill="none" stroke="#000080" strokeWidth="0.8"/>
                        </svg>
                      </span>
                      <span className="header-card-title">India (HH)</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredDosageForms.map((row, idx) => (
                  <tr
                    key={idx}
                    className={`matrix-row ${row.isCategory ? 'matrix-row-highlight' : ''}`}
                  >
                    <td className="matrix-cell-name">
                      <div className="dosage-item-wrapper">
                        {row.isCategory && <span className="category-marker" />}
                        <span className={`dosage-title-text ${row.isCategory ? 'is-category-title' : ''}`}>
                          {row.name}
                        </span>
                      </div>
                    </td>
                    <td className="matrix-cell-check">{renderCheck(row.spain)}</td>
                    <td className="matrix-cell-check">{renderCheck(row.turkey)}</td>
                    <td className="matrix-cell-check">{renderCheck(row.brazil)}</td>
                    <td className="matrix-cell-check">{renderCheck(row.indiaAH)}</td>
                    <td className="matrix-cell-check cell-hh-col">{renderCheck(row.indiaHH)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </section>
  );
};

export default RegulatoryFilling;
