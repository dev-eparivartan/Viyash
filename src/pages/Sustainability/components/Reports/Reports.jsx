import React from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './Reports.css';

const Reports = () => {
  const reports = [
    {
      id: 'fy24-25',
      isLatest: true,
      year: 'FY 2024–25',
      subtitle: 'ESG Report',
      tags: ['GRI-Based', 'SBTi Aligned'],
      meta: '47 pages · PDF · 7.6 MB',
      downloadUrl: '/files/Sustainability_Pdfs/tb_ESG/Viyash_ESG_report_2025.pdf',
      fileName: 'Viyash_ESG_report_2025.pdf',
    },
    {
      id: 'fy23-24',
      isLatest: false,
      year: 'FY 2023–24',
      subtitle: 'ESG Report',
      tags: ['GRI-Based', 'SBTi Aligned'],
      meta: '81 pages · PDF · 4.3 MB',
      downloadUrl: '/files/Sustainability_Pdfs/tb_ESG/Viyash_ESG_report_2024.pdf',
      fileName: 'Viyash_ESG_report_2024.pdf',
    },
    {
      id: 'fy22-23',
      isLatest: false,
      year: 'FY 2022–23',
      subtitle: 'ESG Report',
      tags: ['GRI-Based', 'SBTi Aligned'],
      meta: '78 pages · PDF · 16.1 MB',
      downloadUrl: '/files/Sustainability_Pdfs/tb_ESG/2022-23-ESG-REPORT.pdf',
      fileName: '2022-23-ESG-REPORT.pdf',
    },
  ];

  return (
    <section id="esg-reports" className="sustainability-reports-section">
      <div className="sustainability-reports-container">
        {/* Section Heading */}
        <SecHeading
          title="ESG Report Archive"
          description="Annual GRI-based ESG reports - comprehensive disclosure of our environmental, social, and governance performance."
          align="center"
          descAlign="center"
          maxWidth={750}
        />

        {/* 3 Reports Grid */}
        <div id="downloads" className="esg-reports-grid">
          {reports.map((report) => (
            <div key={report.id} className="esg-report-card">
              {/* Header Green Banner */}
              <div className="report-card-header">
                {report.isLatest ? (
                  <span className="latest-badge">Latest</span>
                ) : (
                  <span className="latest-badge-placeholder" aria-hidden="true" />
                )}

                {/* Top Right Leaf Graphic */}
                <div className="leaf-icon-wrapper" aria-hidden="true">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                  >
                    <path
                      d="M14.6663 26.666C12.3251 26.6731 10.0667 25.8 8.339 24.2199C6.61136 22.6398 5.54067 20.4681 5.33929 18.1355C5.13792 15.8029 5.82057 13.4798 7.25185 11.627C8.68312 9.77418 10.7585 8.52695 13.0663 8.13268C20.6663 6.66602 22.6663 5.97268 25.333 2.66602C26.6663 5.33268 27.9996 8.23935 27.9996 13.3327C27.9996 20.666 21.6263 26.666 14.6663 26.666Z"
                      stroke="white"
                      strokeOpacity="0.45"
                      strokeWidth="2.66667"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M2.66797 28C2.66797 24 5.13464 20.8533 9.4413 20C12.668 19.36 16.0013 17.3333 17.3346 16"
                      stroke="white"
                      strokeOpacity="0.45"
                      strokeWidth="2.66667"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <h3 className="report-year-title">{report.year}</h3>
                <p className="report-subtitle">{report.subtitle}</p>

                <div className="report-tags">
                  {report.tags.map((tag, idx) => (
                    <span key={idx} className="report-tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Body */}
              <div className="report-card-body">
                <span className="report-meta">{report.meta}</span>

                <a
                  href={encodeURI(report.downloadUrl)}
                  download={report.fileName}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-download-pdf"
                  title={`Download ${report.year} ESG Report`}
                >
                  <svg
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
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Compliance Notice Box */}
        <div className="esg-notice-box">
          <div className="notice-icon-wrap" aria-hidden="true">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#2E7D32"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
          </div>

          <p className="notice-text">
            All ESG reports are prepared in accordance with the{' '}
            <strong>Global Reporting Initiative (GRI) Standards</strong> and aligned with{' '}
            <strong>SEBI BRSR</strong> requirements. Reports undergo third-party assurance and
            include Scope 1, 2 &amp; 3 GHG data, water intensity, waste management, social metrics,
            and governance disclosures.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Reports;
