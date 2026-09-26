import React, { useState, useMemo } from 'react';
import SecHeading from '../../../components/SecHeading/SecHeading';
import './SchemeOfArrangement.css';

const SchemeOfArrangement = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const schemeDocuments = [
    { id: 'sch-1', title: 'Scheme of Amalgamation and Arrangement' },
    { id: 'sch-2', title: 'Notice of Shareholders Meeting' },
    { id: 'sch-3', title: 'Valuation Report' },
    { id: 'sch-4', title: 'Fairness Opinion Report by Merchant Banker' },
    { id: 'sch-5', title: 'Audit Committee Report' },
    { id: 'sch-6', title: 'Independent Directors Report' },
    { id: 'sch-7', title: 'Court Convened Meeting Notice - Equity Shareholders' },
    { id: 'sch-8', title: 'Court Convened Meeting Notice - Unsecured Creditors' },
    { id: 'sch-9', title: 'Financial Statements of Transferor Companies' },
    { id: 'sch-10', title: 'Audited Financial Statements - Transferee Company' },
    { id: 'sch-11', title: 'Observation Letter from BSE Limited' },
    { id: 'sch-12', title: 'Observation Letter from National Stock Exchange' },
    { id: 'sch-13', title: 'Form No. CAA.2 - Notice Convening Meeting' },
    { id: 'sch-14', title: 'Form No. CAA.3 - Notice to Statutory Authorities' },
    { id: 'sch-15', title: 'Accounting Treatment Certificate' },
    { id: 'sch-16', title: 'Shareholding Pattern Pre and Post Arrangement' },
    { id: 'sch-17', title: 'Draft Scheme of Amalgamation' },
    { id: 'sch-18', title: 'NCLT Admission Order' },
    { id: 'sch-19', title: 'NCLT Final Sanction Order' },
    { id: 'sch-20', title: 'NCLT Order Dispatching Notices' },
    { id: 'sch-21', title: 'NCLT Form CAA.5 - Report by Chairperson' },
    { id: 'sch-22', title: 'Scrutinizer Report - Shareholders Meeting' },
    { id: 'sch-23', title: 'Voting Results - Equity Shareholders' },
    { id: 'sch-24', title: 'E-Voting Results' },
    { id: 'sch-25', title: 'Certificate of Incorporation - Transferor Companies' },
    { id: 'sch-26', title: 'Memorandum and Articles of Association' },
    { id: 'sch-27', title: 'Compliances Report' },
    { id: 'sch-28', title: 'Form INC-28 Order Filing with ROC' },
    { id: 'sch-29', title: 'Appointed Date Declaration' },
    { id: 'sch-30', title: 'Effective Date Declaration' },
    { id: 'sch-31', title: 'Notice to Regional Director (RD)' },
    { id: 'sch-32', title: 'Notice to Official Liquidator (OL)' },
    { id: 'sch-33', title: 'Notice to Income Tax Department' },
    { id: 'sch-34', title: 'Notice to Registrar of Companies' },
    { id: 'sch-35', title: 'Affidavit of Service' },
    { id: 'sch-36', title: 'Notice Published in Newspapers - English' },
    { id: 'sch-37', title: 'Notice Published in Newspapers - Vernacular' },
    { id: 'sch-38', title: 'Form No. MGT-14' },
    { id: 'sch-39', title: 'Form No. GNL-2' },
    { id: 'sch-40', title: 'Auditor Certificate on Compliance' },
    { id: 'sch-41', title: 'Statement under Section 230(3)' },
    { id: 'sch-42', title: 'Explanatory Statement' },
    { id: 'sch-43', title: 'Proxy Form (Form MGT-11)' },
    { id: 'sch-44', title: 'Attendance Slip' },
    { id: 'sch-45', title: 'Valuation Report - Registered Valuer' },
    { id: 'sch-46', title: 'Net Worth Certificate' },
    { id: 'sch-47', title: 'Capital Structure Pre and Post Merger' },
    { id: 'sch-48', title: 'Financial Highlights' },
    { id: 'sch-49', title: 'Board Resolution approving Scheme' },
    { id: 'sch-50', title: 'Extracts of Minutes of Board Meeting' },
    { id: 'sch-51', title: 'No Objection Certificate from Lenders' },
    { id: 'sch-52', title: 'No Objection Certificate from Bankers' },
    { id: 'sch-53', title: 'Form No. CAA.1' },
    { id: 'sch-54', title: 'Form No. CAA.4' },
    { id: 'sch-55', title: 'Form No. CAA.6' },
    { id: 'sch-56', title: 'Form No. CAA.7' },
    { id: 'sch-57', title: 'NCLT Final Order Copy' },
    { id: 'sch-58', title: 'Form INC-28 Approval Receipt' },
    { id: 'sch-59', title: 'Company Secretary Compliance Certificate' },
    { id: 'sch-60', title: 'Listing Application Pre-Approval' },
    { id: 'sch-61', title: 'Final Scheme Implementation Notice' },
  ];

  const filteredDocs = useMemo(() => {
    return schemeDocuments.filter((doc) =>
      doc.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, schemeDocuments]);

  const handleDownload = (title) => {
    const link = document.createElement('a');
    link.href = '#';
    link.download = `${title.replace(/\s+/g, '_')}.pdf`;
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
              <h3 className="card-header-title">Scheme Documents</h3>
              <span className="file-count-tag">{schemeDocuments.length} files</span>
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
                        <span className="doc-type-tag">PDF</span>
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
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default SchemeOfArrangement;
