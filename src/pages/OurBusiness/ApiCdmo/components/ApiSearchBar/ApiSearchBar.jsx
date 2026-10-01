import React, { useState, useRef, useEffect } from 'react';
import SearchSuggestionsMenu from '../../../../../components/SearchSuggestionsMenu/SearchSuggestionsMenu';
import './ApiSearchBar.css';

const ApiSearchBar = () => {
  const [activeTab, setActiveTab] = useState('human');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchContainerRef = useRef(null);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    setShowSuggestions(true);
  };

  const handleSelectSuggestion = (productName) => {
    setSearchQuery(productName);
    setShowSuggestions(false);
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

  return (
    <section className="api-search-bar-section" aria-label="API Product Search">
      <div className="api-search-bar-container" ref={searchContainerRef}>
        {/* Tab Switcher: Human API / Animal API */}
        <div className="tab-pill-container">
          <button
            type="button"
            className={`tab-card ${activeTab === 'human' ? 'active' : 'no-active'}`}
            onClick={() => setActiveTab('human')}
          >
            <span className={`tab-card-text ${activeTab === 'human' ? 'active-text' : 'no-active-text'}`}>
              Human API
            </span>
          </button>
          <button
            type="button"
            className={`tab-card ${activeTab === 'animal' ? 'active' : 'no-active'}`}
            onClick={() => setActiveTab('animal')}
          >
            <span className={`tab-card-text ${activeTab === 'animal' ? 'active-text' : 'no-active-text'}`}>
              Animal API
            </span>
          </button>
        </div>

        {/* Subtitle */}
        <p className="tab-subtitle">
          Search for high-quality Active Pharmaceutical Ingredients through our extensive{' '}
          <strong>{activeTab === 'human' ? 'Human portfolio.' : 'Animal portfolio.'}</strong>
        </p>

        {/* Search Bar Input */}
        <div className="api-search-container">
          <input
            type="text"
            className="api-search-input"
            placeholder="Search by Product or therapeutic category"
            value={searchQuery}
            onChange={handleSearchChange}
            onFocus={() => setShowSuggestions(true)}
            aria-label="Search by Product or therapeutic category"
          />
          <svg
            className="api-search-icon"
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
            searchQuery={searchQuery}
            onSelectSuggestion={handleSelectSuggestion}
            onClose={() => setShowSuggestions(false)}
            visible={showSuggestions}
          />
        </div>
      </div>
    </section>
  );
};

export default ApiSearchBar;
