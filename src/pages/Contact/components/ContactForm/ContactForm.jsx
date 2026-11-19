import React, { useState, useRef, useEffect } from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import { CONTACT_API_ENDPOINT } from '../../../../config/apiConfig';
import './ContactForm.css';

const BuildingHeaderIcon = () => (
  <svg
    className="contact-topbar-icon"
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M5 18.3327V3.33268C5 2.89065 5.17559 2.46673 5.48816 2.15417C5.80072 1.84161 6.22464 1.66602 6.66667 1.66602H13.3333C13.7754 1.66602 14.1993 1.84161 14.5118 2.15417C14.8244 2.46673 15 2.89065 15 3.33268V18.3327H5Z"
      stroke="white"
      strokeWidth="1.66667"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M5.0013 10H3.33464C2.89261 10 2.46868 10.1756 2.15612 10.4882C1.84356 10.8007 1.66797 11.2246 1.66797 11.6667V16.6667C1.66797 17.1087 1.84356 17.5326 2.15612 17.8452C2.46868 18.1577 2.89261 18.3333 3.33464 18.3333H5.0013"
      stroke="white"
      strokeWidth="1.66667"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15 7.5H16.6667C17.1087 7.5 17.5326 7.6756 17.8452 7.98816C18.1577 8.30072 18.3333 8.72464 18.3333 9.16667V16.6667C18.3333 17.1087 18.1577 17.5326 17.8452 17.8452C17.5326 18.1577 17.1087 18.3333 16.6667 18.3333H15"
      stroke="white"
      strokeWidth="1.66667"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8.33203 5H11.6654"
      stroke="white"
      strokeWidth="1.66667"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8.33203 8.33398H11.6654"
      stroke="white"
      strokeWidth="1.66667"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8.33203 11.666H11.6654"
      stroke="white"
      strokeWidth="1.66667"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8.33203 15H11.6654"
      stroke="white"
      strokeWidth="1.66667"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const DropdownArrowIcon = ({ isOpen }) => (
  <svg
    className={`contact-dropdown-icon ${isOpen ? 'is-open' : ''}`}
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M4 6L8 10L12 6"
      stroke="#99A1AF"
      strokeWidth="1.33333"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const allCountries = [
  { value: 'Afghanistan', label: 'Afghanistan', flag: '🇦🇫' },
  { value: 'Albania', label: 'Albania', flag: '🇦🇱' },
  { value: 'Algeria', label: 'Algeria', flag: '🇩🇿' },
  { value: 'Andorra', label: 'Andorra', flag: '🇦🇩' },
  { value: 'Angola', label: 'Angola', flag: '🇦🇴' },
  { value: 'Argentina', label: 'Argentina', flag: '🇦🇷' },
  { value: 'Armenia', label: 'Armenia', flag: '🇦🇲' },
  { value: 'Australia', label: 'Australia', flag: '🇦🇺' },
  { value: 'Austria', label: 'Austria', flag: '🇦🇹' },
  { value: 'Azerbaijan', label: 'Azerbaijan', flag: '🇦🇿' },
  { value: 'Bahamas', label: 'Bahamas', flag: '🇧🇸' },
  { value: 'Bahrain', label: 'Bahrain', flag: '🇧🇭' },
  { value: 'Bangladesh', label: 'Bangladesh', flag: '🇧🇩' },
  { value: 'Barbados', label: 'Barbados', flag: '🇧🇧' },
  { value: 'Belarus', label: 'Belarus', flag: '🇧🇾' },
  { value: 'Belgium', label: 'Belgium', flag: '🇧🇪' },
  { value: 'Belize', label: 'Belize', flag: '🇧🇿' },
  { value: 'Benin', label: 'Benin', flag: '🇧🇯' },
  { value: 'Bhutan', label: 'Bhutan', flag: '🇧🇹' },
  { value: 'Bolivia', label: 'Bolivia', flag: '🇧🇴' },
  { value: 'Bosnia and Herzegovina', label: 'Bosnia and Herzegovina', flag: '🇧🇦' },
  { value: 'Botswana', label: 'Botswana', flag: '🇧🇼' },
  { value: 'Brazil', label: 'Brazil', flag: '🇧🇷' },
  { value: 'Brunei', label: 'Brunei', flag: '🇧🇳' },
  { value: 'Bulgaria', label: 'Bulgaria', flag: '🇧🇬' },
  { value: 'Burkina Faso', label: 'Burkina Faso', flag: '🇧🇫' },
  { value: 'Burundi', label: 'Burundi', flag: '🇧🇮' },
  { value: 'Cambodia', label: 'Cambodia', flag: '🇰🇭' },
  { value: 'Cameroon', label: 'Cameroon', flag: '🇨🇲' },
  { value: 'Canada', label: 'Canada', flag: '🇨🇦' },
  { value: 'Chile', label: 'Chile', flag: '🇨🇱' },
  { value: 'China', label: 'China', flag: '🇨🇳' },
  { value: 'Colombia', label: 'Colombia', flag: '🇨🇴' },
  { value: 'Costa Rica', label: 'Costa Rica', flag: '🇨🇷' },
  { value: 'Croatia', label: 'Croatia', flag: '🇭🇷' },
  { value: 'Cuba', label: 'Cuba', flag: '🇨🇺' },
  { value: 'Cyprus', label: 'Cyprus', flag: '🇨🇾' },
  { value: 'Czech Republic', label: 'Czech Republic', flag: '🇨🇿' },
  { value: 'Denmark', label: 'Denmark', flag: '🇩🇰' },
  { value: 'Dominican Republic', label: 'Dominican Republic', flag: '🇩🇴' },
  { value: 'Ecuador', label: 'Ecuador', flag: '🇪🇨' },
  { value: 'Egypt', label: 'Egypt', flag: '🇪🇬' },
  { value: 'El Salvador', label: 'El Salvador', flag: '🇸🇻' },
  { value: 'Estonia', label: 'Estonia', flag: '🇪🇪' },
  { value: 'Ethiopia', label: 'Ethiopia', flag: '🇪🇹' },
  { value: 'Fiji', label: 'Fiji', flag: '🇫🇯' },
  { value: 'Finland', label: 'Finland', flag: '🇫🇮' },
  { value: 'France', label: 'France', flag: '🇫🇷' },
  { value: 'Georgia', label: 'Georgia', flag: '🇬🇪' },
  { value: 'Germany', label: 'Germany', flag: '🇩🇪' },
  { value: 'Ghana', label: 'Ghana', flag: '🇬🇭' },
  { value: 'Greece', label: 'Greece', flag: '🇬🇷' },
  { value: 'Guatemala', label: 'Guatemala', flag: '🇬🇹' },
  { value: 'Honduras', label: 'Honduras', flag: '🇭🇳' },
  { value: 'Hong Kong', label: 'Hong Kong', flag: '🇭🇰' },
  { value: 'Hungary', label: 'Hungary', flag: '🇭🇺' },
  { value: 'Iceland', label: 'Iceland', flag: '🇮🇸' },
  { value: 'India', label: 'India', flag: '🇮🇳' },
  { value: 'Indonesia', label: 'Indonesia', flag: '🇮🇩' },
  { value: 'Iran', label: 'Iran', flag: '🇮🇷' },
  { value: 'Iraq', label: 'Iraq', flag: '🇮🇶' },
  { value: 'Ireland', label: 'Ireland', flag: '🇮🇪' },
  { value: 'Israel', label: 'Israel', flag: '🇮🇱' },
  { value: 'Italy', label: 'Italy', flag: '🇮🇹' },
  { value: 'Jamaica', label: 'Jamaica', flag: '🇯🇲' },
  { value: 'Japan', label: 'Japan', flag: '🇯🇵' },
  { value: 'Jordan', label: 'Jordan', flag: '🇯🇴' },
  { value: 'Kazakhstan', label: 'Kazakhstan', flag: '🇰🇿' },
  { value: 'Kenya', label: 'Kenya', flag: '🇰🇪' },
  { value: 'Kuwait', label: 'Kuwait', flag: '🇰🇼' },
  { value: 'Latvia', label: 'Latvia', flag: '🇱🇻' },
  { value: 'Lebanon', label: 'Lebanon', flag: '🇱🇧' },
  { value: 'Lithuania', label: 'Lithuania', flag: '🇱🇹' },
  { value: 'Luxembourg', label: 'Luxembourg', flag: '🇱🇺' },
  { value: 'Malaysia', label: 'Malaysia', flag: '🇲🇾' },
  { value: 'Maldives', label: 'Maldives', flag: '🇲🇻' },
  { value: 'Malta', label: 'Malta', flag: '🇲🇹' },
  { value: 'Mexico', label: 'Mexico', flag: '🇲🇽' },
  { value: 'Monaco', label: 'Monaco', flag: '🇲🇨' },
  { value: 'Mongolia', label: 'Mongolia', flag: '🇲🇳' },
  { value: 'Morocco', label: 'Morocco', flag: '🇲🇦' },
  { value: 'Nepal', label: 'Nepal', flag: '🇳🇵' },
  { value: 'Netherlands', label: 'Netherlands', flag: '🇳🇱' },
  { value: 'New Zealand', label: 'New Zealand', flag: '🇳🇿' },
  { value: 'Nigeria', label: 'Nigeria', flag: '🇳🇬' },
  { value: 'Norway', label: 'Norway', flag: '🇳🇴' },
  { value: 'Oman', label: 'Oman', flag: '🇴🇲' },
  { value: 'Pakistan', label: 'Pakistan', flag: '🇵🇰' },
  { value: 'Panama', label: 'Panama', flag: '🇵🇦' },
  { value: 'Paraguay', label: 'Paraguay', flag: '🇵🇾' },
  { value: 'Peru', label: 'Peru', flag: '🇵🇪' },
  { value: 'Philippines', label: 'Philippines', flag: '🇵🇭' },
  { value: 'Poland', label: 'Poland', flag: '🇵🇱' },
  { value: 'Portugal', label: 'Portugal', flag: '🇵🇹' },
  { value: 'Qatar', label: 'Qatar', flag: '🇶🇦' },
  { value: 'Romania', label: 'Romania', flag: '🇷🇴' },
  { value: 'Russia', label: 'Russia', flag: '🇷🇺' },
  { value: 'Saudi Arabia', label: 'Saudi Arabia', flag: '🇸🇦' },
  { value: 'Singapore', label: 'Singapore', flag: '🇸🇬' },
  { value: 'Slovakia', label: 'Slovakia', flag: '🇸🇰' },
  { value: 'Slovenia', label: 'Slovenia', flag: '🇸🇮' },
  { value: 'South Africa', label: 'South Africa', flag: '🇿🇦' },
  { value: 'South Korea', label: 'South Korea', flag: '🇰🇷' },
  { value: 'Spain', label: 'Spain', flag: '🇪🇸' },
  { value: 'Sri Lanka', label: 'Sri Lanka', flag: '🇱🇰' },
  { value: 'Sweden', label: 'Sweden', flag: '🇸🇪' },
  { value: 'Switzerland', label: 'Switzerland', flag: '🇨🇭' },
  { value: 'Taiwan', label: 'Taiwan', flag: '🇹🇼' },
  { value: 'Thailand', label: 'Thailand', flag: '🇹🇭' },
  { value: 'Turkey', label: 'Turkey', flag: '🇹🇷' },
  { value: 'Ukraine', label: 'Ukraine', flag: '🇺🇦' },
  { value: 'United Arab Emirates', label: 'United Arab Emirates', flag: '🇦🇪' },
  { value: 'United Kingdom', label: 'United Kingdom', flag: '🇬🇧' },
  { value: 'United States', label: 'United States', flag: '🇺🇸' },
  { value: 'Uruguay', label: 'Uruguay', flag: '🇺🇾' },
  { value: 'Uzbekistan', label: 'Uzbekistan', flag: '🇺🇿' },
  { value: 'Venezuela', label: 'Venezuela', flag: '🇻🇪' },
  { value: 'Vietnam', label: 'Vietnam', flag: '🇻🇳' },
  { value: 'Other', label: 'Other', flag: '🌐' },
];

const enquiryTypeOptions = [
  { value: 'API Enquiries', label: 'API Enquiries' },
  { value: 'Formulations', label: 'Formulations' },
  { value: 'Custom Synthesis & CDMO', label: 'Custom Synthesis & CDMO' },
  { value: 'Investor Relations', label: 'Investor Relations' },
  { value: 'Careers', label: 'Careers' },
  { value: 'General Enquiry', label: 'General Enquiry' },
];

const CustomSelect = ({ id, name, value, onChange, options, placeholder, required, searchable = false, hasError = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const containerRef = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen && searchable && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen, searchable]);

  const handleSelect = (optionValue) => {
    onChange({
      target: {
        name,
        value: optionValue,
        type: 'select',
      },
    });
    setIsOpen(false);
    setSearchQuery('');
  };

  const filteredOptions = searchable
    ? options.filter((opt) =>
        opt.label.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : options;

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div className={`custom-select-container ${isOpen ? 'is-open' : ''}`} ref={containerRef}>
      <button
        type="button"
        id={id}
        className={`custom-select-trigger ${!value ? 'is-placeholder' : ''} ${hasError ? 'has-error' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className="custom-select-value">
          {selectedOption ? (
            <span className="custom-select-selected-item">
              {selectedOption.flag && <span className="option-flag">{selectedOption.flag}</span>}
              <span>{selectedOption.label}</span>
            </span>
          ) : (
            placeholder
          )}
        </span>
        <DropdownArrowIcon isOpen={isOpen} />
      </button>

      {isOpen && (
        <div className="custom-select-dropdown">
          {searchable && (
            <div className="phone-search-wrapper">
              <SearchIcon />
              <input
                ref={searchInputRef}
                type="text"
                className="phone-search-input"
                placeholder={`Search country...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          )}

          <ul className="custom-select-list" role="listbox">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={value === option.value}
                  className={`custom-select-option ${value === option.value ? 'selected' : ''}`}
                  onClick={() => handleSelect(option.value)}
                >
                  <span className="custom-select-option-text">
                    {option.flag && <span className="option-flag">{option.flag}</span>}
                    <span>{option.label}</span>
                  </span>
                  {value === option.value && (
                    <svg
                      className="custom-select-checkmark"
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path
                        d="M13.3337 4L6.00033 11.3333L2.66699 8"
                        stroke="#003D7A"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </li>
              ))
            ) : (
              <li className="phone-country-empty">No results found</li>
            )}
          </ul>
        </div>
      )}
      {required && (
        <input
          type="text"
          name={name}
          value={value}
          required={required}
          readOnly
          tabIndex={-1}
          style={{
            position: 'absolute',
            opacity: 0,
            width: 0,
            height: 0,
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
};

const UploadCloudIcon = () => (
  <svg
    className="contact-upload-icon"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#99A1AF"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="17 8 12 3 7 8"></polyline>
    <line x1="12" y1="3" x2="12" y2="15"></line>
  </svg>
);

const SearchIcon = () => (
  <svg
    className="phone-search-icon"
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#99A1AF"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const countryCodes = [
  { code: '+91', country: 'India', flag: '🇮🇳', iso: 'IN' },
  { code: '+1', country: 'United States', flag: '🇺🇸', iso: 'US' },
  { code: '+44', country: 'United Kingdom', flag: '🇬🇧', iso: 'GB' },
  { code: '+49', country: 'Germany', flag: '🇩🇪', iso: 'DE' },
  { code: '+81', country: 'Japan', flag: '🇯🇵', iso: 'JP' },
  { code: '+61', country: 'Australia', flag: '🇦🇺', iso: 'AU' },
  { code: '+1', country: 'Canada', flag: '🇨🇦', iso: 'CA' },
  { code: '+65', country: 'Singapore', flag: '🇸🇬', iso: 'SG' },
  { code: '+971', country: 'United Arab Emirates', flag: '🇦🇪', iso: 'AE' },
  { code: '+41', country: 'Switzerland', flag: '🇨🇭', iso: 'CH' },
  { code: '+33', country: 'France', flag: '🇫🇷', iso: 'FR' },
  { code: '+39', country: 'Italy', flag: '🇮🇹', iso: 'IT' },
  { code: '+34', country: 'Spain', flag: '🇪🇸', iso: 'ES' },
  { code: '+31', country: 'Netherlands', flag: '🇳🇱', iso: 'NL' },
  { code: '+86', country: 'China', flag: '🇨🇳', iso: 'CN' },
  { code: '+82', country: 'South Korea', flag: '🇰🇷', iso: 'KR' },
  { code: '+55', country: 'Brazil', flag: '🇧🇷', iso: 'BR' },
  { code: '+52', country: 'Mexico', flag: '🇲🇽', iso: 'MX' },
  { code: '+27', country: 'South Africa', flag: '🇿🇦', iso: 'ZA' },
  { code: '+966', country: 'Saudi Arabia', flag: '🇸🇦', iso: 'SA' },
  { code: '+62', country: 'Indonesia', flag: '🇮🇩', iso: 'ID' },
  { code: '+60', country: 'Malaysia', flag: '🇲🇾', iso: 'MY' },
  { code: '+63', country: 'Philippines', flag: '🇵🇭', iso: 'PH' },
  { code: '+66', country: 'Thailand', flag: '🇹🇭', iso: 'TH' },
  { code: '+84', country: 'Vietnam', flag: '🇻🇳', iso: 'VN' },
  { code: '+32', country: 'Belgium', flag: '🇧🇪', iso: 'BE' },
  { code: '+46', country: 'Sweden', flag: '🇸🇪', iso: 'SE' },
  { code: '+47', country: 'Norway', flag: '🇳🇴', iso: 'NO' },
  { code: '+45', country: 'Denmark', flag: '🇩🇰', iso: 'DK' },
  { code: '+353', country: 'Ireland', flag: '🇮🇪', iso: 'IE' },
  { code: '+64', country: 'New Zealand', flag: '🇳🇿', iso: 'NZ' },
  { code: '+92', country: 'Pakistan', flag: '🇵🇰', iso: 'PK' },
  { code: '+880', country: 'Bangladesh', flag: '🇧🇩', iso: 'BD' },
  { code: '+94', country: 'Sri Lanka', flag: '🇱🇰', iso: 'LK' },
  { code: '+977', country: 'Nepal', flag: '🇳🇵', iso: 'NP' },
  { code: '+20', country: 'Egypt', flag: '🇪🇬', iso: 'EG' },
  { code: '+234', country: 'Nigeria', flag: '🇳🇬', iso: 'NG' },
  { code: '+254', country: 'Kenya', flag: '🇰🇪', iso: 'KE' },
  { code: '+90', country: 'Turkey', flag: '🇹🇷', iso: 'TR' },
  { code: '+351', country: 'Portugal', flag: '🇵🇹', iso: 'PT' },
  { code: '+30', country: 'Greece', flag: '🇬🇷', iso: 'GR' },
  { code: '+43', country: 'Austria', flag: '🇦🇹', iso: 'AT' },
  { code: '+48', country: 'Poland', flag: '🇵🇱', iso: 'PL' },
  { code: '+36', country: 'Hungary', flag: '🇭🇺', iso: 'HU' },
  { code: '+420', country: 'Czech Republic', flag: '🇨🇿', iso: 'CZ' },
  { code: '+974', country: 'Qatar', flag: '🇶🇦', iso: 'QA' },
  { code: '+965', country: 'Kuwait', flag: '🇰🇼', iso: 'KW' },
  { code: '+968', country: 'Oman', flag: '🇴🇲', iso: 'OM' },
  { code: '+973', country: 'Bahrain', flag: '🇧🇭', iso: 'BH' },
];

const PhoneInputWithCountry = ({ value, onChange, countryCode, onCountryCodeChange, hasError = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const containerRef = useRef(null);
  const searchInputRef = useRef(null);

  const selectedCountry = countryCodes.find((c) => c.code === countryCode) || countryCodes[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  const filteredCountries = countryCodes.filter(
    (c) =>
      c.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.code.includes(searchQuery) ||
      c.iso.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectCountry = (country) => {
    onCountryCodeChange(country.code);
    setIsOpen(false);
    setSearchQuery('');
  };

  return (
    <div className={`phone-input-container ${isOpen ? 'is-open' : ''} ${hasError ? 'has-error' : ''}`} ref={containerRef}>
      {/* Country Selector Button */}
      <button
        type="button"
        className="phone-country-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className="phone-country-flag">{selectedCountry.flag}</span>
        <span className="phone-country-code">{selectedCountry.code}</span>
        <DropdownArrowIcon isOpen={isOpen} />
      </button>

      {/* Vertical Divider Line */}
      <div className="phone-input-divider" />

      {/* Phone Number Input */}
      <input
        type="tel"
        id="phone"
        name="phone"
        className="phone-number-field"
        placeholder="98765 43210"
        value={value}
        onChange={onChange}
        required
      />

      {/* Searchable Dropdown Popup */}
      {isOpen && (
        <div className="phone-dropdown-menu">
          {/* Search Box Header */}
          <div className="phone-search-wrapper">
            <SearchIcon />
            <input
              ref={searchInputRef}
              type="text"
              className="phone-search-input"
              placeholder="Search country or code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Country List */}
          <ul className="phone-country-list" role="listbox">
            {filteredCountries.length > 0 ? (
              filteredCountries.map((c, index) => (
                <li
                  key={`${c.iso}-${c.code}-${index}`}
                  className={`phone-country-option ${c.code === selectedCountry.code && c.country === selectedCountry.country ? 'selected' : ''}`}
                  onClick={() => handleSelectCountry(c)}
                  role="option"
                  aria-selected={c.code === selectedCountry.code}
                >
                  <span className="option-flag">{c.flag}</span>
                  <span className="option-country-name">{c.country}</span>
                  <span className="option-dial-code">{c.code}</span>
                </li>
              ))
            ) : (
              <li className="phone-country-empty">No countries found</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

const ContactForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    countryCode: '+91',
    country: '',
    enquiryType: '',
    subject: '',
    message: '',
    agreed: false,
  });

  const [attachedFile, setAttachedFile] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const handlePhoneChange = (e) => {
    const val = e.target.value;
    setFormData((prev) => ({ ...prev, phone: val }));
    if (errors.phone) {
      setErrors((prev) => ({ ...prev, phone: '' }));
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleCountryCodeChange = (newCode) => {
    setFormData((prev) => ({ ...prev, countryCode: newCode }));
    if (errors.phone) {
      setErrors((prev) => ({ ...prev, phone: '' }));
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
      if (file.size > MAX_FILE_SIZE) {
        setErrors((prev) => ({ ...prev, document: 'File size must be strictly less than 2MB' }));
        e.target.value = null;
        setAttachedFile(null);
        return;
      }
      setAttachedFile(file);
      if (errors.document) {
        setErrors((prev) => ({ ...prev, document: '' }));
      }
    } else {
      setAttachedFile(null);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) {
      const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
      if (file.size > MAX_FILE_SIZE) {
        setErrors((prev) => ({ ...prev, document: 'File size must be strictly less than 2MB' }));
        setAttachedFile(null);
        return;
      }
      setAttachedFile(file);
      if (errors.document) {
        setErrors((prev) => ({ ...prev, document: '' }));
      }
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    const digitsOnly = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (digitsOnly.length < 7) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.country) {
      newErrors.country = 'Country is required';
    }

    if (!formData.enquiryType) {
      newErrors.enquiryType = 'Enquiry type is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    if (!formData.agreed) {
      newErrors.agreed = 'Please agree to the privacy policy';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const cleanPhone = formData.phone.replace(/[\s\-()]/g, '');
      const fullPhoneNumber = `${formData.countryCode}${cleanPhone}`;

      const requestData = new FormData();
      requestData.append('fullName', formData.fullName.trim());
      requestData.append('company', (formData.companyName || '').trim());
      requestData.append('email', formData.email.trim());
      requestData.append('phoneNumber', fullPhoneNumber);
      requestData.append('country', formData.country);
      requestData.append('etype', formData.enquiryType);
      requestData.append('subject', (formData.subject || '').trim());
      requestData.append('Message', formData.message.trim().replace(/[\r\n]+/g, ' '));

      if (attachedFile) {
        requestData.append('resume', attachedFile);
        requestData.append('document', attachedFile);
      }

      const response = await fetch(CONTACT_API_ENDPOINT, {
        method: 'POST',
        body: requestData,
      });

      let resData = null;
      try {
        resData = await response.json();
      } catch (_) {
        // Non-JSON response
      }

      if (!response.ok || resData?.status === 'error') {
        let errMsg = 'Failed to submit the form. Please try again later.';
        if (resData?.errors?.length) {
          errMsg = resData.errors.join('\n');
        } else if (resData?.message) {
          errMsg = resData.message;
        } else if (resData?.error) {
          errMsg = resData.error;
        }
        throw new Error(errMsg);
      }

      setIsSubmitted(true);
      setFormData({
        fullName: '',
        companyName: '',
        email: '',
        phone: '',
        countryCode: '+91',
        country: '',
        enquiryType: '',
        subject: '',
        message: '',
        agreed: false,
      });
      setAttachedFile(null);
      setErrors({});
    } catch (error) {
      console.error('Contact form submission error:', error);
      setSubmitError(error.message || 'Failed to submit the form. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact-form-section" aria-label="General Enquiry Form">
      <div className="contact-form-structure">
        {/* Section Heading */}
        <div className="contact-form-header">
          <SecHeading
            title="Get in Touch"
            description=""
            descAlign="center"
          />
        </div>

        <div className="contact-form-card">
          {/* Top Header Bar */}
          <div className="contact-form-topbar">
          <BuildingHeaderIcon />
          <div className="contact-topbar-text-group">
            <h2 className="contact-topbar-title">
              Viyash Scientific Limited - General Enquiry
            </h2>
            <p className="contact-topbar-tagline">Fields marked * are mandatory</p>
          </div>
        </div>

        {/* Form Container */}
        {isSubmitted ? (
          <div className="contact-success-msg">
            <div className="success-icon-badge">✓</div>
            <h3>Thank you for reaching out!</h3>
            <p>
              Your enquiry has been received successfully. Our team will review your message and get back to you within 1-2 business days.
            </p>
            <button
              type="button"
              className="contact-submit-btn"
              onClick={() => {
                setIsSubmitted(false);
                setSubmitError('');
                setErrors({});
                setFormData({
                  fullName: '',
                  companyName: '',
                  email: '',
                  phone: '',
                  countryCode: '+91',
                  country: '',
                  enquiryType: '',
                  subject: '',
                  message: '',
                  agreed: false,
                });
                setAttachedFile(null);
              }}
            >
              Submit Another Enquiry
            </button>
          </div>
        ) : (
          <form className="contact-form-body" onSubmit={handleSubmit} noValidate>
            {/* 2-Column Row 1: Full Name & Company Name */}
            <div className="contact-form-row">
              <div className="contact-field-group">
                <label className="contact-field-label" htmlFor="fullName">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  className={`contact-input-field ${errors.fullName ? 'has-error' : ''}`}
                  placeholder="Your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
                {errors.fullName && <span className="contact-field-error">{errors.fullName}</span>}
              </div>

              <div className="contact-field-group">
                <label className="contact-field-label" htmlFor="companyName">
                  Company Name
                </label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  className="contact-input-field"
                  placeholder="Organisation / Company"
                  value={formData.companyName}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* 2-Column Row 2: Email Address & Phone Number */}
            <div className="contact-form-row">
              <div className="contact-field-group">
                <label className="contact-field-label" htmlFor="email">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className={`contact-input-field ${errors.email ? 'has-error' : ''}`}
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                {errors.email && <span className="contact-field-error">{errors.email}</span>}
              </div>

              <div className="contact-field-group">
                <label className="contact-field-label" htmlFor="phone">
                  Phone Number *
                </label>
                <PhoneInputWithCountry
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  countryCode={formData.countryCode}
                  onCountryCodeChange={handleCountryCodeChange}
                  hasError={!!errors.phone}
                />
                {errors.phone && <span className="contact-field-error">{errors.phone}</span>}
              </div>
            </div>

            {/* 2-Column Row 3: Country & Enquiry Type */}
            <div className="contact-form-row">
              <div className="contact-field-group">
                <label className="contact-field-label" htmlFor="country">
                  Country *
                </label>
                <CustomSelect
                  id="country"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  options={allCountries}
                  placeholder="Select Country"
                  searchable={true}
                  required
                  hasError={!!errors.country}
                />
                {errors.country && <span className="contact-field-error">{errors.country}</span>}
              </div>

              <div className="contact-field-group">
                <label className="contact-field-label" htmlFor="enquiryType">
                  Enquiry Type *
                </label>
                <CustomSelect
                  id="enquiryType"
                  name="enquiryType"
                  value={formData.enquiryType}
                  onChange={handleChange}
                  options={enquiryTypeOptions}
                  placeholder="Select Enquiry Type"
                  required
                  hasError={!!errors.enquiryType}
                />
                {errors.enquiryType && <span className="contact-field-error">{errors.enquiryType}</span>}
              </div>
            </div>

            {/* Single Column Row 4: Subject */}
            <div className="contact-field-group contact-field-group--full">
              <label className="contact-field-label" htmlFor="subject">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                className="contact-input-field"
                placeholder="Brief subject of your enquiry"
                value={formData.subject}
                onChange={handleChange}
              />
            </div>

            {/* Single Column Row 5: Message */}
            <div className="contact-field-group contact-field-group--full">
              <label className="contact-field-label" htmlFor="message">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                className={`contact-textarea-field ${errors.message ? 'has-error' : ''}`}
                placeholder="Describe your enquiry in detail..."
                value={formData.message}
                onChange={handleChange}
                required
              />
              {errors.message && <span className="contact-field-error">{errors.message}</span>}
            </div>

            {/* File Upload Box */}
            <div className="contact-field-group contact-field-group--full">
              <label className="contact-field-label">
                Attach Document <span className="contact-label-optional">(Optional - PDF / DOC / DOCX)</span>
              </label>
              <div
                className="contact-file-dropzone"
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onClick={() => document.getElementById('document-file').click()}
              >
                <input
                  type="file"
                  id="document-file"
                  accept=".pdf,.doc,.docx"
                  className="contact-file-input"
                  onChange={handleFileChange}
                />
                <UploadCloudIcon />
                {attachedFile ? (
                  <p className="contact-file-status">
                    Attached: <strong>{attachedFile.name}</strong>
                  </p>
                ) : (
                  <p className="contact-file-prompt">
                    Drag &amp; drop or <span className="browse-link">browse file</span>
                  </p>
                )}
              </div>
              {errors.document && <span className="contact-field-error" style={{ marginTop: '8px' }}>{errors.document}</span>}
            </div>

            {/* Terms Privacy Card */}
            <div className="contact-terms-card">
              <input
                type="checkbox"
                id="agreed"
                name="agreed"
                className="contact-terms-checkbox"
                checked={formData.agreed}
                onChange={handleChange}
                required
              />
              <label htmlFor="agreed" className="contact-terms-text">
                I agree to the{' '}
                <a href="#privacy" className="contact-privacy-link">
                  Privacy Policy
                </a>{' '}
                and consent to Viyash Scientific Limited processing my data for the purpose of responding to this enquiry. Data will not be shared with third parties without consent.
              </label>
            </div>
            {errors.agreed && <span className="contact-field-error" style={{ marginBottom: '8px' }}>{errors.agreed}</span>}

            {/* Error Banner */}
            {submitError && (
              <div className="contact-error-banner" role="alert">
                <span>⚠️</span>
                <span>{submitError}</span>
              </div>
            )}

            {/* Submit Button */}
            <button type="submit" className="contact-submit-btn" disabled={isSubmitting}>
              {isSubmitting ? (
                <span>Submitting...</span>
              ) : (
                <>
                  <span>Submit Enquiry</span>
                  <span aria-hidden="true">→</span>
                </>
              )}
            </button>

            {/* Response Time Note */}
            <p className="contact-response-note">
              Our team responds to all enquiries within 1-2 business days.
            </p>
          </form>
        )}
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
