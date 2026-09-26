import React, { useState, useMemo } from 'react';
import SecHeading from '../../../components/SecHeading/SecHeading';
import './StockExchange.css';

const StockExchange = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Stock Exchange filings document dataset
  const documentsData = [
    { id: 1, title: 'SE Intimation: Update on BioForLife Italia S.r.l. acquisition' },
    { id: 2, title: 'Outcome of 41st AGM' },
    { id: 3, title: 'Press Release Q1 FY27 Results' },
    { id: 4, title: 'ESOP Allotment - August 11, 2026' },
    { id: 5, title: 'Outcome of Board Meeting August 11, 2026' },
    { id: 6, title: 'BM Intimation August 11, 2026' },
    { id: 7, title: 'Earning Call Intimation' },
    { id: 8, title: 'Project Equinox: SPA Signed' },
    { id: 9, title: 'Newspaper Publication -41st AGM notice' },
    { id: 10, title: 'Letter to Shareholders - Annual Report' },
    { id: 11, title: 'Newspaper publication - AGM Notice' },
    { id: 12, title: 'SE Intimation: SEBI Warning letter' },
    { id: 13, title: 'Postal ballot Result Dt. June 28, 2026' },
    { id: 14, title: 'Closure of Trading Window June 30, 2026' },
    { id: 15, title: 'Viyash Investor Day' },
    { id: 16, title: 'SE Viyash Investor Day 2026' },
    { id: 17, title: 'SE Intimation: BioForLife Italia s.r.l. Acquisition' },
    { id: 18, title: 'Press Release: BioForLife Italia s.r.l. Acquisition' },
    { id: 19, title: 'RPT Q4 FY 26' },
    { id: 20, title: 'RPT Q2 FY 26' },
    { id: 21, title: 'SE Intimation: Postal Ballot Notice' },
    { id: 22, title: 'Postal Ballot Notice: Appointment of NEDs' },
    { id: 23, title: 'Newspaper Publication IEPF' },
    { id: 24, title: 'Credit Rating withdrawal- (Ind-Ra)' },
  ];

  // Filter documents by search query
  const filteredDocuments = useMemo(() => {
    return documentsData.filter((doc) =>
      doc.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleDownload = (title) => {
    const dummyPdfUrl = '#';
    const link = document.createElement('a');
    link.href = dummyPdfUrl;
    link.download = `${title.replace(/\s+/g, '_')}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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
              <h3 className="card-header-title">Stock Exchange Correspondence</h3>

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
                  onChange={(e) => setSearchQuery(e.target.value)}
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
                <span className="stock-group-label">General</span>
              </div>

              {/* Documents Cards Grid (4 columns) */}
              {filteredDocuments.length === 0 ? (
                <div className="no-docs-found">
                  <p>No filings found matching your search query.</p>
                </div>
              ) : (
                <div className="stock-cards-grid">
                  {filteredDocuments.map((doc) => (
                    <div key={doc.id} className="stock-doc-card">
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
                        <button
                          type="button"
                          className="doc-download-btn"
                          aria-label={`Download ${doc.title}`}
                          onClick={() => handleDownload(doc.title)}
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
                <span className="pagination-ellipsis">&hellip;</span>
                <button
                  type="button"
                  className={`page-num-btn ${currentPage === 15 ? 'active' : ''}`}
                  onClick={() => setCurrentPage(15)}
                >
                  15
                </button>
              </div>

              <button
                type="button"
                className="pagination-btn next-btn"
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, 15))}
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

export default StockExchange;
