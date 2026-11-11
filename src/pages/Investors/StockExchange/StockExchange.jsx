import React, { useState, useMemo } from 'react';
import SecHeading from '../../../components/SecHeading/SecHeading';
import stockExchangeData from './stockExchangeData';
import './StockExchange.css';

const ITEMS_PER_PAGE = 24;

const StockExchange = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Filter documents by search query (title, period, fileName)
  const filteredDocuments = useMemo(() => {
    if (!searchQuery.trim()) return stockExchangeData;
    const q = searchQuery.toLowerCase().trim();
    return stockExchangeData.filter((doc) =>
      doc.title.toLowerCase().includes(q) ||
      (doc.period && doc.period.toLowerCase().includes(q)) ||
      doc.fileName.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredDocuments.length / ITEMS_PER_PAGE));

  // Current page documents slice
  const currentDocuments = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredDocuments.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredDocuments, currentPage]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleDownload = (doc) => {
    if (!doc || !doc.filePath) return;
    const link = document.createElement('a');
    link.href = encodeURI(doc.filePath);
    link.download = doc.fileName || `${doc.title.replace(/\s+/g, '_')}.pdf`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getPageNumbers = () => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages = [];
    if (currentPage <= 4) {
      pages.push(1, 2, 3, 4, 5, '...', totalPages);
    } else if (currentPage >= totalPages - 3) {
      pages.push(1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
    } else {
      pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
    }
    return pages;
  };

  return (
    <main className="stock-exchange-page">
      <section className="stock-exchange-hero-section">
        <div className="stock-exchange-container">
          {/* Section Heading */}
          <SecHeading
            title="Stock Exchange Correspondence"
            align="center"
            descAlign="center"
            className="stock-heading"
          />
          <p className="stock-subtitle">
            Access all regulatory filings, board meeting outcomes, investor intimations, and stock exchange communications filed by Sequent Scientific Limited.
          </p>

          {/* Main Card Wrapper */}
          <div className="stock-main-card">
            {/* Card Header Bar */}
            <div className="card-header-bar">
              <div className="card-header-title-wrap">
                <h3 className="card-header-title">Stock Exchange Correspondence</h3>
                <span className="stock-result-count">{filteredDocuments.length} Documents</span>
              </div>

              {/* Search Control */}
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
                  onChange={handleSearchChange}
                  className="search-control-input"
                />
              </div>
            </div>

            {/* Card Content Body */}
            <div className="card-content-body">
              {/* Category Group Header */}
              <div className="stock-group-header">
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
                <span className="stock-group-label">
                  Filings ({filteredDocuments.length} total • Showing page {currentPage} of {totalPages})
                </span>
              </div>

              {/* Documents Cards Grid (4 columns) */}
              {currentDocuments.length === 0 ? (
                <div className="no-docs-found">
                  <p>No filings found matching your search query.</p>
                </div>
              ) : (
                <div className="stock-cards-grid">
                  {currentDocuments.map((doc) => (
                    <div
                      key={doc.id}
                      className="stock-doc-card"
                      onClick={() => handleDownload(doc)}
                      title={`Click to open/download ${doc.title}`}
                    >
                      <div className="stock-card-top">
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
                        <h5 className="stock-card-title">{doc.title}</h5>
                      </div>

                      <div className="stock-card-bottom">
                        {doc.period ? (
                          <span className="stock-card-period">{doc.period}</span>
                        ) : (
                          <span />
                        )}
                        <button
                          type="button"
                          className="doc-download-btn"
                          aria-label={`Download ${doc.title}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDownload(doc);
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
                  {getPageNumbers().map((page, idx) =>
                    page === '...' ? (
                      <span key={`ellipsis-${idx}`} className="pagination-ellipsis">
                        &hellip;
                      </span>
                    ) : (
                      <button
                        key={page}
                        type="button"
                        className={`page-num-btn ${currentPage === page ? 'active' : ''}`}
                        onClick={() => setCurrentPage(page)}
                      >
                        {page}
                      </button>
                    )
                  )}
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

export default StockExchange;
