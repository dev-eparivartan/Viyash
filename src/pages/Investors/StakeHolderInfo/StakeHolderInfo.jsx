import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import SecHeading from '../../../components/SecHeading/SecHeading';
import './StakeHolderInfo.css';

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

  const yearOptions = [
    { value: 'all', label: 'All Years' },
    { value: '2026-2027', label: 'FY 2026-2027' },
    { value: '2025-2026', label: 'FY 2025-2026' },
    { value: '2024-2025', label: 'FY 2024-2025' },
    { value: '2023-2024', label: 'FY 2023-2024' },
    { value: '2022-2023', label: 'FY 2022-2023' },
    { value: '2021-2022', label: 'FY 2021-2022' },
    { value: '2020-2021', label: 'FY 2020-2021' },
    { value: '2019-2020', label: 'FY 2019-2020' },
    { value: '2018-2019', label: 'FY 2018-2019' },
    { value: '2017-2018', label: 'FY 2017-2018' },
    { value: '2016-2017', label: 'FY 2016-2017' },
    { value: '2015-2016', label: 'FY 2015-2016' },
    { value: '2014-2015', label: 'FY 2014-2015' },
    { value: '2013-2014', label: 'FY 2013-2014' },
    { value: '2012-2013', label: 'FY 2012-2013' },
    { value: '2011-2012', label: 'FY 2011-2012' },
  ];

  const quarterOptions = [
    { value: 'all', label: 'All Quarters' },
    { value: 'Q1', label: 'Quarter 1 (Q1)' },
    { value: 'Q2', label: 'Quarter 2 (Q2)' },
    { value: 'Q3', label: 'Quarter 3 (Q3)' },
    { value: 'Q4', label: 'Quarter 4 (Q4)' },
  ];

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

  // --- TAB DATASETS ---

  // 1. MOA-AOA (Exact dataset matching reference image df67cdf9-03dd-40d7-9ddf-6c7df29eece1.png)
  const moaData = [
    { id: 'moa-1', title: 'MOA' },
    { id: 'moa-2', title: 'AOA' },
  ];

  // 2. Share Price Data (Exact dataset matching reference image e6d3c5d3-2398-47de-a56c-3af8076f64ce.webp)
  const sharePriceData = [
    { id: 'sp-1', title: 'BSE' },
    { id: 'sp-2', title: 'NSE' },
  ];

  // 3. Credit Rating Data (Exact dataset matching reference image bdcff184-1d98-4c9b-9935-fd5302a3de0c.png)
  const creditRatingLongTerm = [
    { year: '2023-24', agency: 'Ind-Ra', rating: 'IND A with negative outlook' },
    { year: '2024-25', agency: 'Ind-Ra', rating: 'IND A with Positive outlook' },
    { year: '2025-26', agency: 'Ind-Ra', rating: 'IND A with Positive outlook' },
    { year: '2026-27', agency: 'ICRA', rating: 'ICRA AA- with Stable outlook' },
  ];

  const creditRatingShortTerm = [
    { year: '2023-24', agency: 'Ind-Ra', rating: 'A1' },
    { year: '2024-25', agency: 'Ind-Ra', rating: 'A1' },
    { year: '2025-26', agency: 'Ind-Ra', rating: 'A1' },
    { year: '2026-27', agency: 'ICRA', rating: 'A1+' },
  ];

  // 4. Shareholding Pattern
  const generateShareholdingData = () => {
    const years = [
      { fy: 'FY 2026-2027', range: '2026-2027', quarters: ['Q1'] },
      { fy: 'FY 2025-2026', range: '2025-2026', quarters: ['Q4', 'Q3', 'Q2', 'Q1'] },
      { fy: 'FY 2024-2025', range: '2024-2025', quarters: ['Q4', 'Q3', 'Q2', 'Q1'] },
      { fy: 'FY 2023-2024', range: '2023-2024', quarters: ['Q1', 'Q2', 'Q3', 'Q4'] },
      { fy: 'FY 2022-2023', range: '2022-2023', quarters: ['Q1', 'Q2', 'Q3', 'Q4'] },
      { fy: 'FY 2021-2022', range: '2021-2022', quarters: ['Q1', 'Q2', 'Q3', 'Q4'] },
      { fy: 'FY 2020-2021', range: '2020-2021', quarters: ['Q1', 'Q2', 'Q3', 'Q4'] },
      { fy: 'FY 2019-2020', range: '2019-2020', quarters: ['Q1', 'Q2', 'Q3', 'Q4'] },
      { fy: 'FY 2018-2019', range: '2018-2019', quarters: ['Q1', 'Q2', 'Q3', 'Q4'] },
      { fy: 'FY 2017-2018', range: '2017-2018', quarters: ['Q1', 'Q2', 'Q3', 'Q4'] },
      { fy: 'FY 2016-2017', range: '2016-2017', quarters: ['Q1', 'Q2', 'Q3', 'Q4'] },
      { fy: 'FY 2015-2016', range: '2015-2016', quarters: ['Q1', 'Q2', 'Q3', 'Q4'] },
      { fy: 'FY 2014-2015', range: '2014-2015', quarters: ['Q1', 'Q2', 'Q3', 'Q4'] },
      { fy: 'FY 2013-2014', range: '2013-2014', quarters: ['Q1', 'Q2', 'Q3', 'Q4'] },
      { fy: 'FY 2012-2013', range: '2012-2013', quarters: ['Q1', 'Q2', 'Q3', 'Q4'] },
      { fy: 'FY 2011-2012', range: '2011-2012', quarters: ['Q1', 'Q2', 'Q3', 'Q4'] },
    ];

    return years.map((y) => ({
      fy: y.fy,
      yearRange: y.range,
      items: y.quarters.map((q) => {
        const num = q.replace('Q', '');
        return {
          id: `shp-${y.range}-${q}`,
          title: `Quarter ended ${num}`,
          qCode: q,
          year: y.range,
        };
      }),
    }));
  };

  const shareholdingData = useMemo(() => generateShareholdingData(), []);

  // 5. Dividend Data
  const dividendData = [
    { id: 'div-1', title: '2nd 100 Days Campaign – “Saksham Niveshak”' },
    { id: 'div-2', title: 'SMART ODR' },
    { id: 'div-3', title: '100 Days Campaign – “Saksham Niveshak”' },
    { id: 'div-4', title: 'Financial Year ending March 31, 2024' },
    { id: 'div-5', title: 'Financial Year ending March 31, 2023' },
    { id: 'div-6', title: 'Financial Year ending March 31, 2022' },
    { id: 'div-7', title: 'Financial Year ending March 31, 2018 – Interim Dividend' },
    { id: 'div-8', title: 'Unpaid Dividend_2017-18- List of shareholders whose Interim Dividend is unpaid and unclaimed for FY 201...' },
    { id: 'div-9', title: 'Financial Year ending March 31, 2017 – List of shareholders whose Equity Shares are liable to be transferred t...' },
    { id: 'div-10', title: 'Financial Year ending March 31, 2018' },
    { id: 'div-11', title: 'Financial Year ending March 31, 2016 – List of Shareholders whose shares are to be transferred to IEFP...' },
    { id: 'div-12', title: 'Financial Year ending March 31, 2016' },
    { id: 'div-13', title: 'Financial Year ending March 31, 2015' },
    { id: 'div-14', title: 'Financial Year ending March 31, 2015' },
    { id: 'div-15', title: 'Financial Year ending March 31, 2015' },
    { id: 'div-16', title: 'Financial Year ending March 31, 2014' },
    { id: 'div-17', title: 'Financial Year ending March 31, 2014' },
    { id: 'div-18', title: 'Financial Year ending March 31, 2014' },
    { id: 'div-19', title: 'Financial Year ending March 31, 2014' },
    { id: 'div-20', title: 'Financial Year ending March 31, 2013' },
    { id: 'div-21', title: 'Financial Year ending March 31, 2013' },
    { id: 'div-22', title: 'Financial Year ending March 31, 2013' },
    { id: 'div-23', title: 'Financial Year ending March 31, 2013' },
    { id: 'div-24', title: 'Financial Year ending March 31, 2013' },
    { id: 'div-25', title: 'Financial Year ending March 31, 2012' },
    { id: 'div-26', title: 'Financial Year ending March 31, 2012' },
    { id: 'div-27', title: 'Financial Year ending March 31, 2012' },
    { id: 'div-28', title: 'Financial Year ending March 31, 2012' },
    { id: 'div-29', title: 'Financial Year ending March 31, 2012' },
    { id: 'div-30', title: 'Financial Year ending March 31, 2011' },
    { id: 'div-31', title: 'Financial Year ending March 31, 2011' },
    { id: 'div-32', title: 'Financial Year ending March 31, 2011' },
    { id: 'div-33', title: 'Financial Year ending March 31, 2011' },
    { id: 'div-34', title: 'Financial Year ending March 31, 2011' },
  ];

  // 6. Archive Data
  const archiveData = [
    {
      fy: 'FY 2023-2024',
      yearRange: '2023-2024',
      items: [
        { id: 'arch-1', title: 'Board Meeting June 30, 2023', year: '2023-2024' },
        { id: 'arch-2', title: 'Board Meeting September 30, 2023', year: '2023-2024' },
      ],
    },
    {
      fy: 'FY 2022-2023',
      yearRange: '2022-2023',
      items: [
        { id: 'arch-3', title: 'AGM August 30, 2023', year: '2022-2023' },
      ],
    },
    {
      fy: 'FY 2020-2021',
      yearRange: '2020-2021',
      items: [
        { id: 'arch-4', title: 'Board Meeting July 30, 2020', year: '2020-2021' },
        { id: 'arch-5', title: 'Board Meeting September 30, 2020', year: '2020-2021' },
      ],
    },
    {
      fy: 'FY 2019-2020',
      yearRange: '2019-2020',
      items: [
        { id: 'arch-6', title: 'Board Meeting May 14,2019', year: '2019-2020' },
        { id: 'arch-7', title: 'Board Meeting July 31, 2019', year: '2019-2020' },
        { id: 'arch-8', title: 'Board Meeting November 13, 2019', year: '2019-2020' },
        { id: 'arch-9', title: 'Board Meeting January 28, 2020', year: '2019-2020' },
      ],
    },
    {
      fy: 'FY 2018-2019',
      yearRange: '2018-2019',
      items: [
        { id: 'arch-10', title: 'Board Meeting May 24, 2018', year: '2018-2019' },
        { id: 'arch-11', title: 'Board Meeting August 09, 2018', year: '2018-2019' },
        { id: 'arch-12', title: 'Board Meeting Publication in News', year: '2018-2019' },
        { id: 'arch-13', title: 'Board Meeting November 02, 2018', year: '2018-2019' },
        { id: 'arch-14', title: 'Board Meeting February 1, 2019', year: '2018-2019' },
      ],
    },
    {
      fy: 'FY 2017-2018',
      yearRange: '2017-2018',
      items: [
        { id: 'arch-15', title: 'AGM September 26, 2017', year: '2017-2018' },
        { id: 'arch-16', title: 'Court Convened General Meeting November 25, 2017', year: '2017-2018' },
        { id: 'arch-17', title: 'Board Meeting May 23, 2017', year: '2017-2018' },
        { id: 'arch-18', title: 'Board Meeting August 5, 2017', year: '2017-2018' },
        { id: 'arch-19', title: 'Board Meeting November 09, 2017', year: '2017-2018' },
        { id: 'arch-20', title: 'Board Meeting February 9, 2018', year: '2017-2018' },
      ],
    },
    {
      fy: 'FY 2016-2017',
      yearRange: '2016-2017',
      items: [
        { id: 'arch-21', title: 'Board Meeting May 14, 2016', year: '2016-2017' },
        { id: 'arch-22', title: 'Board Meeting August 12, 2016', year: '2016-2017' },
        { id: 'arch-23', title: 'Board Meeting November 10, 2016', year: '2016-2017' },
        { id: 'arch-24', title: 'Board Meeting February 10, 2017', year: '2016-2017' },
        { id: 'arch-25', title: 'AGM September 23, 2016', year: '2016-2017' },
      ],
    },
    {
      fy: 'FY 2015-2016',
      yearRange: '2015-2016',
      items: [
        { id: 'arch-26', title: 'Board Meeting February 11, 2016', year: '2015-2016' },
        { id: 'arch-27', title: 'AGM September 24, 2015', year: '2015-2016' },
        { id: 'arch-28', title: 'EGM July 30, 2015', year: '2015-2016' },
      ],
    },
  ];

  // 7. Amalgamated Companies (Exact dataset matching reference image d9a40a7b-a958-4767-8ea0-0843198a3726.png)
  const amalgamatedData = [
    {
      groupTitle: 'Business Update',
      items: [
        { id: 'am-bu-1', title: 'Q3 FY 2025-26' },
        { id: 'am-bu-2', title: 'Q2 FY 2025-26' },
        { id: 'am-bu-3', title: 'Q1 FY 2025-26' },
        { id: 'am-bu-4', title: 'Q4 FY 2024-25' },
        { id: 'am-bu-5', title: 'Q3 FY 2024-25' },
        { id: 'am-bu-6', title: 'Q2 FY 2024-25' },
      ],
    },
    {
      groupTitle: 'Merger Notices Index and Annexures',
      items: [
        { id: 'am-mn-1', title: 'Index and Annexures - Viyash E Shareholders' },
        { id: 'am-mn-2', title: 'Index and Annexures - Viyash UTC' },
        { id: 'am-mn-3', title: 'Index and Annexures - Appcure Labs UTC' },
        { id: 'am-mn-4', title: 'Index and Annexures - Symed Labs UTC' },
        { id: 'am-mn-5', title: 'Index and Annexures - Geninn E Shareholders' },
        { id: 'am-mn-6', title: 'Signed Symed Final UTC Notice - 28 07 2025' },
        { id: 'am-mn-7', title: 'Signed Appcure Final UTC Notice - 28 07 2025' },
        { id: 'am-mn-8', title: 'Signed Viyash Final EGM Notice - 28 07 2025' },
        { id: 'am-mn-9', title: 'Signed Viyash Final UTC Notice - 28 07 2025' },
        { id: 'am-mn-10', title: 'Signed Geninn Final EGM Notice - 28 07 2025' },
      ],
    },
  ];

  // 8. Downloads Data
  const downloadsData = [
    { id: 'dl-1', title: 'Form ISR-4' },
    { id: 'dl-2', title: 'Form ISR-5' },
    { id: 'dl-3', title: 'ISR-1: PAN and KYC Details' },
    { id: 'dl-4', title: 'ISR-2: Confirmation of Signature of securities holder by the Banker' },
    { id: 'dl-5', title: 'ISR-3: Declaration Form for Opting-out of Nomination by holders of physical securities' },
    { id: 'dl-6', title: 'SH-13: Nomination Form' },
    { id: 'dl-7', title: 'SH-14: Cancellation or Variation of Nomination' },
  ];

  // Filtered grouped dataset for Shareholding Pattern & Archive
  const filteredShareholdingDataset = useMemo(() => {
    return shareholdingData
      .map((group) => {
        if (selectedYear !== 'all' && group.yearRange !== selectedYear) {
          return null;
        }

        const filteredItems = group.items.filter((item) => {
          const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
          const matchesQuarter = selectedQuarter === 'all' || item.qCode === selectedQuarter;
          return matchesSearch && matchesQuarter;
        });

        if (filteredItems.length === 0) return null;

        return {
          ...group,
          items: filteredItems,
        };
      })
      .filter(Boolean);
  }, [shareholdingData, selectedYear, selectedQuarter, searchQuery]);

  const filteredArchiveDataset = useMemo(() => {
    return archiveData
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
  }, [archiveData, selectedYear, searchQuery]);

  // Filtered flat grid datasets
  const filteredFlatItems = useMemo(() => {
    let items = [];
    if (activeTab === 'moa') items = moaData;
    if (activeTab === 'dividend') items = dividendData;
    if (activeTab === 'downloads') items = downloadsData;

    return items.filter((item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [activeTab, searchQuery]);

  // Handle PDF Download
  const handleDownload = (title) => {
    const dummyPdfUrl = '#';
    const link = document.createElement('a');
    link.href = dummyPdfUrl;
    link.download = `${title.replace(/\s+/g, '_')}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getTabTitle = () => {
    const matched = tabs.find((t) => t.id === activeTab);
    return matched ? matched.label : 'Shareholder Information';
  };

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

                    {/* All Quarters Dropdown */}
                    <div className="year-select-box" ref={quarterDropdownRef}>
                      <button
                        type="button"
                        className={`year-dropdown-btn ${quarterDropdownOpen ? 'open' : ''}`}
                        onClick={() => setQuarterDropdownOpen((prev) => !prev)}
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

                          <div className="doc-card-bottom justify-end">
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
              )}

              {/* --- TAB 2: Share Price (Matching reference image e6d3c5d3-2398-47de-a56c-3af8076f64ce.webp) --- */}
              {activeTab === 'share-price' && (
                <div className="doc-cards-grid">
                  {sharePriceData.map((item) => (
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

                      <div className="doc-card-bottom justify-end">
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

              {/* --- TAB 3: Credit Rating (Side-by-side 2-column tables matching reference image bdcff184) --- */}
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

              {/* --- TAB 4: Shareholding Pattern --- */}
              {activeTab === 'shareholding' && (
                filteredShareholdingDataset.length === 0 ? (
                  <div className="no-docs-found">
                    <p>No shareholding patterns found matching your criteria.</p>
                  </div>
                ) : (
                  filteredShareholdingDataset.map((group) => (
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
                          <div key={item.id} className="doc-card">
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
                              <span className={`quarter-badge ${item.qCode.toLowerCase()}`}>
                                {item.qCode}
                              </span>
                            </div>

                            <h5 className="doc-card-title mt-3">{item.title}</h5>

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

              {/* --- TAB 6: Archive --- */}
              {activeTab === 'archive' && (
                filteredArchiveDataset.length === 0 ? (
                  <div className="no-docs-found">
                    <p>No documents found matching your criteria.</p>
                  </div>
                ) : (
                  filteredArchiveDataset.map((group) => (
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

              {/* --- TAB 7: Amalgamated Companies --- */}
              {activeTab === 'amalgamated' && (
                <div className="amalgamated-wrapper">
                  {amalgamatedData.map((group, idx) => (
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

                            <div className="doc-card-bottom justify-end">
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

export default StakeHolderInfo;
