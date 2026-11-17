import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useParams, useLocation } from 'react-router-dom';
import SecHeading from '../SecHeading/SecHeading';
import SearchSuggestionsMenu from '../SearchSuggestionsMenu/SearchSuggestionsMenu';
import './ApiDetails.css';

// Master Database of API Details
const API_PRODUCTS_DATA = {
  apixaban: {
    name: 'Apixaban',
    type: 'API',
    therapeuticCategory: 'Cardiovascular',
    casNumber: '503612-47-3',
    apiTechnology: 'Synthetic',
    doseForm: 'Tablets',
    developmentStatus: 'Available',
    regulatoryFilings: 'USDMF, Brazil DMF, Canada DMF, Korea DMF, China DMF, Singapore DMF, Sweden, Taiwan DMF, EUDMF',
    mechanismOfAction:
      'Apixaban is a selective inhibitor of FXa. It does not require antithrombin III for antithrombotic activity. Apixaban inhibits free and clot-bound FXa, and prothrombinase activity. Apixaban has no direct effect on platelet aggregation, but indirectly inhibits platelet aggregation induced by thrombin. By inhibiting FXa, apixaban decreases thrombin generation and thrombus development.',
    indicationIntro: 'ELIQUIS is a factor Xa inhibitor indicated:',
    indicationBullets: [
      'To reduce the risk of stroke and systemic embolism in patients with nonvalvular atrial fibrillation.',
      'For the prophylaxis of deep vein thrombosis (DVT), which may lead to pulmonary embolism (PE), in patients who have undergone hip or knee replacement surgery.',
      'For the treatment of DVT and PE, and for the reduction in the risk of recurrent DVT and PE following initial therapy.'
    ],
    relatedApis: [
      { name: 'Tafamidis Free Acid', category: 'Cardiovascular', slug: 'tafamidis' },
      { name: 'Atorvastatin Calcium...', category: 'Cardiovascular', slug: 'atorvastatin' },
      { name: 'Acoramidis', category: 'Cardiovascular', slug: 'acoramidis' },
      { name: 'Edoxaban', category: 'Cardiovascular', slug: 'edoxaban' },
      { name: 'Amlodipine Besylate', category: 'Cardiovascular', slug: 'amlodipine' },
      { name: 'Apixaban', category: 'Cardiovascular', slug: 'apixaban' }
    ],
    faqs: [
      {
        question: 'What is the dosage form and strength currently available for Apixaban?',
        answer: 'Available in Tablet dosage/Film coated form with a strength of 2.5 and 5 Mg'
      },
      {
        question: 'What is the BCS classification for Apixaban API?',
        answer: 'Apixaban is classified as a BCS Class III drug with high solubility and low permeability.'
      },
      {
        question: 'How do you store Apixaban API?',
        answer: 'Store at 20°C to 25°C (68°F to 77°F); excursions permitted between 15°C and 30°C (59°F and 86°F) in tight, light-resistant containers.'
      },
      {
        question: 'Is Apixaban API an anticoagulant?',
        answer: 'Yes, Apixaban is a direct oral anticoagulant (DOAC) that functions as a direct factor Xa inhibitor.'
      },
      {
        question: 'What food you should avoid when taking Apixaban?',
        answer: 'Apixaban can be taken with or without food. Routine dietary restrictions regarding Vitamin K are not required.'
      }
    ]
  },
  albendazole: {
    name: 'Albendazole',
    type: 'API',
    therapeuticCategory: 'Antihelmentic',
    casNumber: '54965-21-8',
    apiTechnology: 'Synthetic',
    doseForm: 'Powder / Suspension / Tablets',
    developmentStatus: 'Available',
    regulatoryFilings: 'USVMF, USDMF, CEP, WHO-PQ, EDQM, ASMF',
    mechanismOfAction:
      'Albendazole causes degenerative alterations in the tegument and intestinal cells of the worm by binding to the colchicine-sensitive site of tubulin, thereby inhibiting its polymerization or assembly into microtubules. The loss of cytoplasmic microtubules leads to impaired uptake of glucose by the larval and adult stages of susceptible parasites, and depletes their glycogen reserves.',
    indicationIntro: 'Albendazole is a broad-spectrum anthelmintic agent indicated for:',
    indicationBullets: [
      'Treatment of parenchymal neurocysticercosis due to active lesions caused by larval forms of pork tapeworm (Taenia solium).',
      'Treatment of cystic hydatid disease of the liver, lung, and peritoneum, caused by the larval form of dog tapeworm (Echinococcus granulosus).',
      'Veterinary management of gastrointestinal roundworms, lungworms, tapeworms, and adult liver flukes across livestock.'
    ],
    relatedApis: [
      { name: 'Clorsulon', category: 'Antihelmentic', slug: 'clorsulon' },
      { name: 'Closantel Sodium', category: 'Antihelmentic', slug: 'closantel-sodium' },
      { name: 'Fenbendazole', category: 'Antihelmentic', slug: 'fenbendazole' },
      { name: 'Triclabendazole', category: 'Antihelmentic', slug: 'triclabendazole' },
      { name: 'Ivermectin', category: 'Antihelmentic', slug: 'ivermectin' }
    ],
    faqs: [
      {
        question: 'What regulatory filings are available for Albendazole API?',
        answer: 'Albendazole API is supported with USVMF, USDMF, and CEP documentation with complete regulatory dossier packages.'
      },
      {
        question: 'What is the physical appearance of Albendazole API?',
        answer: 'Albendazole API is supplied as a white to faint yellowish crystalline powder with high chemical purity.'
      },
      {
        question: 'What are the recommended storage conditions for Albendazole API?',
        answer: 'Store in tightly closed containers protected from light and moisture at controlled room temperature (20°C to 25°C).'
      }
    ]
  }
};

const ApiDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { slug } = useParams();

  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0); // Card 0 open by default matching screenshot
  const searchContainerRef = useRef(null);

  // Close suggestions on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  // Retrieve current product details or default to Apixaban
  const currentKey = (slug || location.state?.productName || 'apixaban').toLowerCase();
  const product = API_PRODUCTS_DATA[currentKey] || API_PRODUCTS_DATA.apixaban;

  const toggleFaq = (index) => {
    setOpenFaqIndex((prev) => (prev === index ? -1 : index));
  };

  const handleSelectSuggestion = (productName) => {
    setSearchQuery(productName);
    setShowSuggestions(false);
    navigate('/api-details', { state: { productName } });
  };

  const handleRelatedClick = (relatedSlug) => {
    navigate('/api-details', { state: { productName: relatedSlug } });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="api-details-page">
      {/* 1. Breadcrumb Bar */}
      <div className="api-breadcrumb-bar">
        <div className="api-breadcrumb-container">
          <Link to="/" className="breadcrumb-link">
            <svg
              className="breadcrumb-home-icon"
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#4B5563"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            Home
          </Link>
          <svg
            className="breadcrumb-chevron-icon"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#6B7280"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
          <Link to="/our-business/api-cdmo" className="breadcrumb-link">
            API
          </Link>
          <svg
            className="breadcrumb-chevron-icon"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#6B7280"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
          <span className="breadcrumb-current">Active Pharmaceutical Ingredient Products</span>
        </div>
      </div>

      <div className="api-details-main-container">
        {/* 2. Top Search Section */}
        <div className="api-search-header-box">
          <p className="api-search-tagline">
            Search for high-quality Active Pharmaceutical Ingredients through our extensive portfolio.
          </p>

          <div className="api-details-search-bar" ref={searchContainerRef}>
            <input
              type="text"
              className="api-details-search-input"
              placeholder="Search by Product or therapeutic category"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
            />
            <svg
              className="api-details-search-icon"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#003D7A"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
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

        {/* 3. Product Header */}
        <h1 className="api-product-heading">
          About <span className="highlight-blue">{product.name}</span> {product.type}
        </h1>

        {/* 4. Meta Specs & Chemical Structure Section */}
        <div className="api-specs-section">
          {/* Left Specs List */}
          <div className="api-meta-specs-list">
            {/* Spec 1: Therapeutic Category */}
            <div className="spec-item">
              <div className="spec-icon-box">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#003D7A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              </div>
              <div className="spec-content">
                <span className="spec-label">THERAPEUTIC CATEGORY</span>
                <span className="spec-value category-link">{product.therapeuticCategory}</span>
              </div>
            </div>

            {/* Spec 2: CAS Number */}
            <div className="spec-item">
              <div className="spec-icon-box">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#003D7A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="4" y1="9" x2="20" y2="9" />
                  <line x1="4" y1="15" x2="20" y2="15" />
                  <line x1="10" y1="3" x2="8" y2="21" />
                  <line x1="16" y1="3" x2="14" y2="21" />
                </svg>
              </div>
              <div className="spec-content">
                <span className="spec-label">CAS NUMBER</span>
                <span className="spec-value">{product.casNumber}</span>
              </div>
            </div>

            {/* Spec 3: API Technology */}
            <div className="spec-item">
              <div className="spec-icon-box">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#003D7A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 2v7.31L4.42 18A2 2 0 0 0 6.13 21h11.74a2 2 0 0 0 1.71-3L14 9.31V2" />
                  <path d="M8.5 2h7" />
                </svg>
              </div>
              <div className="spec-content">
                <span className="spec-label">API TECHNOLOGY</span>
                <span className="spec-value">{product.apiTechnology}</span>
              </div>
            </div>

            {/* Spec 4: Dose Form */}
            <div className="spec-item">
              <div className="spec-icon-box">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#003D7A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
                  <path d="m8.5 8.5 7 7" />
                </svg>
              </div>
              <div className="spec-content">
                <span className="spec-label">DOSE FORM</span>
                <span className="spec-value">{product.doseForm}</span>
              </div>
            </div>

            {/* Spec 5: Development Status */}
            <div className="spec-item">
              <div className="spec-icon-box">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00A651" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <div className="spec-content">
                <span className="spec-label">DEVELOPMENT STATUS</span>
                <span className="spec-value status-available">{product.developmentStatus}</span>
              </div>
            </div>

            {/* Spec 6: Available Regulatory Filings */}
            <div className="spec-item">
              <div className="spec-icon-box">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#003D7A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </div>
              <div className="spec-content">
                <span className="spec-label">AVAILABLE REGULATORY FILINGS</span>
                <span className="spec-value filings-text">{product.regulatoryFilings}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Chemical Structure & Enquiry CTA */}
          <div className="api-structure-col">
            <div className="chemical-structure-box">
              <img
                src={`/images/structures/${currentKey}.png`}
                alt={`${product.name} Chemical Structure`}
                className="api-details-structure-img"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const fallback = e.currentTarget.parentElement.querySelector('.chemical-structure-svg');
                  if (fallback) fallback.style.display = 'block';
                }}
              />
              {/* Fallback SVG Diagram if image is unavailable */}
              <svg className="chemical-structure-svg" viewBox="0 0 420 220" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'none' }}>
                {/* H2N-C(=O) Group */}
                <text x="35" y="68" fill="#111827" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">H<tspan dy="3" fontSize="12">2</tspan><tspan dy="-3" fontSize="16">N</tspan></text>
                <line x1="75" y1="64" x2="98" y2="76" stroke="#111827" strokeWidth="2" />
                <line x1="94" y1="76" x2="94" y2="52" stroke="#111827" strokeWidth="2" />
                <line x1="98" y1="76" x2="98" y2="52" stroke="#111827" strokeWidth="2" />
                <text x="90" y="44" fill="#111827" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">O</text>

                {/* Pyrazole Ring */}
                <line x1="98" y1="76" x2="126" y2="92" stroke="#111827" strokeWidth="2" />
                <line x1="126" y1="92" x2="152" y2="82" stroke="#111827" strokeWidth="2" />
                <line x1="152" y1="82" x2="158" y2="108" stroke="#111827" strokeWidth="2" />
                <text x="154" y="125" fill="#111827" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">N</text>
                <text x="120" y="125" fill="#111827" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">N</text>
                <line x1="126" y1="92" x2="124" y2="110" stroke="#111827" strokeWidth="2" />

                {/* Fused Piperidinone Ring */}
                <line x1="152" y1="82" x2="182" y2="98" stroke="#111827" strokeWidth="2" />
                <line x1="182" y1="98" x2="182" y2="134" stroke="#111827" strokeWidth="2" />
                <line x1="182" y1="134" x2="162" y2="134" stroke="#111827" strokeWidth="2" />
                <line x1="180" y1="96" x2="200" y2="84" stroke="#111827" strokeWidth="2" />
                <text x="198" y="78" fill="#111827" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">O</text>

                {/* Central Phenylene Ring */}
                <line x1="162" y1="134" x2="162" y2="164" stroke="#111827" strokeWidth="2" />
                <line x1="162" y1="164" x2="142" y2="184" stroke="#111827" strokeWidth="2" />
                <line x1="142" y1="184" x2="122" y2="164" stroke="#111827" strokeWidth="2" />
                <line x1="122" y1="164" x2="122" y2="134" stroke="#111827" strokeWidth="2" />
                <line x1="140" y1="176" x2="128" y2="162" stroke="#111827" strokeWidth="1.5" />

                {/* H3CO Bottom Left Group */}
                <text x="22" y="170" fill="#111827" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">H<tspan dy="3" fontSize="12">3</tspan><tspan dy="-3" fontSize="16">CO</tspan></text>
                <line x1="68" y1="164" x2="122" y2="164" stroke="#111827" strokeWidth="2" />

                {/* Right Phenyl-Piperidinone */}
                <line x1="182" y1="134" x2="218" y2="134" stroke="#111827" strokeWidth="2" />
                <line x1="218" y1="134" x2="236" y2="104" stroke="#111827" strokeWidth="2" />
                <line x1="236" y1="104" x2="272" y2="104" stroke="#111827" strokeWidth="2" />
                <line x1="272" y1="104" x2="290" y2="134" stroke="#111827" strokeWidth="2" />
                <line x1="290" y1="134" x2="272" y2="164" stroke="#111827" strokeWidth="2" />
                <line x1="272" y1="164" x2="236" y2="164" stroke="#111827" strokeWidth="2" />
                <line x1="236" y1="164" x2="218" y2="134" stroke="#111827" strokeWidth="2" />
                <line x1="240" y1="110" x2="268" y2="110" stroke="#111827" strokeWidth="1.5" />
                <line x1="268" y1="158" x2="240" y2="158" stroke="#111827" strokeWidth="1.5" />

                {/* Rightmost Lactam Ring */}
                <line x1="290" y1="134" x2="310" y2="134" stroke="#111827" strokeWidth="2" />
                <text x="312" y="139" fill="#111827" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">N</text>
                <line x1="324" y1="128" x2="338" y2="104" stroke="#111827" strokeWidth="2" />
                <line x1="338" y1="104" x2="374" y2="104" stroke="#111827" strokeWidth="2" />
                <line x1="374" y1="104" x2="390" y2="134" stroke="#111827" strokeWidth="2" />
                <line x1="390" y1="134" x2="374" y2="164" stroke="#111827" strokeWidth="2" />
                <line x1="374" y1="164" x2="338" y2="164" stroke="#111827" strokeWidth="2" />
                <line x1="338" y1="164" x2="324" y2="144" stroke="#111827" strokeWidth="2" />
                <line x1="372" y1="102" x2="372" y2="82" stroke="#111827" strokeWidth="2" />
                <line x1="376" y1="102" x2="376" y2="82" stroke="#111827" strokeWidth="2" />
                <text x="370" y="76" fill="#111827" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600">O</text>
              </svg>
            </div>

            {/* Enquiry Now CTA */}
            <div className="enquiry-btn-wrapper">
              <Link to="/contact-us" className="btn-enquiry-now">
                Enquiry Now &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* 5. Mechanism of Action */}
        <div className="api-section-block">
          <h2 className="api-block-title">Mechanism of Action</h2>
          <p className="api-block-desc">{product.mechanismOfAction}</p>
        </div>

        {/* 6. Indication */}
        <div className="api-section-block">
          <h2 className="api-block-title">Indication</h2>
          <p className="api-block-desc">{product.indicationIntro}</p>
          <ul className="api-indication-bullets">
            {product.indicationBullets.map((bullet, idx) => (
              <li key={idx} className="api-bullet-item">{bullet}</li>
            ))}
          </ul>
        </div>

        {/* 7. Related APIs Grid */}
        <div className="api-section-block related-apis-block">
          <h2 className="api-block-title">Related APIs</h2>
          <div className="related-apis-grid">
            {product.relatedApis.map((item, idx) => (
              <div
                key={idx}
                className="related-api-card"
                onClick={() => handleRelatedClick(item.slug)}
                role="button"
                tabIndex={0}
              >
                <div className="related-api-card-info">
                  <h3 className="related-api-card-title">{item.name}</h3>
                  <span className="related-api-card-cat">{item.category}</span>
                </div>
                <button type="button" className="related-api-arrow-btn" aria-label={`View ${item.name}`}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#01589B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 8. FAQ Accordion Section - Hidden */}
        {/*
        <div className="api-faq-section">
          <SecHeading
            title="FAQ"
            align="center"
            showDivider={true}
            className="faq-sec-heading"
          />
          <p className="faq-subtitle-text">Find answers to commonly asked questions</p>

          <div className="faq-accordion-list">
            {product.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className={`faq-accordion-card ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-question-btn"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                  >
                    <span className="faq-question-text">{faq.question}</span>
                    <svg
                      className={`faq-chevron-icon ${isOpen ? 'rotate' : ''}`}
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#01589B"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                  {isOpen && (
                    <div className="faq-answer-content">
                      <p className="faq-answer-text">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        */}

        {/* 9. Legal Disclaimer */}
        <div className="api-disclaimer-section">
          <h2 className="disclaimer-title">Disclaimer</h2>
          <p className="disclaimer-text">
            No information on this website, including any reference to any product or service constitutes an offer for sale or be construed as representing an offer for sale. Products protected under valid patents are not offered or supplied for commercial use. However, in certain cases, at Viyash’s sole discretion, and subject to local legal requirements, the research quantities of such products may be offered for the purpose of regulatory submissions under Section 107A of the Indian Patents Act (Bolar exemption), wherever such regulatory exemptions exist. The buyer should make their independent evaluation of the product or service including patent scenario in their respective markets and will be responsible for all patent related liabilities. Viyash Scientific Limited disclaims all warranties, express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose and non-infringement.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ApiDetails;
