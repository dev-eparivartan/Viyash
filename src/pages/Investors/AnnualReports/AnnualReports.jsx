import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import SecHeading from '../../../components/SecHeading/SecHeading';
import './AnnualReports.css';

const AnnualReports = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'reports';

  const [activeTab, setActiveTab] = useState(
    initialTab === 'financials' ? 'financials' : initialTab === 'agm' ? 'agm' : 'reports'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [yearDropdownOpen, setYearDropdownOpen] = useState(false);

  const yearDropdownRef = useRef(null);

  const yearOptions = [
    { value: 'all', label: 'All Years' },
    { value: '2025-2026', label: 'FY 2025-2026' },
    { value: '2024-2025', label: 'FY 2024-2025' },
    { value: '2023-2024', label: 'FY 2023-2024' },
    { value: '2022-2023', label: 'FY 2022-2023' },
    { value: '2021-2022', label: 'FY 2021-2022' },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (yearDropdownRef.current && !yearDropdownRef.current.contains(event.target)) {
        setYearDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const tabs = [
    { id: 'reports', label: 'Annual Reports' },
    { id: 'financials', label: 'Subsidiary Financials' },
    { id: 'agm', label: 'AGM / Postal Ballot' },
  ];

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setSearchQuery('');
    setSelectedYear('all');
    setCurrentPage(1);
    setSearchParams({ tab: tabId });
  };

  // Mock Data for Tab 1: Annual Reports
  const annualReportsData = [
    {
      fy: 'FY 2025–2026',
      yearRange: '2025-2026',
      items: [
        { id: 'ar-1', title: 'Draft Viyash AOA', year: '2025-2026' },
        { id: 'ar-2', title: 'MGT-7', year: '2025-2026' },
        { id: 'ar-3', title: 'ESOP Disclosure 2025-26', year: '2025-2026' },
        { id: 'ar-4', title: 'Business Responsibility and Sustainability Report FY 2025-26', year: '2025-2026' },
        { id: 'ar-5', title: 'Annual Report FY 2025-26', year: '2025-2026' },
      ],
    },
    {
      fy: 'FY 2024–2025',
      yearRange: '2024-2025',
      items: [
        { id: 'ar-6', title: 'MGT-7 2024-25', year: '2024-2025' },
        { id: 'ar-7', title: 'ESOP Disclosure', year: '2024-2025' },
        { id: 'ar-8', title: 'Business Responsibility and Sustainability Report FY 2024-25', year: '2024-2025' },
        { id: 'ar-9', title: 'Annual Report FY 2024-25', year: '2024-2025' },
      ],
    },
    {
      fy: 'FY 2023–2024',
      yearRange: '2023-2024',
      items: [
        { id: 'ar-10', title: 'MGT-7 2023-24', year: '2023-2024' },
        { id: 'ar-11', title: 'Business Responsibility and Sustainability Report FY 23-24', year: '2023-2024' },
        { id: 'ar-12', title: 'Annual Report 2023-24', year: '2023-2024' },
      ],
    },
    {
      fy: 'FY 2022–2023',
      yearRange: '2022-2023',
      items: [
        { id: 'ar-13', title: 'Business Responsibility and Sustainability FY 22-23', year: '2022-2023' },
        { id: 'ar-14', title: 'Postal ballot notice Sept 20, 2023', year: '2022-2023' },
        { id: 'ar-15', title: 'MGT 7 2022-23', year: '2022-2023' },
        { id: 'ar-16', title: 'Annual Report 2022-23', year: '2022-2023' },
      ],
    },
    {
      fy: 'FY 2021–2022',
      yearRange: '2021-2022',
      items: [
        { id: 'ar-17', title: 'Postal Ballot Notice-November 10, 2022', year: '2021-2022' },
        { id: 'ar-18', title: 'Certificate under 163(2)', year: '2021-2022' },
        { id: 'ar-19', title: 'Business Responsibility Report FY 2021-22', year: '2021-2022' },
        { id: 'ar-20', title: 'AGM Notice 2021-22', year: '2021-2022' },
        { id: 'ar-21', title: 'Annual Report 2021-22', year: '2021-2022' },
        { id: 'ar-22', title: 'Annual Return 2021-22', year: '2021-2022' },
        { id: 'ar-23', title: 'Report FY 2021-22', year: '2021-2022' },
        { id: 'ar-24', title: 'Postal Ballot Notice January 14, 2022', year: '2021-2022' },
      ],
    },
  ];

  // Mock Data for Tab 2: Subsidiary Financials
  const subsidiaryFinancialsData = [
    {
      fy: 'FY 2025–2026',
      yearRange: '2025-2026',
      items: [
        { id: 'sf-1', title: 'Alvira Animal Health Limited Ireland', year: '2025-2026' },
        { id: 'sf-2', title: 'Alvira Animal Health Limited', year: '2025-2026' },
        { id: 'sf-3', title: 'Alvira Animal Health UK Ltd', year: '2025-2026' },
        { id: 'sf-4', title: 'Alvira Animal Health USA LLC', year: '2025-2026' },
        { id: 'sf-5', title: 'Alvira Italia S.R.L', year: '2025-2026' },
        { id: 'sf-6', title: 'Alvira NV (Formerly Known as Fendigo SA)', year: '2025-2026' },
        { id: 'sf-7', title: 'Alvira Saude Animal Brasil Participacoes Ltda', year: '2025-2026' },
        { id: 'sf-8', title: 'Alvira Saude Animal Ltda., Brazil', year: '2025-2026' },
        { id: 'sf-9', title: 'Alvira_BV (Formerly Known as Fendigo BV)', year: '2025-2026' },
        { id: 'sf-10', title: 'Appco Pharma LLC, USA', year: '2025-2026' },
        { id: 'sf-11', title: 'Bremer Pharma GmbH', year: '2025-2026' },
        { id: 'sf-12', title: 'Expeden Distribuidora De Produtos Veterinarios Ltda', year: '2025-2026' },
        { id: 'sf-13', title: 'Laboratorios Karizoo S.A D.E C.V (Mexico)', year: '2025-2026' },
        { id: 'sf-14', title: 'Laboratorios Karizoo S.A', year: '2025-2026' },
        { id: 'sf-15', title: 'N-VET AB', year: '2025-2026' },
        { id: 'sf-16', title: 'Phytotherapic Solutions S', year: '2025-2026' },
        { id: 'sf-17', title: 'Provet Veterinar Urunleri San Ve Tic A S', year: '2025-2026' },
        { id: 'sf-18', title: 'Topkim Tapikapi Ilac Promos Sanayi Ve Ticaret A S', year: '2025-2026' },
        { id: 'sf-19', title: 'Vila Vina Participacions S.L', year: '2025-2026' },
      ],
    },
    {
      fy: 'FY 2024–2025',
      yearRange: '2024-2025',
      items: [
        { id: 'sf-20', title: 'SRL Signed FS FY-25', year: '2024-2025' },
        { id: 'sf-21', title: 'AAHL, India FS FY-2025', year: '2024-2025' },
        { id: 'sf-22', title: 'ESOP Trust FS FY 2025', year: '2024-2025' },
        { id: 'sf-23', title: 'Alvira UK FS FY 2024-25', year: '2024-2025' },
        { id: 'sf-24', title: 'Alvira USA FS FY 2024-25', year: '2024-2025' },
      ],
    },
  ];

  // Mock Data for Tab 3: AGM / Postal Ballot
  const agmData = [
    {
      fy: 'FY 2025–2026',
      yearRange: '2025-2026',
      items: [
        { id: 'agm-1', title: 'AGM Notice FY 2025-26', year: '2025-2026' },
        { id: 'agm-2', title: 'Postal Ballot Notice Oct 2025', year: '2025-2026' },
        { id: 'agm-3', title: 'Scrutinizer Report 2025-26', year: '2025-2026' },
        { id: 'agm-4', title: 'Voting Results AGM 2025', year: '2025-2026' },
      ],
    },
    {
      fy: 'FY 2024–2025',
      yearRange: '2024-2025',
      items: [
        { id: 'agm-5', title: 'AGM Notice FY 2024-25', year: '2024-2025' },
        { id: 'agm-6', title: 'Postal Ballot Notice Sept 2024', year: '2024-2025' },
        { id: 'agm-7', title: 'Scrutinizer Report 2024-25', year: '2024-2025' },
        { id: 'agm-8', title: 'Voting Results AGM 2024', year: '2024-2025' },
      ],
    },
    {
      fy: 'FY 2023–2024',
      yearRange: '2023-2024',
      items: [
        { id: 'agm-9', title: 'AGM Notice 2023-24', year: '2023-2024' },
        { id: 'agm-10', title: 'Scrutinizer Report 2023-24', year: '2023-2024' },
        { id: 'agm-11', title: 'Voting Results 2023-24', year: '2023-2024' },
      ],
    },
  ];

  // Pick dataset based on active tab
  const activeDataset = useMemo(() => {
    if (activeTab === 'financials') return subsidiaryFinancialsData;
    if (activeTab === 'agm') return agmData;
    return annualReportsData;
  }, [activeTab]);

  // Filter dataset by year and search query
  const filteredDataset = useMemo(() => {
    return activeDataset
      .map((group) => {
        if (selectedYear !== 'all' && group.yearRange !== selectedYear) {
          return null;
        }

        const filteredItems = group.items.filter((item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase())
        );

        if (filteredItems.length === 0) return null;

        return {
          ...group,
          items: filteredItems,
        };
      })
      .filter(Boolean);
  }, [activeDataset, selectedYear, searchQuery]);

  // Tab Title helper
  const getTabTitle = () => {
    if (activeTab === 'financials') return 'Subsidiary Financials';
    if (activeTab === 'agm') return 'AGM / Postal Ballot';
    return 'Annual Reports';
  };

  const handleDownload = (itemTitle) => {
    // Demo download alert or anchor trigger
    const dummyPdfUrl = '#';
    const link = document.createElement('a');
    link.href = dummyPdfUrl;
    link.download = `${itemTitle.replace(/\s+/g, '_')}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="annual-reports-page">
      <section className="annual-reports-hero-section">
        <div className="annual-reports-container">
          {/* Main Title Header */}
          <SecHeading
            title="Annual Reports & Financials"
            align="center"
            descAlign="center"
            className="reports-heading"
          />
          <p className="reports-subtitle">
            Access annual reports, subsidiary financials, AGM notices, and postal ballot documents of Viyash Scientific Limited.
          </p>

          {/* Sub-Navigation Tabs */}
          <div className="reports-tabs-wrapper">
            <ul className="reports-tabs-list" role="tablist">
              {tabs.map((tab) => (
                <li key={tab.id} role="presentation">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    className={`reports-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => handleTabChange(tab.id)}
                  >
                    {tab.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Main Card Wrapper */}
          <div className="reports-main-card">
            {/* Card Header Bar (Title & Search/Filter Controls) */}
            <div className="card-header-bar">
              <h3 className="card-header-title">{getTabTitle()}</h3>

              <div className="card-controls-wrap">
                {/* Search Input */}
                <div className="search-input-box">
                  <svg
                    className="search-svg"
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search documents..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-control-input"
                  />
                </div>

                {/* Custom Year Dropdown */}
                <div className="year-select-box" ref={yearDropdownRef}>
                  <svg
                    className="calendar-svg"
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  <button
                    type="button"
                    className={`year-dropdown-btn ${yearDropdownOpen ? 'open' : ''}`}
                    onClick={() => setYearDropdownOpen((prev) => !prev)}
                    aria-label="Filter by Financial Year"
                    aria-expanded={yearDropdownOpen}
                  >
                    <span>
                      {yearOptions.find((opt) => opt.value === selectedYear)?.label || 'All Years'}
                    </span>
                  </button>
                  <svg
                    className={`chevron-svg ${yearDropdownOpen ? 'open' : ''}`}
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>

                  {yearDropdownOpen && (
                    <div className="year-dropdown-popup" role="menu">
                      {yearOptions.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          className={`year-dropdown-option ${selectedYear === opt.value ? 'selected' : ''}`}
                          onClick={() => {
                            setSelectedYear(opt.value);
                            setYearDropdownOpen(false);
                          }}
                          role="menuitem"
                        >
                          <span>{opt.label}</span>
                          {selectedYear === opt.value && (
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="#003D7A"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Document Groups Body */}
            <div className="card-content-body">
              {filteredDataset.length === 0 ? (
                <div className="no-docs-found">
                  <p>No documents found matching your criteria.</p>
                </div>
              ) : (
                filteredDataset.map((group) => (
                  <div key={group.fy} className="fy-document-group">
                    {/* FY Header Bar */}
                    <div className="fy-group-header">
                      <div className="fy-group-title">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#003D7A"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                          <line x1="16" y1="2" x2="16" y2="6" />
                          <line x1="8" y1="2" x2="8" y2="6" />
                          <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                        <h4>{group.fy}</h4>
                      </div>
                      <span className="fy-file-count">{group.items.length} files</span>
                    </div>

                    {/* FY Documents Grid */}
                    <div className="doc-cards-grid">
                      {group.items.map((item) => (
                        <div key={item.id} className="doc-card">
                          <div className="doc-card-top">
                            <div className="pdf-icon-badge" aria-hidden="true">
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
                            <h5 className="doc-card-title">{item.title}</h5>
                          </div>

                          <div className="doc-card-bottom">
                            <span className="doc-year-tag">{item.year}</span>
                            <button
                              type="button"
                              className="doc-download-btn"
                              aria-label={`Download ${item.title}`}
                              onClick={() => handleDownload(item.title)}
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
                ))
              )}
            </div>

            {/* Pagination Controls */}
            <div className="card-pagination-bar">
              <button
                type="button"
                className="pagination-btn prev-btn"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              >
                &larr; Previous
              </button>

              <div className="pagination-numbers">
                {[1, 2, 3, 4, 5].map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    className={`page-num-btn ${currentPage === pageNum ? 'active' : ''}`}
                    onClick={() => setCurrentPage(pageNum)}
                  >
                    {pageNum}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="pagination-btn next-btn"
                disabled={currentPage === 5}
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, 5))}
              >
                Next &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AnnualReports;
