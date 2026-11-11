import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import SecHeading from '../../../components/SecHeading/SecHeading';
import './StakeHolderInfo.css';
import {
  moaList,
  sharePriceList,
  creditRatingLongTerm,
  creditRatingShortTerm,
  shareholdingPatternList,
  dividendList,
  archiveList,
  amalgamatedCompaniesList,
  downloadsList,
} from './stakeholderData';

const StakeHolderInfo = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'moa';

  const validTabs = [
    'moa',
    'share-price',
    'credit',
    'shareholding',
    'dividend',
    'archive',
    'amalgamated',
    'downloads',
  ];

  const [activeTab, setActiveTab] = useState(
    validTabs.includes(initialTab) ? initialTab : 'moa'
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
    { id: 'moa', label: 'MOA-AOA' },
    { id: 'share-price', label: 'Share price' },
    { id: 'credit', label: 'Credit Rating' },
    { id: 'shareholding', label: 'Shareholding Pattern' },
    { id: 'dividend', label: 'Dividend' },
    { id: 'archive', label: 'Archive' },
    { id: 'amalgamated', label: 'Amalgamated Companies' },
    { id: 'downloads', label: 'Downloads' },
  ];

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setSearchQuery('');
    setSelectedYear('all');
    setSelectedQuarter('all');
    setSearchParams({ tab: tabId });
  };

  // Dynamic Year Options for Shareholding Pattern and Archive
  const yearOptions = useMemo(() => {
    const source = activeTab === 'archive' ? archiveList : shareholdingPatternList;
    const uniquePeriods = Array.from(
      new Set(source.map((item) => item.period).filter(Boolean))
    );
    uniquePeriods.sort((a, b) => b.localeCompare(a));
    return [
      { value: 'all', label: 'All Years' },
      ...uniquePeriods.map((p) => ({ value: p, label: `FY ${p}` })),
    ];
  }, [activeTab]);

  const quarterOptions = [
    { value: 'all', label: 'All Quarters' },
    { value: 'Q1', label: 'Quarter 1 (Q1)' },
    { value: 'Q2', label: 'Quarter 2 (Q2)' },
    { value: 'Q3', label: 'Quarter 3 (Q3)' },
    { value: 'Q4', label: 'Quarter 4 (Q4)' },
  ];

  // Handle PDF / external link open & download
  const handleDownload = (item) => {
    if (!item) return;
    if (item.url && item.url.startsWith('http')) {
      window.open(item.url, '_blank', 'noopener,noreferrer');
      return;
    }
    if (!item.filePath) return;
    const link = document.createElement('a');
    link.href = encodeURI(item.filePath);
    link.download = item.fileName || `${item.title.replace(/\s+/g, '_')}.pdf`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getTabTitle = () => {
    const matched = tabs.find((t) => t.id === activeTab);
    return matched ? matched.label : 'Shareholder Information';
  };

  // 1. Filtered Shareholding Pattern (grouped by FY)
  const groupedShareholding = useMemo(() => {
    if (activeTab !== 'shareholding') return [];

    const filtered = shareholdingPatternList.filter((item) => {
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.trim().toLowerCase());
      const matchesYear = selectedYear === 'all' || item.period === selectedYear;
      const matchesQuarter =
        selectedQuarter === 'all' ||
        (item.quarter && item.quarter.toUpperCase() === selectedQuarter.toUpperCase());
      return matchesSearch && matchesYear && matchesQuarter;
    });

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

    const groups = Array.from(groupsMap.values());
    groups.sort((a, b) => b.period.localeCompare(a.period));
    return groups;
  }, [activeTab, searchQuery, selectedYear, selectedQuarter]);

  // 2. Filtered Archive (grouped by FY)
  const groupedArchive = useMemo(() => {
    if (activeTab !== 'archive') return [];

    const filtered = archiveList.filter((item) => {
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.trim().toLowerCase());
      const matchesYear = selectedYear === 'all' || item.period === selectedYear;
      return matchesSearch && matchesYear;
    });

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

    const groups = Array.from(groupsMap.values());
    groups.sort((a, b) => b.period.localeCompare(a.period));
    return groups;
  }, [activeTab, searchQuery, selectedYear]);

  // 3. Filtered Amalgamated Companies (2 grouped sections)
  const groupedAmalgamated = useMemo(() => {
    if (activeTab !== 'amalgamated') return [];

    const filtered = amalgamatedCompaniesList.filter((item) =>
      item.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
    );

    const businessUpdate = filtered.filter(
      (it) => it.category === 'Business Update'
    );
    const mergerNotices = filtered.filter(
      (it) => it.category === 'Merger Notices Index and Annexures'
    );

    const result = [];
    if (businessUpdate.length > 0) {
      result.push({
        groupTitle: 'Business Update',
        items: businessUpdate,
      });
    }
    if (mergerNotices.length > 0) {
      result.push({
        groupTitle: 'Merger Notices Index and Annexures',
        items: mergerNotices,
      });
    }
    return result;
  }, [activeTab, searchQuery]);

  // 4. Flat items for MOA, Dividend, Downloads
  const filteredFlatItems = useMemo(() => {
    let source = [];
    if (activeTab === 'moa') source = moaList;
    if (activeTab === 'dividend') source = dividendList;
    if (activeTab === 'downloads') source = downloadsList;

    return source.filter((item) =>
      item.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
    );
  }, [activeTab, searchQuery]);

  return (
    <main className="stakeholder-page">
      <section className="stakeholder-hero-section">
        <div className="stakeholder-container">
          {/* Main Title Header */}
          <SecHeading
            title="Shareholder Information"
            align="center"
            descAlign="center"
            className="stakeholder-heading"
          />

          {/* Sub-Navigation Tabs */}
          <div className="stakeholder-tabs-wrapper">
            <ul className="stakeholder-tabs-list" role="tablist">
              {tabs.map((tab) => (
                <li key={tab.id} role="presentation">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    className={`stakeholder-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => handleTabChange(tab.id)}
                  >
                    {tab.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Main Card Wrapper */}
          <div className="stakeholder-main-card">
            {/* Card Header Bar */}
            <div className="card-header-bar">
              <h3 className="card-header-title">{getTabTitle()}</h3>

              {/* Controls Header Bar */}
              <div className="card-controls-wrap">
                {/* Search Box (for tabs that support search) */}
                {activeTab !== 'share-price' && activeTab !== 'credit' && (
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
                )}

                {/* Filter Controls for Shareholding Pattern */}
                {activeTab === 'shareholding' && (
                  <div className="filter-controls-group">
                    <span className="filter-icon-label">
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
                      >
                        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                      </svg>
                      Filter
                    </span>

                    {/* All Years Dropdown */}
                    <div className="year-select-box" ref={yearDropdownRef}>
                      <svg
                        className="calendar-svg"
                        xmlns="http://www.w3.org/2000/svg"
                        width="15"
                        height="15"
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

                    {/* All Quarters Dropdown */}
                    <div className="year-select-box" ref={quarterDropdownRef}>
                      <button
                        type="button"
                        className={`year-dropdown-btn ${quarterDropdownOpen ? 'open' : ''}`}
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
                  </div>
                )}

                {/* Filter Controls for Archive */}
                {activeTab === 'archive' && (
                  <div className="filter-controls-group">
                    <span className="filter-icon-label">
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
                      >
                        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                      </svg>
                      Filter
                    </span>

                    <div className="year-select-box" ref={yearDropdownRef}>
                      <svg
                        className="calendar-svg"
                        xmlns="http://www.w3.org/2000/svg"
                        width="15"
                        height="15"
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
                )}
              </div>
            </div>

            {/* Content Body */}
            <div className="card-content-body">
              {/* --- TAB 1: MOA-AOA, TAB 5: Dividend, TAB 8: Downloads --- */}
              {(activeTab === 'moa' || activeTab === 'dividend' || activeTab === 'downloads') && (
                <div>
                  {activeTab === 'dividend' && (
                    <div className="section-sub-header">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="15"
                        height="15"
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
                      <h4>General</h4>
                    </div>
                  )}

                  {filteredFlatItems.length === 0 ? (
                    <div className="no-docs-found">
                      <p>No documents found matching your search.</p>
                    </div>
                  ) : (
                    <div className="doc-cards-grid">
                      {filteredFlatItems.map((item) => (
                        <div
                          key={item.id}
                          className="doc-card"
                          onClick={() => handleDownload(item)}
                          style={{ cursor: 'pointer' }}
                          title={`Click to view/download ${item.title}`}
                        >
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

                          <div className="doc-card-bottom justify-end">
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
                  )}
                </div>
              )}

              {/* --- TAB 2: Share Price (Matching reference image) --- */}
              {activeTab === 'share-price' && (
                <div className="doc-cards-grid">
                  {sharePriceList.map((item) => (
                    <div
                      key={item.id}
                      className="doc-card"
                      onClick={() => handleDownload(item)}
                      style={{ cursor: 'pointer' }}
                      title={`Click to open ${item.title} Stock Quote`}
                    >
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

                      <div className="doc-card-bottom justify-end">
                        <button
                          type="button"
                          className="doc-download-btn"
                          aria-label={`Open ${item.title}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDownload(item);
                          }}
                          title={`Open ${item.title}`}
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
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                            <polyline points="15 3 21 3 21 9" />
                            <line x1="10" y1="14" x2="21" y2="3" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* --- TAB 3: Credit Rating (Side-by-side 2-column tables matching reference image) --- */}
              {activeTab === 'credit' && (
                <div className="credit-rating-two-col-grid">
                  {/* Left Table: Bank Loan Facilities - Long Term */}
                  <div className="credit-table-card">
                    <h4 className="credit-table-heading">Bank Loan Facilities - Long Term</h4>
                    <div className="table-responsive">
                      <table className="credit-simple-table">
                        <thead>
                          <tr>
                            <th>Year</th>
                            <th>Rating Agencies</th>
                            <th>Rating Assigned</th>
                          </tr>
                        </thead>
                        <tbody>
                          {creditRatingLongTerm.map((row, idx) => (
                            <tr key={idx}>
                              <td className="col-year">{row.year}</td>
                              <td className="col-agency">{row.agency}</td>
                              <td className="col-rating">{row.rating}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Right Table: Bank Loan Facilities - Short Term */}
                  <div className="credit-table-card">
                    <h4 className="credit-table-heading">Bank Loan Facilities - Short Term</h4>
                    <div className="table-responsive">
                      <table className="credit-simple-table">
                        <thead>
                          <tr>
                            <th>Year</th>
                            <th>Rating Agencies</th>
                            <th>Rating Assigned</th>
                          </tr>
                        </thead>
                        <tbody>
                          {creditRatingShortTerm.map((row, idx) => (
                            <tr key={idx}>
                              <td className="col-year">{row.year}</td>
                              <td className="col-agency">{row.agency}</td>
                              <td className="col-rating">{row.rating}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* --- TAB 4: Shareholding Pattern (Matching reference image) --- */}
              {activeTab === 'shareholding' && (
                groupedShareholding.length === 0 ? (
                  <div className="no-docs-found">
                    <p>No shareholding patterns found matching your criteria.</p>
                  </div>
                ) : (
                  groupedShareholding.map((group) => (
                    <div key={group.fy} className="fy-document-group">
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
                        <span className="fy-file-count">
                          {group.items.length} {group.items.length === 1 ? 'file' : 'files'}
                        </span>
                      </div>

                      <div className="doc-cards-grid">
                        {group.items.map((item) => (
                          <div
                            key={item.id}
                            className="doc-card"
                            onClick={() => handleDownload(item)}
                            style={{ cursor: 'pointer' }}
                            title={`Click to view/download ${item.title}`}
                          >
                            <div className="doc-card-top-with-badge">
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

                              {item.quarter && (
                                <span className={`quarter-badge ${item.quarter.toLowerCase()}`}>
                                  {item.quarter}
                                </span>
                              )}
                            </div>

                            <h5 className="doc-card-title mt-3">{item.title}</h5>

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
                  ))
                )
              )}

              {/* --- TAB 6: Archive (Matching reference image) --- */}
              {activeTab === 'archive' && (
                groupedArchive.length === 0 ? (
                  <div className="no-docs-found">
                    <p>No archive documents found matching your criteria.</p>
                  </div>
                ) : (
                  groupedArchive.map((group) => (
                    <div key={group.fy} className="fy-document-group">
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
                              <span className="doc-year-tag">{item.period || item.year}</span>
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
                    </div>
                  ))
                )
              )}

              {/* --- TAB 7: Amalgamated Companies (Matching reference image) --- */}
              {activeTab === 'amalgamated' && (
                <div className="amalgamated-wrapper">
                  {groupedAmalgamated.length === 0 ? (
                    <div className="no-docs-found">
                      <p>No documents found matching your search.</p>
                    </div>
                  ) : (
                    groupedAmalgamated.map((group, idx) => (
                      <div key={idx} className="amalgamated-group">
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
                            <h4>{group.groupTitle}</h4>
                          </div>
                          <span className="fy-file-count">{group.items.length} files</span>
                        </div>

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

                              <div className="doc-card-bottom justify-end">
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
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default StakeHolderInfo;
