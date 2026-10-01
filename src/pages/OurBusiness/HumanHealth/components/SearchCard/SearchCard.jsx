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
      value: '1.2bn+',
      tag: 'solid dosages capacity',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="27"
          height="27"
          viewBox="0 0 27 27"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M8.93689 8.93885L17.3961 17.3981M11.3538 23.4404L23.4384 11.3558C24.0031 10.8024 24.4525 10.1425 24.7606 9.4144C25.0686 8.68627 25.2293 7.90427 25.2333 7.11365C25.2373 6.32302 25.0845 5.53945 24.7838 4.80824C24.4831 4.07702 24.0404 3.41268 23.4814 2.85361C22.9223 2.29455 22.2579 1.85186 21.5267 1.55114C20.7955 1.25043 20.0119 1.09765 19.2213 1.10164C18.4307 1.10563 17.6487 1.26632 16.9206 1.57441C16.1924 1.88249 15.5326 2.33187 14.9792 2.89655L2.8946 14.9812C2.32992 15.5345 1.88054 16.1944 1.57245 16.9225C1.26437 17.6507 1.10368 18.4326 1.09969 19.2233C1.09569 20.0139 1.24847 20.7975 1.54919 21.5287C1.84991 22.2599 2.2926 22.9242 2.85166 23.4833C3.41072 24.0424 4.07507 24.4851 4.80628 24.7858C5.5375 25.0865 6.32107 25.2393 7.1117 25.2353C7.90232 25.2313 8.68431 25.0706 9.41245 24.7625C10.1406 24.4544 10.8004 24.0051 11.3538 23.4404Z"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      id: 2,
      value: '1',
      tag: 'USFDA approved Faciltiy',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="29"
          height="29"
          viewBox="0 0 29 29"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M14.5 19.3333H14.5121M19.3333 19.3333H19.3454M9.66667 19.3333H9.67875M3.625 22.9583C3.625 23.5993 3.87961 24.214 4.33283 24.6672C4.78604 25.1204 5.40073 25.375 6.04167 25.375H22.9583C23.5993 25.375 24.214 25.1204 24.6672 24.6672C25.1204 24.214 25.375 23.5993 25.375 22.9583V10.2708C25.3751 10.1624 25.3461 10.056 25.2909 9.96273C25.2358 9.86943 25.1565 9.79268 25.0615 9.74054C24.9665 9.6884 24.8592 9.66277 24.7508 9.66636C24.6425 9.66995 24.5372 9.70261 24.4458 9.76092L19.0542 13.1974C18.9628 13.2557 18.8575 13.2884 18.7492 13.292C18.6408 13.2956 18.5335 13.2699 18.4385 13.2178C18.3435 13.1657 18.2642 13.0889 18.2091 12.9956C18.1539 12.9023 18.1249 12.7959 18.125 12.6875V10.2708C18.1251 10.1624 18.0961 10.056 18.0409 9.96273C17.9858 9.86943 17.9065 9.79268 17.8115 9.74054C17.7165 9.6884 17.6092 9.66277 17.5008 9.66636C17.3925 9.66995 17.2872 9.70261 17.1958 9.76092L11.8054 13.1974C11.714 13.256 11.6085 13.289 11.5 13.2927C11.3915 13.2965 11.284 13.2709 11.1888 13.2187C11.0936 13.1665 11.0142 13.0897 10.959 12.9962C10.9038 12.9027 10.8747 12.7961 10.875 12.6875V6.04167C10.875 5.40073 10.6204 4.78604 10.1672 4.33283C9.71396 3.87961 9.09927 3.625 8.45833 3.625H6.04167C5.40073 3.625 4.78604 3.87961 4.33283 4.33283C3.87961 4.78604 3.625 5.40073 3.625 6.04167V22.9583Z"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      id: 3,
      value: '35+',
      tag: 'commercial products',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="29"
          height="29"
          viewBox="0 0 29 29"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M14.5 26.5837V14.4996M14.5 14.4996L3.97546 8.45762M14.5 14.4996L25.0246 8.45762M9.0625 5.15812L19.9375 11.3814M13.2917 26.2573C13.659 26.4694 14.0758 26.5811 14.5 26.5811C14.9242 26.5811 15.341 26.4694 15.7083 26.2573L24.1667 21.4237C24.5337 21.2118 24.8385 20.9071 25.0506 20.5401C25.2627 20.1732 25.3746 19.757 25.375 19.3331V9.66591C25.3746 9.24209 25.2627 8.82584 25.0506 8.45891C24.8385 8.09198 24.5337 7.78728 24.1667 7.57537L15.7083 2.74176C15.341 2.52964 14.9242 2.41797 14.5 2.41797C14.0758 2.41797 13.659 2.52964 13.2917 2.74176L4.83333 7.57537C4.46632 7.78728 4.16148 8.09198 3.94939 8.45891C3.73731 8.82584 3.62543 9.24209 3.625 9.66591V19.3331C3.62543 19.757 3.73731 20.1732 3.94939 20.5401C4.16148 20.9071 4.46632 21.2118 4.83333 21.4237L13.2917 26.2573Z"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      id: 4,
      value: '15+',
      tag: 'Active PARA-IV applications',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="29"
          height="29"
          viewBox="0 0 29 29"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12.6874 26.5827H7.25041C6.60953 26.5827 5.99491 26.328 5.54174 25.8748C5.08857 25.4215 4.83398 24.8068 4.83398 24.1658V4.83093C4.83398 4.18994 5.08857 3.5752 5.54174 3.12195C5.99491 2.6687 6.60953 2.41407 7.25041 2.41407H16.9161M16.9161 2.41407C17.299 2.41313 17.6782 2.48804 18.032 2.63447C18.3858 2.7809 18.7071 2.99595 18.9773 3.26722L23.3124 7.60307C23.5836 7.87336 23.7986 8.1947 23.945 8.54854C24.0914 8.90237 24.1663 9.28171 24.1654 9.66465M16.9161 2.41407V8.45621C16.9161 8.77671 17.0434 9.08407 17.27 9.3107C17.4966 9.53732 17.8039 9.66464 18.1243 9.66464L24.1654 9.66465M24.1654 9.66465V16.9152M16.9161 24.1658L19.3325 26.5827L24.1654 21.7489"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      ),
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
                {card.icon}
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
