import React, { useState, useEffect } from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './Facilities.css';

// Unit 1
import u1Img1 from './assets/Unit-1/u1-5-production-plant.webp';
import u1Img2 from './assets/Unit-1/u1-4-production-building-elevation.webp';
import u1Img3 from './assets/Unit-1/u1-2-entrance.webp';
import u1Img4 from './assets/Unit-1/u1-3-manufacturing-area.webp';
import u1Img5 from './assets/Unit-1/u1-1-clean-room.webp';

// Unit 2
import u2Img1 from './assets/Unit-2/u2-1-viyash-vizag-16th-sep-012.webp';
import u2Img2 from './assets/Unit-2/u2-2-viyash-vizag-16th-sep-037.webp';
import u2Img3 from './assets/Unit-2/u2-3-viyash-vizag-16th-sep-239.webp';
import u2Img4 from './assets/Unit-2/u2-4-viyash-vizag-16th-sep-441.webp';

// Unit 3
import u3Img1 from './assets/unit-3/ViyashScientificUnit3Img1.d1b8756a7dc055245d2b.webp';
import u3Img2 from './assets/unit-3/ViyashScientificUnit3Img2.1946760f346c643b296c.webp';
import u3Img3 from './assets/unit-3/ViyashScientificUnit3Img3.d2399e9a5ec8834f12fc.webp';

// Unit 4
import u4Img1 from './assets/Unit-4/u4-1-symed-viyash-10th-029.webp';
import u4Img2 from './assets/Unit-4/u4-2-symed-viyash-10th-056.webp';
import u4Img3 from './assets/Unit-4/u4-3-symed-viyash-10th-140.webp';
import u4Img4 from './assets/Unit-4/u4-4-symed-viyash-10th-203.webp';

// Unit 5
import u5Img1 from './assets/Unit-5/u5-1-symed-viyash-11h-023.webp';
import u5Img2 from './assets/Unit-5/u5-2-symed-viyash-11h-286.webp';
import u5Img3 from './assets/Unit-5/u5-3-symed-viyash-11h-347.webp';

// Unit 6
import u6Img1 from './assets/unit-6/ViyashScientificUnit6Img1.bc590ff22ee1c753adca.webp';
import u6Img2 from './assets/unit-6/ViyashScientificUnit6Img2.d48c07c7c0345fbfdfd7.webp';
import u6Img3 from './assets/unit-6/ViyashScientificUnit6Img3.1e84697b6cd80c3c7d6d.webp';

// Unit 7
import u7Img1 from './assets/unit-7/ViyashScientificUnit7Img1.d6854e8ae2abf857ef29.webp';
import u7Img2 from './assets/unit-7/ViyashScientificUnit7Img2.ebca8a80d3f6364d5c8e.webp';

// Unit 8
import u8Img1 from './assets/unit-8/ViyashScientificUnit8Img1.31aa0e6570c39900e97e.webp';
import u8Img2 from './assets/unit-8/ViyashScientificUnit8Img2.147ce6a6e917273e07c9.webp';

// Unit 9
import u9Img1 from './assets/unit-9/ViyashScientificUnit9Img1.db258df0cd140be57177.webp';

// Unit 10
import u10Img1 from './assets/unit-10/AliviraVizagImg.fe8cd47c0ad37facb147.webp';

// Unit 11 (Alivira Ambernath)
import u11Img1 from './assets/unit-11/AliviraAmbernathImg.93379480409f0ccc8f1e.webp';

// Formulation Facilities Images
// Spain (Alivira Karizoo)
import spainImg1 from './assets/alivira-spain/alivira-spain-image-1.webp';

// Brazil (Alivira Saúde Animal)
import brazilImg1 from './assets/alivira-brazil/alivira-brazil-image-1.webp';
import brazilImg2 from './assets/alivira-brazil/alivira-brazil-image-2.webp';
import brazilImg3 from './assets/alivira-brazil/alivira-brazil-image-3.webp';

// Turkey (Provet Veteriner)
import turkeyImg1 from './assets/alivira-turkey/alivira-turkey-image-1.webp';
import turkeyImg2 from './assets/alivira-turkey/alivira-turkey-image-2.webp';
import turkeyImg3 from './assets/alivira-turkey/alivira-turkey-image-3.webp';
import turkeyImg4 from './assets/alivira-turkey/alivira-turkey-image-4.webp';

// USA (Appco Pharma)
import appcoImg1 from './assets/appco-us/appco-us-image-1.webp';
import appcoImg2 from './assets/appco-us/appco-us-image-2.webp';
import appcoImg3 from './assets/appco-us/appco-us-image-3.webp';

// Facility data for API Manufacturing - India
const apiFacilities = [
  {
    id: 'unit-1',
    shortName: 'Viyash Unit I',
    capabilitiesSummary: 'API / HP API',
    regulatorySummary: 'USFDA / EU-GMP / PMDA / TGA / KFDA / WHO-GMP',
    title: 'Viyash Scientific Limited, Unit-I, MIDC Taloja',
    location: 'Plot No. 1-A/2 and 1-A/3, M.I.D.C., Taloja Industrial Area, Panvel, Raigad, Maharashtra - 410208, India.',
    points: [
      'Containment facility for in-house manufacturing of high potent (OEB 4/5) and cytotoxic APIs',
      'Capacity: 39 KL'
    ],
    certifications: ['USFDA', 'EU-GMP', 'PMDA', 'TGA', 'MFDS', 'WHO-GMP'],
    layout: 'image-right',
    images: [u1Img1, u1Img2, u1Img3, u1Img4, u1Img5]
  },
  {
    id: 'unit-2',
    shortName: 'Viyash Unit II',
    capabilitiesSummary: 'API / HP API',
    regulatorySummary: 'USFDA / EU-GMP / WHO-GMP / ANVISA',
    title: 'Viyash Scientific Limited, Unit-II, Visakhapatnam',
    location: 'Plot No. 38, Sy. No. 1, 3, 9 & 28, Thenam Village, Parawada Mandal, Visakhapatnam - 531019, AP, India.',
    points: [
      'Containment facility for in-house manufacturing of cytotoxic APIs',
      'Capacity: 290 KL'
    ],
    certifications: ['USFDA', 'EU-GMP', 'WHO-GMP', 'ANVISA'],
    layout: 'image-right',
    images: [u2Img1, u2Img2, u2Img3, u2Img4]
  },
  {
    id: 'unit-3',
    shortName: 'Viyash Unit III',
    capabilitiesSummary: 'API',
    regulatorySummary: 'USFDA / EU-GMP / WHO-GMP / KFDA / ANVISA',
    title: 'Viyash Scientific Limited, Unit-III, Sangareddy',
    location: 'Sy. No. 353, 354 & 374, Domadugu (Village), Gummadidala (Mandal), Sangareddy (Dist.) - 502313, Telangana State, India.',
    points: [
      'Operates in accordance with cGMP',
      'Capacity: 80 KL'
    ],
    certifications: ['USFDA', 'EU-GMP', 'MFDS', 'WHO - GENEVA', 'WHO-GMP'],
    layout: 'image-right',
    images: [u3Img1, u3Img2, u3Img3]
  },
  {
    id: 'unit-4',
    shortName: 'Viyash Unit IV',
    capabilitiesSummary: 'API',
    regulatorySummary: 'USFDA / EU-GMP / WHO-GMP',
    title: 'Viyash Scientific Limited, Unit-IV, Nalgonda',
    location: 'Sy. No.: 163, 163/A, 164/A, Pittampally (Village), Chityala (Mandal), Nalgonda (Dist.) - 508114, Telangana State, India.',
    points: [
      'Expertise in Grignard, Acid Derivatives carbonylation, Iron Complex reactions, Reduction reactions in Catalytic Media, Cynation reactions and Enzymatic Resolution reactions',
      'Capacity: 314 KL'
    ],
    certifications: ['USFDA', 'EU-GMP', 'WHO-GMP'],
    layout: 'image-right',
    images: [u4Img1, u4Img2, u4Img3, u4Img4]
  },
  {
    id: 'unit-5',
    shortName: 'Viyash Unit V',
    capabilitiesSummary: 'API',
    regulatorySummary: 'USFDA / COFEPRIS / EU-GMP / KFDA / ANVISA',
    title: 'Viyash Scientific Limited, Unit-V, Jeedimetla',
    location: 'Plot No. : 25/B, Phase-R, IDA, Jeedimetla (V), Quthbullapur (M), Medchal-Malkajgiri district-500055, Telangana state, INDIA. Telephone: +91-40-23191237',
    points: [
      'Expertise in Polymorphic forms',
      'Capacity: 137 KL'
    ],
    certifications: ['USFDA', 'EU-GMP', 'ANVISA', 'MFDS', 'COFEPRIS', 'WHO - GENEVA', 'WHO-GMP'],
    layout: 'image-right',
    images: [u5Img1, u5Img2, u5Img3]
  },
  {
    id: 'unit-6',
    shortName: 'Viyash Unit VI',
    capabilitiesSummary: 'API + Advanced Intermediates',
    regulatorySummary: 'USFDA for Advanced Intermediates / ANVISA for API / WHO-GMP',
    title: 'Viyash Scientific Limited, Unit-VI, Choutuppal',
    location: 'Sy. No. 744, 749, 750, 751, 752 & 753, Mandollagudem Village, Choutuppal Mandal, Yadadri Dist-508 252, Telangana, INDIA. Telephone: +91-40-23635097',
    points: [
      'Expertise in Nitration reactions, Reduction reactions in Catalytic Media',
      'Capacity: 490 KL'
    ],
    certifications: ['USFDA', 'ANVISA', 'WHO-GMP'],
    layout: 'image-right',
    images: [u6Img1, u6Img2, u6Img3]
  },
  {
    id: 'unit-7',
    shortName: 'Viyash Unit VII',
    capabilitiesSummary: 'Advanced Intermediates',
    regulatorySummary: 'USFDA',
    title: 'Viyash Scientific Limited, Unit-VII, Choutuppal',
    location: 'Sy. No. 501, 506, 507, Koyalgudem Village, Choutuppal, Yadadri Bhuvanagiri (Dist.) - 508252 Telangana State, India.',
    points: [
      'Expertise in Bromination, Cyanidation, Chlorination, Condensation, Hydrogenation, Reduction, Acetylation, Esterification, Hydrolysis and Friedel-Crafts Reactions',
      'Capacity: 412 KL'
    ],
    certifications: ['USFDA'],
    layout: 'image-right',
    images: [u7Img1, u7Img2]
  },
  {
    id: 'unit-8',
    shortName: 'Viyash Unit VIII',
    capabilitiesSummary: 'Advanced Intermediates',
    regulatorySummary: 'USFDA',
    title: 'Viyash Scientific Limited, Unit-VIII, Bollaram',
    location: 'Plot No 3, 4 & 5, First Cross, IDA Bollaram Annich Industrial Estate, Bollaram, Medak - 502325, Telangana State, India.',
    points: [
      'Expertise in Grignard, Coupling, Bromination, Hydrolysis, Reduction, Chlorination, Condensation, Acetylation, Friedel-Crafts, Decarboxylation, Demethylation and Oxidation Reactions.',
      'Capacity: 265 KL'
    ],
    certifications: ['USFDA'],
    layout: 'image-right',
    images: [u8Img1, u8Img2]
  },
  {
    id: 'unit-9',
    shortName: 'Viyash Unit IX (AH)',
    capabilitiesSummary: 'API',
    regulatorySummary: 'EU-GMP / COFEPRIS Mexico',
    title: 'Viyash Scientific Limited, Unit-IX, Mahad',
    location: '4P2R+JH5, Mahad, Raigad, Maharashtra 402302, India',
    points: [
      'API facility with reactor capacity of 80KL with 2 cleanrooms',
      'Certifications: ISO14001 and ISO45001 Audited and approved by top 10 vet MNCs for GMP and EHS',
      'Capacity: 80 KL'
    ],
    certifications: ['EU GMP', 'COFEPRIS Mexico'],
    layout: 'image-right',
    images: [u9Img1]
  },
  {
    id: 'unit-10',
    shortName: 'Alivira (AH)',
    capabilitiesSummary: 'API',
    regulatorySummary: 'USFDA / WHO-Geneva',
    title: 'Alivira Vizag',
    location: 'Plot No.104-108, 112, 113, JNPC, Special Economic Zone, Parawada Mandal, Visakhapatnam, Andhra Pradesh, 531019, India',
    points: [
      'API facility with reactor capacity of 290 KL with 10 cleanrooms',
      'Capacity: 290 KL',
      'Audited and approved by top 10 veterinary MNCs for GMP and EHS'
    ],
    certifications: ['USFDA', 'EU GMP', 'WHO-Geneva'],
    layout: 'image-right',
    images: [u10Img1]
  }
];

// Facility data for Formulation Facilities
const formulationFacilities = [
  {
    id: 'form-1',
    shortName: 'Alivira Ambernath',
    capabilitiesSummary: 'Sterile granules, oral solutions/suspensions',
    regulatorySummary: 'cGMP / India / Uganda / Ethiopia / Kenya',
    title: 'Alivira Ambernath',
    location: 'A 68, MIDC Rd, Anand Nagar, MIDC Area, Ambernath, Maharashtra 421506, India',
    points: [
      'Capabilities: Sterile granules',
      'Dosage forms: Oral solutions/suspensions, powders, and premixes',
      'Capacity: 80 KL'
    ],
    certifications: ['cGMP', 'India', 'Uganda', 'Ethiopia', 'Kenya'],
    layout: 'image-right',
    images: [u11Img1]
  },
  {
    id: 'form-2',
    shortName: 'Alivira Karizoo (Spain)',
    capabilitiesSummary: 'Beta-lactam powder block & nutritional line',
    regulatorySummary: 'EU-GMP',
    title: 'Alivira Laboratorios Karizoo',
    location: 'Carrer de les Boriges Blanques, 21-25, 08140, Barcelona, Spain',
    points: [
      'Capabilities: Dedicated beta-lactam powder block & nutritional line',
      'Dosage forms: Oral solutions/suspensions, powders and premixes'
    ],
    certifications: ['EU-GMP'],
    layout: 'image-right',
    images: [spainImg1]
  },
  {
    id: 'form-3',
    shortName: 'Alivira Saúde Animal (Brazil)',
    capabilitiesSummary: 'Macrolides, quinolones, lincosamides',
    regulatorySummary: 'MAPA',
    title: 'Alivira Saúde Animal',
    location: 'R Queiroz, Jr - Rua João Baptista de Queiroz Júnior, 447 - Jardim Myrian Moreira da Costa, Campinas - SP, 13098-415, Brazil',
    points: [
      'Capabilities: Dedicated on macrolides, quinolones, lincosamides, anti-inflammatory NSAIDs & additives and nutritional supplements',
      'Dosage forms: Powders, premixes, solutions, suspensions, paste, tablets'
    ],
    certifications: ['MAPA'],
    layout: 'image-right',
    images: [brazilImg1, brazilImg2, brazilImg3]
  },
  {
    id: 'form-4',
    shortName: 'Provet Veteriner (Turkey)',
    capabilitiesSummary: 'Beta-lactam block, Hormones',
    regulatorySummary: 'EU-GMP / Turkish GMP',
    title: 'Provet Veteriner Ürünleri - Ankara Şube',
    location: 'Çekirdeksiz Polatlı Organize Sanayi Sitesi 210 Cad, Çekirdeksiz OSB, No:7, 06900 Polatlı/Ankara, Türkiye',
    points: [
      'Capabilities: Beta-lactam block, Hormones',
      'Dosage forms: Sterile suspensions & Injectable, dry powder, aerosols, intramammaries, pour-on/spot-on, oral solutions/suspensions'
    ],
    certifications: ['EU-GMP', 'Turkish GMP'],
    layout: 'image-right',
    images: [turkeyImg1, turkeyImg2, turkeyImg3, turkeyImg4]
  },
  {
    id: 'form-5',
    shortName: 'Appco Pharma (USA)',
    capabilitiesSummary: 'OSD / Solid Orals & Complex Chemistry',
    regulatorySummary: 'USFDA',
    title: 'Appco Pharma LLC',
    location: '262 Old New Brunswick Road, Suite N, Piscataway, NJ 08854, Telephone: (732) 271 8300, (732) 469 1000',
    points: [
      'Expertise in Grignard, Acid Derivatives carbonylation, Iron Complex reactions, Reduction reactions in Catalytic Media, Cynation reactions and Enzymatic Resolution reactions'
    ],
    certifications: ['USFDA'],
    layout: 'image-right',
    images: [appcoImg1, appcoImg2, appcoImg3]
  },
  {
    id: 'form-6',
    shortName: 'Minas Gerais (Brazil)',
    capabilitiesSummary: 'Premixes, tablets, pastes, suspensions',
    regulatorySummary: 'MAPA',
    title: 'Minas Gerais, Brazil',
    location: 'Avenida Espanha, 1025, Anexo 1035, Tibery, Uberlândia - MG, CEP 38405-048, Brazil',
    points: [
      'Dosage forms: Premixes, tablets, pastes, suspensions and solutions.'
    ],
    certifications: ['MAPA-Ministry of Agriculture, Livestock and Supply'],
    layout: 'image-right',
    images: []
  }
];

// Facility Card component used inside the Pop-up Modal (matches second reference image)
const FacilityDetailCard = ({ facility }) => {
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  const hasImages = Boolean(facility.images && facility.images.length > 0);
  const images = hasImages ? facility.images : [];

  const handlePrev = (e) => {
    e.stopPropagation();
    setActiveImgIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setActiveImgIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className={`facility-popup-card ${!hasImages ? 'no-gallery' : ''}`}>
      {/* Left Column: Details */}
      <div className="facility-popup-content">
        <h3 className="facility-popup-title">{facility.title}</h3>

        {/* Location Pin */}
        <div className="facility-popup-location">
          <svg
            className="facility-popup-pin-icon"
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="16"
            viewBox="0 0 9 11"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M8.5 4.5C8.5 6.9965 5.7305 9.5965 4.8005 10.3995C4.71386 10.4646 4.6084 10.4999 4.5 10.4999C4.3916 10.4999 4.28614 10.4646 4.1995 10.3995C3.2695 9.5965 0.5 6.9965 0.5 4.5C0.5 3.43913 0.921427 2.42172 1.67157 1.67157C2.42172 0.921427 3.43913 0.5 4.5 0.5C5.56087 0.5 6.57828 0.921427 7.32843 1.67157C8.07857 2.42172 8.5 3.43913 8.5 4.5Z"
              stroke="#64748B"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M4.5 6C5.32843 6 6 5.32843 6 4.5C6 3.67157 5.32843 3 4.5 3C3.67157 3 3 3.67157 3 4.5C3 5.32843 3.67157 6 4.5 6Z"
              stroke="#64748B"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{facility.location}</span>
        </div>

        {/* Bullet Points */}
        <ul className="facility-popup-points">
          {facility.points.map((point, idx) => (
            <li key={idx} className="facility-popup-point-item">
              <span className="facility-popup-bullet-dot" aria-hidden="true">•</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {/* Certified By Badges */}
        {facility.certifications && facility.certifications.length > 0 && (
          <div className="facility-popup-cert-block">
            <span className="facility-popup-cert-label">CERTIFIED BY</span>
            <div className="facility-popup-chips">
              {facility.certifications.map((cert, idx) => (
                <span key={idx} className="facility-popup-chip">
                  {cert}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right Column: Image Gallery (only shown if images exist) */}
      {hasImages && (
        <div className="facility-popup-gallery">
          <div
            className="facility-popup-main-image"
            style={{ backgroundImage: `url(${images[activeImgIndex]})` }}
          >
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  className="gallery-arrow-btn prev"
                  onClick={handlePrev}
                  aria-label="Previous image"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="gallery-arrow-btn next"
                  onClick={handleNext}
                  aria-label="Next image"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </>
            )}
          </div>

          {/* Thumbnail Strip */}
          {images.length > 1 && (
            <div className="facility-popup-thumbnails">
              {images.map((img, idx) => (
                <div
                  key={idx}
                  className={`facility-popup-thumb ${idx === activeImgIndex ? 'active' : ''}`}
                  style={{ backgroundImage: `url(${img})` }}
                  onClick={() => setActiveImgIndex(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setActiveImgIndex(idx);
                  }}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// Reusable Facility Table Component
const FacilityTable = ({ title, badgeText, badgeClass, facilities, onSelectFacility }) => {
  return (
    <div className="facility-table-card">
      {/* Category Header Banner */}
      <div className={`facility-table-banner ${badgeClass || ''}`}>
        <span className="facility-table-banner-title">{badgeText}</span>
        <span className="facility-table-count">({facilities.length} Sites)</span>
      </div>

      {/* Table */}
      <div className="facility-table-responsive">
        <table className="facility-table">
          <thead>
            <tr>
              <th className="col-site">Site</th>
              <th className="col-capabilities">Capabilities</th>
              <th className="col-regulatory">Regulatory Approvals</th>
              <th className="col-action" aria-label="Action"></th>
            </tr>
          </thead>
          <tbody>
            {facilities.map((fac) => (
              <tr
                key={fac.id}
                className="facility-table-row"
                onClick={() => onSelectFacility(fac)}
                tabIndex={0}
                role="button"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') onSelectFacility(fac);
                }}
                title={`Click to view details of ${fac.title}`}
              >
                <td className="col-site">
                  <div className="site-name-wrapper">
                    <span className="site-name-text">{fac.shortName}</span>
                    <span className="mobile-view-chip" aria-hidden="true">
                      View details →
                    </span>
                  </div>
                </td>
                <td className="col-capabilities">
                  <span className="mobile-col-label">Capabilities</span>
                  <span className="capabilities-text">{fac.capabilitiesSummary}</span>
                </td>
                <td className="col-regulatory">
                  <span className="mobile-col-label">Regulatory Approvals</span>
                  <span className="regulatory-text">{fac.regulatorySummary}</span>
                </td>
                <td className="col-action">
                  <span className="view-detail-btn" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const Facilities = () => {
  const [selectedFacility, setSelectedFacility] = useState(null);

  // Close modal on Escape key press and prevent background scrolling
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedFacility(null);
      }
    };

    if (selectedFacility) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedFacility]);

  return (
    <section className="facilities-section" id="facilities-section">
      <div className="facilities-container">
        {/* Section Heading */}
        <SecHeading
          title="Our Facilities"
          description="Built for Scale, Trusted for Quality"
          align="center"
          descAlign="center"
          className="facilities-sec-heading"
        />

        {/* Clear Instructions Hint */}
        <div className="facilities-click-hint">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
          <span>Click any facility in the tables below to view complete site details, capacity, and facility photos</span>
        </div>

        {/* Two Tables Side-by-Side: API Manufacturing (Left) & Formulation Facilities (Right) */}
        <div className="facilities-tables-layout">
          {/* Left Side: API Manufacturing - India */}
          <div className="facilities-table-col">
            <FacilityTable
              badgeText="API MANUFACTURING - INDIA"
              badgeClass="api-banner"
              facilities={apiFacilities}
              onSelectFacility={setSelectedFacility}
            />
          </div>

          {/* Right Side: Formulation Facilities */}
          <div className="facilities-table-col">
            <FacilityTable
              badgeText="FORMULATION FACILITIES"
              badgeClass="formulation-banner"
              facilities={formulationFacilities}
              onSelectFacility={setSelectedFacility}
            />
          </div>
        </div>

        {/* Pop-up View (Modal) for the Selected Facility Card */}
        {selectedFacility && (
          <div
            className="facility-modal-overlay"
            onClick={() => setSelectedFacility(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="facility-modal-heading"
          >
            <div
              className="facility-modal-dialog"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                type="button"
                className="facility-modal-close-btn"
                onClick={() => setSelectedFacility(null)}
                aria-label="Close details"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>

              {/* Exact Card Content as shown in second image */}
              <FacilityDetailCard facility={selectedFacility} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Facilities;
