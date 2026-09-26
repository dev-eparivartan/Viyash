import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import SecHeading from '../../../components/SecHeading/SecHeading';
import './Financials.css';

const Financials = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'quarterly';

  const [activeTab, setActiveTab] = useState(
    initialTab === 'press' ? 'press' : initialTab === 'presentation' ? 'presentation' : 'quarterly'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState('all');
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
    { id: 'quarterly', label: 'Quarterly Financial' },
    { id: 'press', label: 'Press Release' },
    { id: 'presentation', label: 'Presentation' },
  ];

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setSearchQuery('');
    setSelectedYear('all');
    setSearchParams({ tab: tabId });
  };

  // Dataset for Tab 1: Quarterly Financial
  const quarterlyData = [
    {
      fy: 'FY 2025–2026',
      yearRange: '2025-2026',
      items: [
        { id: 'q-1', title: 'Q1 Financial Results FY 2025-26', year: '2025-2026' },
        { id: 'q-2', title: 'Q2 Financial Results FY 2025-26', year: '2025-2026' },
        { id: 'q-3', title: 'Q3 Financial Results FY 2025-26', year: '2025-2026' },
        { id: 'q-4', title: 'Outcome of Board Meeting Q3 FY 2025-26', year: '2025-2026' },
      ],
    },
    {
      fy: 'FY 2024–2025',
      yearRange: '2024-2025',
      items: [
        { id: 'q-5', title: 'Q1 Financial Results FY 2024-25', year: '2024-2025' },
        { id: 'q-6', title: 'Q2 Financial Results FY 2024-25', year: '2024-2025' },
        { id: 'q-7', title: 'Q3 Financial Results FY 2024-25', year: '2024-2025' },
        { id: 'q-8', title: 'Q4 & Audited Financial Results FY 2024-25', year: '2024-2025' },
        { id: 'q-9', title: 'Outcome of Board Meeting Audited Results FY 24-25', year: '2024-2025' },
      ],
    },
    {
      fy: 'FY 2023–2024',
      yearRange: '2023-2024',
      items: [
        { id: 'q-10', title: 'Q1 Financial Results FY 2023-24', year: '2023-2024' },
        { id: 'q-11', title: 'Q2 Financial Results FY 2023-24', year: '2023-2024' },
        { id: 'q-12', title: 'Q3 Financial Results FY 2023-24', year: '2023-2024' },
        { id: 'q-13', title: 'Q4 & Audited Financial Results 2023-24', year: '2023-2024' },
      ],
    },
    {
      fy: 'FY 2022–2023',
      yearRange: '2022-2023',
      items: [
        { id: 'q-14', title: 'Q1 Financial Results 2022-23', year: '2022-2023' },
        { id: 'q-15', title: 'Q2 Financial Results 2022-23', year: '2022-2023' },
        { id: 'q-16', title: 'Q3 Financial Results 2022-23', year: '2022-2023' },
        { id: 'q-17', title: 'Q4 & Annual Financial Statement 2022-23', year: '2022-2023' },
      ],
    },
    {
      fy: 'FY 2021–2022',
      yearRange: '2021-2022',
      items: [
        { id: 'q-18', title: 'Q1 Financial Results 2021-22', year: '2021-2022' },
        { id: 'q-19', title: 'Q2 Financial Results 2021-22', year: '2021-2022' },
        { id: 'q-20', title: 'Q3 Financial Results 2021-22', year: '2021-2022' },
        { id: 'q-21', title: 'Annual Financial Results FY 2021-22', year: '2021-2022' },
      ],
    },
  ];

  // Dataset for Tab 2: Press Release
  const pressReleaseData = [
    {
      fy: 'FY 2025–2026',
      yearRange: '2025-2026',
      items: [
        { id: 'pr-1', title: 'Press Release - Q1 Performance & Expansion', year: '2025-2026' },
        { id: 'pr-2', title: 'Press Release - Q2 Financial Results Announcement', year: '2025-2026' },
        { id: 'pr-3', title: 'Press Release - Strategic R&D Partnership', year: '2025-2026' },
        { id: 'pr-4', title: 'Press Release - US FDA Inspection Compliance', year: '2025-2026' },
      ],
    },
    {
      fy: 'FY 2024–2025',
      yearRange: '2024-2025',
      items: [
        { id: 'pr-5', title: 'Press Release - Annual Financial Growth FY 2024-25', year: '2024-2025' },
        { id: 'pr-6', title: 'Press Release - Q3 Earnings Highlights', year: '2024-2025' },
        { id: 'pr-7', title: 'Press Release - Capacity Expansion at Visakhapatnam Facility', year: '2024-2025' },
        { id: 'pr-8', title: 'Press Release - Q2 Earnings Update', year: '2024-2025' },
      ],
    },
    {
      fy: 'FY 2023–2024',
      yearRange: '2023-2024',
      items: [
        { id: 'pr-9', title: 'Press Release - Full Year Financial Results FY 23-24', year: '2023-2024' },
        { id: 'pr-10', title: 'Press Release - Q3 Performance Overview', year: '2023-2024' },
        { id: 'pr-11', title: 'Press Release - Innovation Award Achievement', year: '2023-2024' },
      ],
    },
    {
      fy: 'FY 2022–2023',
      yearRange: '2022-2023',
      items: [
        { id: 'pr-12', title: 'Press Release - Financial Results Q4 FY 22-23', year: '2022-2023' },
        { id: 'pr-13', title: 'Press Release - Business Highlights & Strategic Goals', year: '2022-2023' },
      ],
    },
  ];

  // Dataset for Tab 3: Presentation (Single flat list grid as shown in Image 1)
  const presentationItems = [
    { id: 'p-1', title: '36th AGM Presentation' },
    { id: 'p-2', title: '35th AGM Presentation' },
    { id: 'p-3', title: 'Investors Presentation Nov 2019' },
    { id: 'p-4', title: '34th AGM Presentation' },
    { id: 'p-5', title: 'Investors Presentation May 2019' },
    { id: 'p-6', title: 'Investors Presentation February 2019' },
    { id: 'p-7', title: 'Investors Presentation November 2018' },
    { id: 'p-8', title: 'Investors Presentation September 2018' },
    { id: 'p-9', title: 'Investor Presentation AGM September 27, 2018' },
    { id: 'p-10', title: 'Investors Presentation August 2018' },
    { id: 'p-11', title: 'Investors Presentation June 2018' },
    { id: 'p-12', title: 'Investors Presentation March 2018' },
    { id: 'p-13', title: 'Investors Presentation January 2018' },
    { id: 'p-14', title: 'Investors Presentation November 2017' },
    { id: 'p-15', title: 'Investors Presentation September 26, 2017' },
    { id: 'p-16', title: 'Investors Presentation September 22, 2016' },
    { id: 'p-17', title: 'AGM Presentation 2015-16' },
    { id: 'p-18', title: 'General Meeting Presentation' },
    { id: 'p-19', title: 'Corporate Presentation' },
    { id: 'p-20', title: 'Investors Presentation' },
  ];

  // Pick dataset based on active tab
  const activeDataset = useMemo(() => {
    if (activeTab === 'press') return pressReleaseData;
    if (activeTab === 'quarterly') return quarterlyData;
    return null;
  }, [activeTab]);

  // Filter FY grouped dataset
  const filteredDataset = useMemo(() => {
    if (!activeDataset) return [];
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

  // Filter Presentation items
  const filteredPresentations = useMemo(() => {
    if (activeTab !== 'presentation') return [];
    return presentationItems.filter((item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [activeTab, searchQuery]);

  const getTabTitle = () => {
    if (activeTab === 'press') return 'Press Release';
    if (activeTab === 'presentation') return 'Presentation';
    return 'Quarterly Financial';
  };

  const handleDownload = (itemTitle) => {
    const dummyPdfUrl = '#';
    const link = document.createElement('a');
    link.href = dummyPdfUrl;
    link.download = `${itemTitle.replace(/\s+/g, '_')}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="financials-page">
      <section className="financials-hero-section">
        <div className="financials-container">
          {/* Main Title Header */}
          <SecHeading
            title="Financials"
            align="center"
            descAlign="center"
            className="financials-heading"
          />

          {/* Sub-Navigation Tabs */}
          <div className="financials-tabs-wrapper">
            <ul className="financials-tabs-list" role="tablist">
              {tabs.map((tab) => (
                <li key={tab.id} role="presentation">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    className={`financials-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => handleTabChange(tab.id)}
                  >
                    {tab.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Main Card Wrapper */}
          <div className="financials-main-card">
            {/* Card Header Bar */}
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

                {/* Custom Year Dropdown (Only for Quarterly Financial & Press Release tabs) */}
                {activeTab !== 'presentation' && (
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
                )}
              </div>
            </div>

            {/* Content Body */}
            <div className="card-content-body">
              {activeTab === 'presentation' ? (
                /* Presentation Tab Layout (Flat 4-column Grid) */
                filteredPresentations.length === 0 ? (
                  <div className="no-docs-found">
                    <p>No presentation documents found matching your search.</p>
                  </div>
                ) : (
                  <div className="doc-cards-grid">
                    {filteredPresentations.map((item) => (
                      <div key={item.id} className="doc-card presentation-card">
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
                )
              ) : (
                /* FY Grouped Layout for Quarterly Financial and Press Release */
                filteredDataset.length === 0 ? (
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
                )
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Financials;
