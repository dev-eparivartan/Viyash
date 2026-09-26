import React, { useState, useRef, useEffect } from 'react';
import SecHeading from '../../../../../components/SecHeading/SecHeading';
import SearchSuggestionsMenu from '../../../../../components/SearchSuggestionsMenu/SearchSuggestionsMenu';
import './SearchCard.css';

const SearchCard = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchContainerRef = useRef(null);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    setShowSuggestions(true);
    if (onSearch) {
      onSearch(value);
    }
  };

  const handleSelectSuggestion = (productName) => {
    setSearchTerm(productName);
    setShowSuggestions(false);
    if (onSearch) {
      onSearch(productName);
    }
  };

  // Close suggestions menu on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const statCardsData = [
    {
      id: 1,
      value: '1',
      tag: 'US-based Facility',
    },
    {
      id: 2,
      value: '30+',
      tag: 'Commercial Products',
    },
  ];

  return (
    <section className="human-health-search-section" aria-label="Human Health Overview & Search">
      <div className="human-health-search-container">
        {/* Top Part: SecHeading without Title */}
        <div className="search-sec-heading-wrapper">
          <SecHeading
            showDivider={false}
            align="center"
            descAlign="left"
            maxWidth={1000}
            desc={
              <>
                <p className="search-top-paragraph">
                  Viyash manufacture finished formulations across multiple therapy areas and dosage forms.
                </p>
                <p className="search-top-paragraph">
                  Our state-of-the-art formulations facility in the US enables us to work closely with innovators on new product development and to manufacture products faster and closer to the market.
                </p>
              </>
            }
          />
        </div>

        {/* Middle Part: Stat Cards Grid */}
        <div className="human-health-stat-grid">
          {statCardsData.map((card) => (
            <div key={card.id} className="human-health-stat-card">
              <div className="human-health-svg-card">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="30"
                  height="30"
                  viewBox="0 0 30 30"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="1.33203"
                    y="1.33398"
                    width="26.6276"
                    height="26.6276"
                    stroke="white"
                    strokeWidth="2.66667"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10.7617 10.7637L18.5281 18.5301"
                    stroke="white"
                    strokeWidth="2.66667"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="human-health-stat-content">
                <h3 className="human-health-stat-title">{card.value}</h3>
                <p className="human-health-stat-tag">{card.tag}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Part: Search Bar & Subtitle */}
        <div className="human-health-search-wrapper" ref={searchContainerRef}>
          <p className="human-health-search-tagline">
            Search for high-quality Active Pharmaceutical Ingredients through our extensive{' '}
            <strong>Human portfolio.</strong>
          </p>

          <div className="human-health-search-bar">
            <input
              type="text"
              className="human-health-search-input"
              placeholder="Search by Product or therapeutic category"
              value={searchTerm}
              onChange={handleSearchChange}
              onFocus={() => setShowSuggestions(true)}
              aria-label="Search by Product or therapeutic category"
            />
            <svg
              className="human-health-search-icon"
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
              viewBox="0 0 30 30"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M13.75 23.75C19.2728 23.75 23.75 19.2728 23.75 13.75C23.75 8.22715 19.2728 3.75 13.75 3.75C8.22715 3.75 3.75 8.22715 3.75 13.75C3.75 19.2728 8.22715 23.75 13.75 23.75Z"
                stroke="#003D7A"
                strokeWidth="1.33333"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M26.25 26.25L20.875 20.875"
                stroke="#003D7A"
                strokeWidth="1.33333"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Suggestions Dropdown Menu */}
            <SearchSuggestionsMenu
              searchQuery={searchTerm}
              onSelectSuggestion={handleSelectSuggestion}
              onClose={() => setShowSuggestions(false)}
              visible={showSuggestions}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SearchCard;
