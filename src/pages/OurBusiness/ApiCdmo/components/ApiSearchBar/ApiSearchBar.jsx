import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ApiSearchBar.css';
import { PRODUCT_FORMULAS, formatFormula } from '../../../../../data/productFormulas';

// Filings tooltip definitions
const FILING_DEFINITIONS = {
  USVMF: 'United States Veterinary Master File',
  USDMF: 'United States Drug Master File',
  CEP: 'Certificate of Suitability to the European Pharmacopoeia',
  ASMF: 'Active Substance Master File',
  WHO: 'WHO Prequalification of Medicines',
  KDMF: 'Korean Drug Master File',
  CDMF: 'Chinese Drug Master File',
};

// Chemical structure SVG line art matching reference design
const ChemicalStructureSvg = () => (
  <svg
    className="chemical-structure-svg"
    viewBox="0 0 160 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Left lead tail */}
    <path
      d="M20 48 L35 48 L46 36"
      stroke="#5D738E"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* First fused ring */}
    <path
      d="M46 36 L62 36 L70 48 L62 60 L46 60 L38 48 Z"
      stroke="#5D738E"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Second fused ring */}
    <path
      d="M62 36 L78 36 L86 48 L78 60 L62 60"
      stroke="#5D738E"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Right branch tail */}
    <path
      d="M86 48 L98 36 L114 42 L126 34"
      stroke="#5D738E"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Animal API Portfolio Data
const ANIMAL_CATEGORIES_DATA = {
  antihelmentic: {
    label: 'Antihelmentic',
    products: [
      {
        id: 'albendazole',
        name: 'Albendazole',
        cas: '54965-21-8',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF', 'USDMF', 'CEP'],
        hasDetails: true,
        slug: 'albendazole',
      },
      {
        id: 'clorsulon',
        name: 'Clorsulon',
        cas: '60200-06-8',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF', 'ASMF'],
        hasDetails: false,
        slug: 'clorsulon',
      },
      {
        id: 'closantel-sodium',
        name: 'Closantel sodium',
        cas: '61438-64-0',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF'],
        hasDetails: false,
        slug: 'closantel-sodium',
      },
      {
        id: 'fenbendazole',
        name: 'Fenbendazole',
        cas: '43210-67-9',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF', 'CEP'],
        hasDetails: false,
        slug: 'fenbendazole',
      },
      {
        id: 'triclabendazole',
        name: 'Triclabendazole',
        cas: '68786-66-3',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF', 'ASMF'],
        hasDetails: false,
        slug: 'triclabendazole',
      },
      {
        id: 'ivermectin',
        name: 'Ivermectin',
        cas: '70288-86-7',
        technology: 'Semi-Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF', 'USDMF', 'CEP'],
        hasDetails: true,
        slug: 'ivermectin',
      },
    ],
  },
  'anti-parasites': {
    label: 'Anti-parasites',
    products: [
      {
        id: 'fipronil',
        name: 'Fipronil',
        cas: '120068-37-3',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF', 'ASMF'],
        hasDetails: false,
        slug: 'fipronil',
      },
      {
        id: 'imidacloprid',
        name: 'Imidacloprid',
        cas: '138261-41-3',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF', 'CEP'],
        hasDetails: false,
        slug: 'imidacloprid',
      },
      {
        id: 'selamectin',
        name: 'Selamectin',
        cas: '220119-17-5',
        technology: 'Semi-Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF'],
        hasDetails: false,
        slug: 'selamectin',
      },
    ],
  },
  antiprotozoal: {
    label: 'Antiprotozoal',
    products: [
      {
        id: 'diminazene',
        name: 'Diminazene Diaceturate',
        cas: '908-74-7',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF', 'ASMF'],
        hasDetails: false,
        slug: 'diminazene-diaceturate',
      },
      {
        id: 'toltrazuril',
        name: 'Toltrazuril',
        cas: '69004-03-1',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF', 'CEP'],
        hasDetails: false,
        slug: 'toltrazuril',
      },
      {
        id: 'ronidazole',
        name: 'Ronidazole',
        cas: '7681-76-7',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF'],
        hasDetails: false,
        slug: 'ronidazole',
      },
    ],
  },
  nsaid: {
    label: 'NSAID',
    products: [
      {
        id: 'meloxicam',
        name: 'Meloxicam',
        cas: '71125-38-7',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF', 'USDMF', 'CEP'],
        hasDetails: true,
        slug: 'meloxicam',
      },
      {
        id: 'carprofen',
        name: 'Carprofen',
        cas: '53716-49-7',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF', 'ASMF'],
        hasDetails: false,
        slug: 'carprofen',
      },
      {
        id: 'flunixin',
        name: 'Flunixin Meglumine',
        cas: '42461-84-7',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF', 'CEP'],
        hasDetails: false,
        slug: 'flunixin-meglumine',
      },
    ],
  },
  'anti-bacterial': {
    label: 'Anti-bacterial',
    products: [
      {
        id: 'enrofloxacin',
        name: 'Enrofloxacin',
        cas: '93106-60-6',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF', 'CEP'],
        hasDetails: false,
        slug: 'enrofloxacin',
      },
      {
        id: 'marbofloxacin',
        name: 'Marbofloxacin',
        cas: '115550-35-1',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF'],
        hasDetails: false,
        slug: 'marbofloxacin',
      },
      {
        id: 'florfenicol',
        name: 'Florfenicol',
        cas: '73231-34-2',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF', 'ASMF'],
        hasDetails: false,
        slug: 'florfenicol',
      },
    ],
  },
  'phosphorus-supplement': {
    label: 'Phosphorus supplement',
    products: [
      {
        id: 'toldimphos',
        name: 'Toldimphos Sodium',
        cas: '575-75-7',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF'],
        hasDetails: false,
        slug: 'toldimphos-sodium',
      },
      {
        id: 'butaphosphan',
        name: 'Butaphosphan',
        cas: '17316-67-5',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF', 'ASMF'],
        hasDetails: false,
        slug: 'butaphosphan',
      },
    ],
  },
  'beta-agonist': {
    label: 'Beta agonist',
    products: [
      {
        id: 'ractopamine',
        name: 'Ractopamine Hydrochloride',
        cas: '90274-24-1',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF'],
        hasDetails: false,
        slug: 'ractopamine-hydrochloride',
      },
      {
        id: 'zilpaterol',
        name: 'Zilpaterol Hydrochloride',
        cas: '119520-06-8',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF'],
        hasDetails: false,
        slug: 'zilpaterol-hydrochloride',
      },
    ],
  },
  analgesic: {
    label: 'Analgesic',
    products: [
      {
        id: 'butorphanol',
        name: 'Butorphanol Tartrate',
        cas: '58786-99-5',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF', 'USDMF'],
        hasDetails: false,
        slug: 'butorphanol-tartrate',
      },
      {
        id: 'buprenorphine',
        name: 'Buprenorphine Hydrochloride',
        cas: '53152-21-9',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF', 'CEP'],
        hasDetails: false,
        slug: 'buprenorphine-hydrochloride',
      },
      {
        id: 'tramadol',
        name: 'Tramadol Hydrochloride',
        cas: '36282-47-0',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USVMF', 'USDMF', 'CEP'],
        hasDetails: false,
        slug: 'tramadol-hydrochloride',
      },
    ],
  },
};

// Human API Portfolio Data
const HUMAN_CATEGORIES_DATA = {
  cardiovascular: {
    label: 'Cardiovascular',
    products: [
      {
        id: 'apixaban',
        name: 'Apixaban',
        cas: '503612-47-3',
        technology: 'Synthetic',
        form: 'Tablets / Powder',
        status: 'Available',
        filings: ['USDMF', 'CEP', 'WHO'],
        hasDetails: true,
        slug: 'apixaban',
      },
      {
        id: 'rivaroxaban',
        name: 'Rivaroxaban',
        cas: '366789-02-8',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USDMF', 'CEP'],
        hasDetails: false,
        slug: 'rivaroxaban',
      },
      {
        id: 'dabigatran',
        name: 'Dabigatran Etexilate',
        cas: '211915-06-9',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USDMF', 'ASMF'],
        hasDetails: false,
        slug: 'dabigatran',
      },
      {
        id: 'edoxaban',
        name: 'Edoxaban',
        cas: '480449-70-5',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USDMF'],
        hasDetails: false,
        slug: 'edoxaban',
      },
      {
        id: 'amlodipine',
        name: 'Amlodipine Besylate',
        cas: '111470-99-6',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USDMF', 'CEP'],
        hasDetails: false,
        slug: 'amlodipine',
      },
    ],
  },
  'anti-diabetic': {
    label: 'Anti-Diabetic',
    products: [
      {
        id: 'metformin',
        name: 'Metformin Hydrochloride',
        cas: '1115-70-4',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USDMF', 'CEP'],
        hasDetails: false,
        slug: 'metformin',
      },
      {
        id: 'sitagliptin',
        name: 'Sitagliptin Phosphate',
        cas: '654671-77-9',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USDMF', 'CEP'],
        hasDetails: false,
        slug: 'sitagliptin',
      },
      {
        id: 'vildagliptin',
        name: 'Vildagliptin',
        cas: '274901-16-5',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USDMF', 'ASMF'],
        hasDetails: false,
        slug: 'vildagliptin',
      },
      {
        id: 'dapagliflozin',
        name: 'Dapagliflozin',
        cas: '461432-26-8',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USDMF', 'CEP'],
        hasDetails: false,
        slug: 'dapagliflozin',
      },
    ],
  },
  oncology: {
    label: 'Oncology',
    products: [
      {
        id: 'capecitabine',
        name: 'Capecitabine',
        cas: '154361-50-9',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USDMF', 'CEP'],
        hasDetails: false,
        slug: 'capecitabine',
      },
      {
        id: 'lenalidomide',
        name: 'Lenalidomide',
        cas: '191732-72-6',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USDMF'],
        hasDetails: false,
        slug: 'lenalidomide',
      },
      {
        id: 'imatinib',
        name: 'Imatinib Mesylate',
        cas: '220127-57-1',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USDMF', 'CEP'],
        hasDetails: false,
        slug: 'imatinib',
      },
    ],
  },
  cns: {
    label: 'Central Nervous System',
    products: [
      {
        id: 'pregabalin',
        name: 'Pregabalin',
        cas: '148553-50-8',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USDMF', 'CEP'],
        hasDetails: false,
        slug: 'pregabalin',
      },
      {
        id: 'gabapentin',
        name: 'Gabapentin',
        cas: '60142-96-3',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USDMF', 'CEP'],
        hasDetails: false,
        slug: 'gabapentin',
      },
      {
        id: 'levetiracetam',
        name: 'Levetiracetam',
        cas: '102767-28-2',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USDMF', 'ASMF'],
        hasDetails: false,
        slug: 'levetiracetam',
      },
    ],
  },
  respiratory: {
    label: 'Respiratory',
    products: [
      {
        id: 'montelukast',
        name: 'Montelukast Sodium',
        cas: '151767-02-1',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USDMF', 'CEP'],
        hasDetails: false,
        slug: 'montelukast',
      },
      {
        id: 'formoterol',
        name: 'Formoterol Fumarate',
        cas: '43229-80-7',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USDMF'],
        hasDetails: false,
        slug: 'formoterol',
      },
    ],
  },
  'anti-infective': {
    label: 'Anti-Infective',
    products: [
      {
        id: 'linezolid',
        name: 'Linezolid',
        cas: '165800-03-3',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USDMF', 'CEP'],
        hasDetails: false,
        slug: 'linezolid',
      },
      {
        id: 'valacyclovir',
        name: 'Valacyclovir Hydrochloride',
        cas: '124832-27-5',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USDMF', 'CEP'],
        hasDetails: false,
        slug: 'valacyclovir',
      },
    ],
  },
  gastrointestinal: {
    label: 'Gastrointestinal',
    products: [
      {
        id: 'esomeprazole',
        name: 'Esomeprazole Magnesium',
        cas: '161973-10-0',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USDMF', 'CEP'],
        hasDetails: false,
        slug: 'esomeprazole',
      },
      {
        id: 'pantoprazole',
        name: 'Pantoprazole Sodium',
        cas: '138786-67-1',
        technology: 'Synthetic',
        form: 'Powder',
        status: 'Available',
        filings: ['USDMF', 'CEP'],
        hasDetails: false,
        slug: 'pantoprazole',
      },
    ],
  },
};

const ApiSearchBar = () => {
  const navigate = useNavigate();
  // Toggle between 'human' and 'animal'
  const [activePortfolio, setActivePortfolio] = useState('animal');
  // Active category within the current portfolio
  const [activeCategory, setActiveCategory] = useState('antihelmentic');
  const [isTermsOpen, setIsTermsOpen] = useState(true);
  const [selectedProductIds, setSelectedProductIds] = useState([]);
  const [copiedCas, setCopiedCas] = useState(null);

  // Enquiry modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalProducts, setModalProducts] = useState([]);
  const [enquirySuccess, setEnquirySuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });

  // Switch between Human and Animal portfolios
  const handleSwitchPortfolio = (portfolio) => {
    setActivePortfolio(portfolio);
    setSelectedProductIds([]);
    if (portfolio === 'animal') {
      setActiveCategory('antihelmentic');
    } else {
      setActiveCategory('cardiovascular');
    }
  };

  // Toggle checkbox selection
  const handleToggleSelect = (productId) => {
    setSelectedProductIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  // Copy CAS to clipboard with feedback
  const handleCopyCas = (cas) => {
    navigator.clipboard.writeText(cas).then(() => {
      setCopiedCas(cas);
      setTimeout(() => setCopiedCas(null), 2000);
    });
  };

  // Open enquiry modal for a single product or selected products
  const handleOpenEnquire = (product) => {
    setModalProducts([product]);
    setEnquirySuccess(false);
    setModalOpen(true);
  };

  const currentCategoriesData =
    activePortfolio === 'animal' ? ANIMAL_CATEGORIES_DATA : HUMAN_CATEGORIES_DATA;

  const handleOpenBulkEnquire = () => {
    const allProducts = Object.values(currentCategoriesData).flatMap((c) => c.products);
    const selected = allProducts.filter((p) => selectedProductIds.includes(p.id));
    if (selected.length > 0) {
      setModalProducts(selected);
      setEnquirySuccess(false);
      setModalOpen(true);
    }
  };

  const handleSubmitEnquiry = (e) => {
    e.preventDefault();
    setEnquirySuccess(true);
    setTimeout(() => {
      setModalOpen(false);
      setEnquirySuccess(false);
      setSelectedProductIds([]);
      setFormData({ name: '', email: '', company: '', message: '' });
    }, 2500);
  };

  const currentCategoryData =
    currentCategoriesData[activeCategory] ||
    Object.values(currentCategoriesData)[0];

  const displayedProducts = currentCategoryData?.products || [];

  return (
    <section className="api-catalog-section" aria-label="API Product Catalog">
      <div className="api-catalog-container">

        {/* Toggle Human and Animal Tabs Pill */}
        <div className="api-portfolio-toggle-wrapper">
          <div className="api-portfolio-toggle" role="group" aria-label="Portfolio Type">
            <button
              type="button"
              className={`portfolio-toggle-btn ${activePortfolio === 'human' ? 'active' : ''}`}
              onClick={() => handleSwitchPortfolio('human')}
            >
              Human API
            </button>
            <button
              type="button"
              className={`portfolio-toggle-btn ${activePortfolio === 'animal' ? 'active' : ''}`}
              onClick={() => handleSwitchPortfolio('animal')}
            >
              Animal API
            </button>
          </div>
        </div>

        {/* Category Tabs Bar */}
        <div className="api-catalog-tabs-container">
          <div className="api-catalog-tabs-scroll" role="tablist">
            {Object.entries(currentCategoriesData).map(([key, category]) => {
              const isActive = activeCategory === key;
              return (
                <button
                  key={key}
                  role="tab"
                  aria-selected={isActive}
                  className={`api-category-tab ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveCategory(key)}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Collapsible 'What do these terms mean?' Box */}
        <div className="api-terms-accordion">
          <button
            type="button"
            className="api-terms-toggle-btn"
            onClick={() => setIsTermsOpen((prev) => !prev)}
            aria-expanded={isTermsOpen}
          >
            <span className={`terms-arrow ${isTermsOpen ? 'open' : ''}`}>▾</span>
            <span className="terms-title">What do these terms mean?</span>
          </button>

          {isTermsOpen && (
            <div className="api-terms-content-box">
              <div className="terms-grid">
                <div className="terms-row">
                  <span className="terms-label">Technology</span>
                  <span className="terms-desc">
                    How the ingredient is made. Synthetic means chemical synthesis.
                  </span>
                </div>
                <div className="terms-row">
                  <span className="terms-label">Status</span>
                  <span className="terms-desc">Available means it can be supplied now.</span>
                </div>
                <div className="terms-row">
                  <span className="terms-label">Filings</span>
                  <span className="terms-desc">
                    Regulatory documents ready to support your approval. Hover a tag for its full name.
                  </span>
                </div>
                <div className="terms-row">
                  <span className="terms-label">CAS</span>
                  <span className="terms-desc">The international ID for the compound. Tap to copy.</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Selection Bar (Shown when 1 or more items are selected) */}
        {selectedProductIds.length > 0 && (
          <div className="api-selected-bar">
            <span>
              <strong>{selectedProductIds.length}</strong> product
              {selectedProductIds.length > 1 ? 's' : ''} selected
            </span>
            <div className="selected-bar-actions">
              <button
                type="button"
                className="selected-clear-btn"
                onClick={() => setSelectedProductIds([])}
              >
                Deselect all
              </button>
              <button
                type="button"
                className="selected-enquire-btn"
                onClick={handleOpenBulkEnquire}
              >
                Enquire for Selected ({selectedProductIds.length})
              </button>
            </div>
          </div>
        )}

        {/* Product Cards Grid */}
        <div className="api-cards-grid">
          {displayedProducts.length > 0 ? (
            displayedProducts.map((product) => {
              const isCopied = copiedCas === product.cas;

              return (
                <div
                  key={product.id}
                  className="api-product-card"
                >
                  {/* Card Header: Title */}
                  <div className="card-top-row">
                    <h3 className="card-product-title">{product.name}</h3>
                  </div>

                  {/* Chemical Structure Diagram & Formula */}
                  <div className="card-structure-container">
                    <img
                      src={`/images/structures/${product.id}.png`}
                      alt={`${product.name} chemical structure`}
                      className="chemical-structure-img"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const fallback = e.currentTarget.parentElement.querySelector('.chemical-structure-fallback');
                        if (fallback) fallback.style.display = 'block';
                      }}
                    />
                    <div className="chemical-structure-fallback" style={{ display: 'none' }}>
                      <ChemicalStructureSvg />
                    </div>
                    {PRODUCT_FORMULAS[product.id] && (
                      <span className="card-formula-badge" title={`Molecular Formula: ${PRODUCT_FORMULAS[product.id]}`}>
                        {formatFormula(PRODUCT_FORMULAS[product.id])}
                      </span>
                    )}
                  </div>

                  {/* Product Metadata List */}
                  <div className="card-metadata-list">
                    {PRODUCT_FORMULAS[product.id] && (
                      <div className="card-meta-row">
                        <span className="meta-key">Formula</span>
                        <span className="meta-value formula-text">{formatFormula(PRODUCT_FORMULAS[product.id])}</span>
                      </div>
                    )}
                    <div className="card-meta-row">
                      <span className="meta-key">Technology</span>
                      <span className="meta-value">{product.technology}</span>
                    </div>

                    <div className="card-meta-row">
                      <span className="meta-key">Form</span>
                      <span className="meta-value">{product.form}</span>
                    </div>

                    <div className="card-meta-row">
                      <span className="meta-key">Status</span>
                      <span className="meta-value status-available">
                        <span className="status-dot" />
                        {product.status}
                      </span>
                    </div>

                    <div className="card-meta-row filings-row">
                      <span className="meta-key">Filings</span>
                      <div className="meta-filings-badges">
                        {product.filings.map((filing) => (
                          <span
                            key={filing}
                            className="filing-badge"
                            title={FILING_DEFINITIONS[filing] || filing}
                          >
                            {filing}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* View Full Details Link */}
                  {product.hasDetails ? (
                    <button
                      type="button"
                      className="card-view-details-link"
                      onClick={() => navigate(`/api-details/${product.slug}`)}
                    >
                      View full details
                    </button>
                  ) : (
                    <div className="card-view-details-placeholder" />
                  )}

                  {/* Bottom Footer: CAS */}
                  <div className="card-footer-row">
                    <div
                      className="card-cas-box"
                      onClick={() => handleCopyCas(product.cas)}
                      title="Click to copy CAS"
                    >
                      <span className="cas-label">CAS</span>
                      <span className="cas-number">
                        {product.cas}
                        {isCopied && <span className="cas-copied-badge">Copied!</span>}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="api-no-results">
              <p>No products available in this category.</p>
            </div>
          )}
        </div>
      </div>

      {/* Modern Enquiry Modal */}
      {modalOpen && (
        <div className="api-enquiry-modal-backdrop" onClick={() => setModalOpen(false)}>
          <div
            className="api-enquiry-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-modal-title"
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
            >
              ✕
            </button>

            {enquirySuccess ? (
              <div className="enquiry-success-view">
                <div className="success-icon-circle">✓</div>
                <h3 className="success-title">Thank You!</h3>
                <p className="success-desc">
                  Your enquiry for{' '}
                  <strong>{modalProducts.map((p) => p.name).join(', ')}</strong> has been
                  received. Our commercial team will get back to you shortly.
                </p>
              </div>
            ) : (
              <>
                <h3 id="enquiry-modal-title" className="modal-title">
                  Enquire About Products
                </h3>
                <p className="modal-subtitle">
                  Selected API{modalProducts.length > 1 ? 's' : ''}:{' '}
                  <strong>{modalProducts.map((p) => p.name).join(', ')}</strong>
                </p>

                <form onSubmit={handleSubmitEnquiry} className="modal-form">
                  <div className="form-group">
                    <label htmlFor="enquiry-name">Full Name *</label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="enquiry-email">Business Email *</label>
                    <input
                      id="enquiry-email"
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="enquiry-company">Company Name</label>
                    <input
                      id="enquiry-company"
                      type="text"
                      placeholder="Pharmaceutical / Healthcare Co."
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="enquiry-message">Requirements / Quantity</label>
                    <textarea
                      id="enquiry-message"
                      rows="3"
                      placeholder="Please specify dosage form, estimated batch quantity, target market..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                    />
                  </div>

                  <button type="submit" className="modal-submit-btn">
                    Submit Enquiry
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default ApiSearchBar;
