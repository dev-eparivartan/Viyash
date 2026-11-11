import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import SecHeading from '../../../components/SecHeading/SecHeading';
import './Financials.css';
import {
  quarterlyFinancialList,
  pressReleaseList,
  presentationsList,
} from './financialsData';

const Financials = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'quarterly';

  const [activeTab, setActiveTab] = useState(
    initialTab === 'press' ? 'press' : initialTab === 'presentation' ? 'presentation' : 'quarterly'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState('all');
  const [selectedQuarter, setSelectedQuarter] = useState('all');
  const [yearDropdownOpen, setYearDropdownOpen] = useState(false);
  const [quarterDropdownOpen, setQuarterDropdownOpen] = useState(false);

  const yearDropdownRef = useRef(null);
  const quarterDropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (yearDropdownRef.current && !yearDropdownRef.current.contains(event.target)) {
        setYearDropdownOpen(false);
      }
      if (quarterDropdownRef.current && !quarterDropdownRef.current.contains(event.target)) {
        setQuarterDropdownOpen(false);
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
    setSelectedQuarter('all');
    setSearchParams({ tab: tabId });
  };

  // Dynamic list based on active tab
  const rawData = useMemo(() => {
    if (activeTab === 'quarterly') return quarterlyFinancialList;
    if (activeTab === 'press') return pressReleaseList;
    return presentationsList;
  }, [activeTab]);

  // Dynamic Year Options
  const yearOptions = useMemo(() => {
    if (activeTab === 'presentation') return [];
    const uniquePeriods = Array.from(
      new Set(rawData.map((item) => item.period).filter(Boolean))
    );
    // Sort descending e.g. 2026-2027 down to 2012-2013
    uniquePeriods.sort((a, b) => b.localeCompare(a));
    return [
      { value: 'all', label: 'All Years' },
      ...uniquePeriods.map((p) => ({ value: p, label: `FY ${p}` })),
    ];
  }, [rawData, activeTab]);

  // Quarter Options
  const quarterOptions = [
    { value: 'all', label: 'All Quarters' },
    { value: 'Q1', label: 'Q1' },
    { value: 'Q2', label: 'Q2' },
    { value: 'Q3', label: 'Q3' },
    { value: 'Q4', label: 'Q4' },
  ];

  // Helper title for active tab
  const getTabTitle = () => {
    if (activeTab === 'press') return 'Press Release';
    if (activeTab === 'presentation') return 'Presentation';
    return 'Quarterly Financial';
  };

  // Download / View Handler
  const handleDownload = (item) => {
    if (!item || !item.filePath) return;
    const link = document.createElement('a');
    link.href = encodeURI(item.filePath);
    link.download = item.fileName || `${item.title.replace(/\s+/g, '_')}.${item.type === 'audio' ? 'mp3' : 'pdf'}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filter presentation documents (flat list)
  const filteredPresentations = useMemo(() => {
    if (activeTab !== 'presentation') return [];
    return presentationsList.filter((item) =>
      item.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
    );
  }, [activeTab, searchQuery]);

  // Grouped datasets for Quarterly & Press Release
  const groupedData = useMemo(() => {
    if (activeTab === 'presentation') return [];

    let filtered = rawData.filter((item) => {
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.trim().toLowerCase());
      const matchesYear = selectedYear === 'all' || item.period === selectedYear;
      const matchesQuarter =
        activeTab !== 'quarterly' ||
        selectedQuarter === 'all' ||
        (item.quarter && item.quarter.toUpperCase() === selectedQuarter.toUpperCase());

      return matchesSearch && matchesYear && matchesQuarter;
    });

    // Group by period (year)
    const groupsMap = new Map();
    filtered.forEach((item) => {
      const key = item.period ? `FY ${item.period}` : 'General';
      if (!groupsMap.has(key)) {
        groupsMap.set(key, {
          fy: key,
          period: item.period || '',
          items: [],
        });
      }
      groupsMap.get(key).items.push(item);
    });

    // Return groups in reverse chronological order
    const groups = Array.from(groupsMap.values());
    groups.sort((a, b) => b.period.localeCompare(a.period));
    return groups;
  }, [activeTab, rawData, searchQuery, selectedYear, selectedQuarter]);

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
                  {searchQuery && (
                    <button
                      type="button"
                      className="search-clear-btn"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                    >
                      &times;
                    </button>
                  )}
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
                      onClick={() => {
                        setYearDropdownOpen((prev) => !prev);
                        setQuarterDropdownOpen(false);
                      }}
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

                {/* Quarter Dropdown (Only for Quarterly Financial tab) */}
                {activeTab === 'quarterly' && (
                  <div className="quarter-select-box" ref={quarterDropdownRef}>
                    <button
                      type="button"
                      className={`year-dropdown-btn quarter-dropdown-btn ${quarterDropdownOpen ? 'open' : ''}`}
                      onClick={() => {
                        setQuarterDropdownOpen((prev) => !prev);
                        setYearDropdownOpen(false);
                      }}
                      aria-label="Filter by Quarter"
                      aria-expanded={quarterDropdownOpen}
                    >
                      <span>
                        {quarterOptions.find((opt) => opt.value === selectedQuarter)?.label || 'All Quarters'}
                      </span>
                    </button>
                    <svg
                      className={`chevron-svg ${quarterDropdownOpen ? 'open' : ''}`}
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

                    {quarterDropdownOpen && (
                      <div className="year-dropdown-popup" role="menu">
                        {quarterOptions.map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            className={`year-dropdown-option ${selectedQuarter === opt.value ? 'selected' : ''}`}
                            onClick={() => {
                              setSelectedQuarter(opt.value);
                              setQuarterDropdownOpen(false);
                            }}
                            role="menuitem"
                          >
                            <span>{opt.label}</span>
                            {selectedQuarter === opt.value && (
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
                      <div
                        key={item.id}
                        className="doc-card presentation-card"
                        onClick={() => handleDownload(item)}
                        style={{ cursor: 'pointer' }}
                        title={`Click to view/download ${item.title}`}
                      >
                        <div className="doc-card-top">
                          <div className="doc-card-header-row">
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
                          </div>
                          <h5 className="doc-card-title">{item.title}</h5>
                        </div>

                        <div className="doc-card-bottom">
                          <span className="doc-year-tag">PDF</span>
                          <button
                            type="button"
                            className="doc-download-btn"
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
                )
              ) : (
                /* FY Grouped Layout for Quarterly Financial and Press Release */
                groupedData.length === 0 ? (
                  <div className="no-docs-found">
                    <p>No documents found matching your criteria.</p>
                  </div>
                ) : (
                  groupedData.map((group) => (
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
                          <div
                            key={item.id}
                            className="doc-card"
                            onClick={() => handleDownload(item)}
                            style={{ cursor: 'pointer' }}
                            title={`Click to view/download ${item.title}`}
                          >
                            <div className="doc-card-top">
                              <div className="doc-card-header-row">
                                {item.type === 'audio' ? (
                                  <div className="audio-icon-badge" aria-hidden="true" title="Audio Recording">
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      width="18"
                                      height="18"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke="#2563EB"
                                      strokeWidth="2"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    >
                                      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
                                      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                                      <line x1="12" y1="19" x2="12" y2="22" />
                                    </svg>
                                  </div>
                                ) : (
                                  <div className="pdf-icon-badge" aria-hidden="true" title="PDF Document">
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
                                )}

                                {item.quarter && (
                                  <span className={`quarter-badge badge-${item.quarter.toLowerCase()}`}>
                                    {item.quarter}
                                  </span>
                                )}
                              </div>

                              <h5 className="doc-card-title">{item.title}</h5>
                            </div>

                            <div className="doc-card-bottom">
                              <span className="doc-year-tag">{item.period || item.year}</span>
                              <button
                                type="button"
                                className="doc-download-btn"
                                aria-label={`Download ${item.title}`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDownload(item);
                                }}
                                title={item.type === 'audio' ? 'Play / Download Audio' : 'Download PDF'}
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
