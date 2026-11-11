import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import SecHeading from '../../../components/SecHeading/SecHeading';
import './AnnualReports.css';
import {
  annualReportsList,
  subsidiaryFinancialsList,
  agmPostalBallotList,
} from './annualReportsData';

const ITEMS_PER_PAGE = 24;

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

  // Pick dataset based on active tab
  const activeDataset = useMemo(() => {
    if (activeTab === 'financials') return subsidiaryFinancialsList;
    if (activeTab === 'agm') return agmPostalBallotList;
    return annualReportsList;
  }, [activeTab]);

  // Dynamically compute year options based on the active dataset
  const yearOptions = useMemo(() => {
    const allPeriods = activeDataset
      .map((item) => item.period)
      .filter((p) => p && p !== 'General');
    const uniquePeriods = Array.from(new Set(allPeriods)).sort((a, b) => b.localeCompare(a));

    const options = [{ value: 'all', label: 'All Years' }];
    uniquePeriods.forEach((p) => {
      options.push({ value: p, label: `FY ${p}` });
    });

    if (activeDataset.some((item) => item.period === 'General')) {
      options.push({ value: 'General', label: 'General' });
    }

    return options;
  }, [activeDataset]);

  // Filter dataset by selected year and search query
  const filteredList = useMemo(() => {
    return activeDataset.filter((item) => {
      const yearMatch = selectedYear === 'all' || item.period === selectedYear;
      const searchMatch =
        !searchQuery || item.title.toLowerCase().includes(searchQuery.toLowerCase());
      return yearMatch && searchMatch;
    });
  }, [activeDataset, selectedYear, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredList.length / ITEMS_PER_PAGE));

  // Paginated items (24 per page)
  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredList.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredList, currentPage]);

  // Group paginated items by FY / Period for card section headings
  const groupedData = useMemo(() => {
    const groups = {};
    paginatedItems.forEach((item) => {
      const key = item.period || 'General';
      if (!groups[key]) groups[key] = [];
      groups[key].push(item);
    });

    return Object.entries(groups)
      .sort((a, b) => {
        if (a[0] === 'General') return 1;
        if (b[0] === 'General') return -1;
        return b[0].localeCompare(a[0]);
      })
      .map(([period, items]) => ({
        fy: period === 'General' ? 'General' : `FY ${period}`,
        yearRange: period,
        items,
      }));
  }, [paginatedItems]);

  // Tab Title helper
  const getTabTitle = () => {
    if (activeTab === 'financials') return 'Subsidiary Financials';
    if (activeTab === 'agm') return 'AGM / Postal Ballot';
    return 'Annual Reports';
  };

  const handleDownload = (item) => {
    if (!item || !item.filePath) return;
    const link = document.createElement('a');
    link.href = encodeURI(item.filePath);
    link.download = item.file || `${item.title.replace(/\s+/g, '_')}.pdf`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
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
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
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
                            setCurrentPage(1);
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
              {groupedData.length === 0 ? (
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
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDownload(item);
                              }}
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
            {totalPages > 1 && (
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
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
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
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                >
                  Next &rarr;
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default AnnualReports;
