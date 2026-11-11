import React, { useState, useMemo } from 'react';
import SecHeading from '../../../components/SecHeading/SecHeading';
import schemeDocuments from './schemeData';
import './SchemeOfArrangement.css';

const SchemeOfArrangement = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDocs = useMemo(() => {
    if (!searchQuery.trim()) return schemeDocuments;
    const q = searchQuery.toLowerCase().trim();
    return schemeDocuments.filter((doc) =>
      doc.title.toLowerCase().includes(q) ||
      (doc.year && String(doc.year).includes(q)) ||
      (doc.fileName && doc.fileName.toLowerCase().includes(q))
    );
  }, [searchQuery]);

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

  return (
    <main className="scheme-page">
      <section className="scheme-hero-section">
        <div className="scheme-container">
          {/* Main Title Header */}
          <SecHeading
            title="Composite Scheme of Arrangement"
            align="center"
            descAlign="center"
            className="scheme-heading"
          />

          {/* Subtitle description */}
          <p className="scheme-subtitle">
            Disclosures, notices, and documents related to the Scheme of Amalgamation and Arrangement.
          </p>

          {/* Main Card Wrapper */}
          <div className="scheme-main-card">
            {/* Card Header Bar */}
            <div className="card-header-bar">
              <div className="card-header-title-wrap">
                <h3 className="card-header-title">Scheme Documents</h3>
                <span className="scheme-result-count">{filteredDocs.length} Documents</span>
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
                  placeholder="Search scheme documents..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-control-input"
                />
              </div>
            </div>

            {/* Content Body */}
            <div className="card-content-body">
              {filteredDocs.length === 0 ? (
                <div className="no-docs-found">
                  <p>No documents found matching your search.</p>
                </div>
              ) : (
                <div className="doc-cards-grid">
                  {filteredDocs.map((item) => (
                    <div
                      key={item.id}
                      className="doc-card"
                      onClick={() => handleDownload(item)}
                      title={`Click to open/download ${item.title}`}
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
                        <span className="doc-type-tag">{item.year ? item.year : 'PDF'}</span>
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
          </div>
        </div>
      </section>
    </main>
  );
};

export default SchemeOfArrangement;
