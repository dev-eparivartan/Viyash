  import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './SearchSuggestionsMenu.css';

// Default product suggestions list matching exact specs & reference image
export const DEFAULT_PRODUCT_SUGGESTIONS = [
  { id: 1, name: 'Apixaban', type: 'API', category: 'Cardiovascular' },
  { id: 2, name: 'Rivaroxaban', type: 'API', category: 'Cardiovascular' },
  { id: 3, name: 'Dabigatran', type: 'API', category: 'Cardiovascular' },
  { id: 4, name: 'Warfarin', type: 'API', category: 'Cardiovascular' },
  { id: 5, name: 'Edoxaban', type: 'API', category: 'Cardiovascular' },
  { id: 6, name: 'Metformin', type: 'Formulation', category: 'Anti-Diabetic' },
  { id: 7, name: 'Sitagliptin', type: 'API', category: 'Anti-Diabetic' },
  { id: 8, name: 'Capecitabine', type: 'API', category: 'Oncology' },
  { id: 9, name: 'Lenalidomide', type: 'API', category: 'Oncology' },
  { id: 10, name: 'Montelukast', type: 'API', category: 'Respiratory' },
  { id: 11, name: 'Pregabalin', type: 'API', category: 'Central Nervous System' }
];

const SearchSuggestionsMenu = ({ searchQuery = '', onSelectSuggestion, onClose, visible = false }) => {
  const navigate = useNavigate();
  const menuRef = useRef(null);

  useEffect(() => {
    if (!visible) return;

    const handleClickOutside = (event) => {
      // Check if target is inside the dropdown or inside any associated search container/input
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        const isInputClick = event.target.closest(
          '.api-details-search-bar, .search-bar-box, .human-health-search-wrapper, input'
        );
        if (!isInputClick && onClose) {
          onClose();
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [visible, onClose]);

  if (!visible) return null;

  const handleItemClick = (item) => {
    if (onSelectSuggestion) {
      onSelectSuggestion(item.name);
    }
    navigate('/api-details', { state: { productName: item.name } });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter products based on search query or default to top 5 related products
  const filteredProducts = searchQuery.trim()
    ? DEFAULT_PRODUCT_SUGGESTIONS.filter(
        (item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.type.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : DEFAULT_PRODUCT_SUGGESTIONS.slice(0, 5); // Show exact top 5 related products when focused

  return (
    <div className="search-suggestions-dropdown" ref={menuRef} role="listbox">
      {/* Header bar: RELATED PRODUCTS with Cancel/Close icon */}
      <div className="search-suggestions-header">
        <span>RELATED PRODUCTS</span>
        <button
          type="button"
          className="suggestions-close-btn"
          onClick={(e) => {
            e.stopPropagation();
            if (onClose) onClose();
          }}
          aria-label="Close suggestions menu"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Suggestion Items List */}
      <div className="search-suggestions-list">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <div
              key={item.id}
              className="search-suggestion-item"
              onClick={() => handleItemClick(item)}
              role="option"
              aria-selected="false"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  handleItemClick(item);
                }
              }}
            >
              {/* Left Syringe Icon Circle */}
              <div className="suggestion-icon-circle">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#003D7A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 2L22 6" />
                  <path d="M17 7L20 4" />
                  <path d="M19 9L8.7 19.3C7.7 20.3 6.2 20.3 5.3 19.3L4.7 18.7C3.7 17.7 3.7 16.2 4.7 15.3L15 5" />
                  <path d="M9 11L13 15" />
                  <path d="M5 19L2 22" />
                  <path d="M14 4L20 10" />
                </svg>
              </div>

              {/* Details: Product Title & Therapeutic Category */}
              <div className="suggestion-details">
                <div className="suggestion-title-row">
                  <span className="suggestion-name">{item.name}</span>
                  <span className="suggestion-type"> -{item.type}</span>
                </div>
                <div className="suggestion-category">{item.category}</div>
              </div>
            </div>
          ))
        ) : (
          <div className="search-no-suggestions">No related products found</div>
        )}
      </div>
    </div>
  );
};

export default SearchSuggestionsMenu;
