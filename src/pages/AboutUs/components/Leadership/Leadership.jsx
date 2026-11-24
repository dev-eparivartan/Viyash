import React, { useState } from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './Leadership.css';

/* ── Board of Directors images ─────────────────────────────────────────── */
import imgKamal    from './assets/directors/kamal.webp';
import imgHaribabu from './assets/directors/haribabu.svg';
import imgRajaram  from './assets/leadership/rajaram.webp';
import imgSrinivasD from './assets/directors/executiveD.webp';
import imgAnuj     from './assets/directors/anuj.webp';
import imgMilind   from './assets/directors/milind.svg';
import imgRevati   from './assets/directors/revathi.webp';
import imgAmitJain from './assets/directors/amit.webp';
import imgAbhiroop from './assets/directors/abhiroop.webp';

/* ── Leadership Team images ─────────────────────────────────────────────── */
import imgHaribabuL  from './assets/leadership/haribabu.svg';
import imgRajaramL   from './assets/leadership/rajaram.webp';
import imgRamakant   from './assets/leadership/ramakant.webp';
import imgSrinivas   from './assets/leadership/srinivas.webp';
import imgAttanti    from './assets/leadership/attanti.webp';
import imgBNSrinivas from './assets/leadership/bnsrinivas.webp';
import imgAlexis     from './assets/leadership/alexis.webp';
import imgRamon      from './assets/leadership/ramon.webp';
import imgSamson     from './assets/leadership/samson.webp';
import imgMallikharjuna from './assets/leadership/mallikharjuna.webp';
import imgPankajLohan   from './assets/leadership/pankaj-lohan.webp';
import imgPeddanna    from './assets/leadership/peddanna.webp';
import imgPlaceholder from './assets/leadership/placeholder.svg';

/* ── Arrow icon SVG ─────────────────────────────────────────────────────── */
const ArrowIcon = () => (
  <svg
    className="profile-card-arrow"
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="14"
    viewBox="0 0 16 14"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M8.98278 1L14.9687 7L8.98278 13M14.9687 7L1.00149 7"
      stroke="black"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* ── Data ────────────────────────────────────────────────────────────────── */
const DIRECTORS = [
  {
    id: 1,
    name: 'Dr. Kamal Sharma',
    position: 'Chairman & Independent Director',
    img: imgKamal,
    bio: 'Dr. Kamal Sharma has over 48 years of professional experience in executive positions in the Chemical and Pharmaceutical industries and has essayed a wide variety of roles in operations, corporate development and executive management. As the Managing Director of Lupin for a decade between 2003-13, he was instrumental in Lupin achieving leadership position in key markets and businesses, transforming it into one of the largest and fastest growing pharmaceutical companies globally. Previously, he also served as President & Chief Executive of the Life Sciences and speciality group and Member of the Management Board at RPG Enterprises. Mr. Sharma received a Bachelors Degree in Chemical Engineering from IIT Kanpur, a post graduate diploma in Industrial Management from Jamnalal Bajaj Institute of Management Studies and a PhD in Economics from IIT, Mumbai. He has also attended Advanced Management Program (AMP) at Harvard Business School, Boston.',
  },
  {
    id: 2,
    name: 'Dr. Haribabu Bodepudi',
    position: 'Managing Director & Group CEO',
    img: imgHaribabu,
    bio: 'Dr. Haribabu holds a PhD in Organic Chemistry and has over 30 years of experience in the global pharmaceutical industry. He has held various leadership roles in multinational companies and has extensive expertise in pharmaceutical development, regulatory strategy, global supply chain management, and commercial operations. His strategic leadership has fostered innovation, operational excellence, and expansion into global markets.',
  },
  {
    id: 3,
    name: 'Mr. Rajaram Narayanan',
    position: 'Executive Director and CEO – Animal Health',
    img: imgRajaram,
    bio: 'With over 25 years of experience, Mr. Narayanan has a strong track record of leading revenue and profitability growth across multiple industries including pharmaceuticals. He joins from Sanofi India Limited, where he was the Managing Director and Country Chair for India. At Sanofi, he led the strategic reorientation of its India business operations, resulting in accelerated growth in key therapies and significant transformation of Sanofi’s market operations. Before this, he was Chief Marketing Officer at Airtel, India’s leading telecommunications company. Mr. Narayanan started his career at Hindustan Unilever Ltd., where he held various leadership roles in India and other Asian markets for over 18 years, building and managing many iconic consumer brands.',
  },
  {
    id: 4,
    name: 'Mr. Srinivas Vasireddy',
    position: 'Executive Director',
    img: imgSrinivasD,
    bio: 'Mr. Srinivas Vasireddy brings 37 years of extensive experience across all facets of API operations. His expertise spans Manufacturing, PPIC, Third-Party Manufacturing, and driving improvements in Quality, Compliance, and EHS standards. Prior to joining the Company, he served as Head of API (Special Projects) at Mylan Laboratories, where he played a key role in managing critical projects and ensuring operational excellence. His career reflects a strong focus on optimizing processes, enhancing compliance, and delivering sustainable improvements across API operations. He holds a B.Sc. degree from Nagarjuna University.',
  },
  {
    id: 5,
    name: 'Mr. Anuj Poddar',
    position: 'Non-Executive Director',
    img: imgAnuj,
    bio: 'Anuj Poddar is a Managing Director and Asia Co-Head of Global Portfolio Solutions at Carlyle, the leading global investment firm with USD 465 billion of assets under management. In his role, Mr. Poddar works closely with Carlyle Asia’s investment advisory teams to oversee value creation strategies and to help drive transformational change and performance with portfolio companies, focusing on India, Australia and South-East Asia. Prior to this, he was the Managing Director and Chief Executive Officer of Bajaj Electricals, India’s leading Consumer Products and Lighting Solutions company. Anuj is a rank-holding Chartered Accountant and lives in Mumbai, India.',
  },
  {
    id: 6,
    name: 'Mr. Milind Sarwate',
    position: 'Independent Director',
    img: imgMilind,
    bio: 'Milind Sarwate is the Founder & CEO of Increate Value Advisors LLP. Milind set up Increate in 2015 as his second career as an entrepreneur, to help organizations & individuals discover, develop & deliver business & social value. He contributes as Advisor, Mentor, Board Member, or Investor, leveraging his 37-year experience including long stints in Marico & Godrej. He has been awarded ICAI CFO Award (2011), CNBC TV-18 CFO Award (2012) & CFO India Hall of Fame induction (2013). Milind is a Chartered Accountant, Cost Accountant, Company Secretary and Commerce Graduate. He is a CII-Fulbright Fellow (Carnegie Mellon University, USA).',
  },
  {
    id: 7,
    name: 'Ms. Revati Kasture',
    position: 'Independent Director',
    img: imgRevati,
    bio: 'Revati Kasture has over two decades of experience in ratings and research. She is currently the Executive Director of Care Ratings Limited and CEO of CareEdge Global IFSC Limited (CGIL), a wholly owned subsidiary of Care Ratings. Prior to this she was heading the Criteria and Policy Department at CARE Ratings which entailed development of rating criteria, policy and rating models, process improvements as well as interacting with regulators.',
  },
  {
    id: 8,
    name: 'Mr. Amit Jain',
    position: 'Non-Executive Director',
    img: imgAmitJain,
    bio: 'Mr. Amit Jain is a Partner and Head of Carlyle India Advisors, where he oversees Carlyle’s India operations and private equity team, and leads local investment and portfolio company activities across the technology, consumer, advanced manufacturing and industrial sectors. Mr. Jain joined Carlyle in 2021 after 10 years at Blackstone in India where he last served as Senior Managing Director in its Private Equity Group. He holds an MBA from the Indian School of Business, Hyderabad and a Bachelor of Technology in Mechanical Engineering from IIT Kharagpur.',
  },
  {
    id: 9,
    name: 'Mr. Abhiroop Jayanthi',
    position: 'Non-Executive Director',
    img: imgAbhiroop,
    bio: 'Mr. Abhiroop Jayanthi is a Managing Director and member of the Asia Private Equity team at Carlyle. In his role he advises on investments in India with a focus on healthcare and life sciences, advanced manufacturing, and industrial sectors. Prior to joining Carlyle, he was a Managing Director at Bain Capital. Mr. Jayanthi holds an MBA from the Wharton Business School, where he was a Palmer Scholar, and an undergraduate degree in Industrial Engineering from IIT Delhi, where he was awarded the Director’s Gold Medal.',
  },
];

const LEADERSHIP = [
  {
    id: 1,
    name: 'Dr. Haribabu Bodepudi',
    position: 'Managing Director & Group CEO',
    img: imgHaribabuL,
    bio: 'Dr. Haribabu holds a PhD in Organic Chemistry and has over 30 years of experience in the global pharmaceutical industry. He has held various leadership roles in multinational companies and has extensive expertise in pharmaceutical development, regulatory strategy, global supply chain management, and commercial operations. His strategic leadership has fostered innovation, operational excellence, and expansion into global markets.',
  },
  {
    id: 2,
    name: 'Mr. Rajaram Narayanan',
    position: 'Executive Director and CEO – Animal Health',
    img: imgRajaramL,
    bio: 'With over 25 years of experience, Mr. Narayanan has a strong track record of leading revenue and profitability growth across multiple industries including pharmaceuticals. He joins from Sanofi India Limited, where he was the Managing Director and Country Chair for India. At Sanofi, he led the strategic reorientation of its India business operations, resulting in accelerated growth in key therapies and significant transformation of Sanofi\'s market operations. Before this, he was Chief Marketing Officer at Airtel, India\'s leading telecommunications company. Mr. Narayanan started his career at Hindustan Unilever Ltd., where he held various leadership roles in India and other Asian markets for over 18 years, building and managing many iconic consumer brands. Mr. Narayanan holds a Degree of BE (Hons)-Electrical & Electronics from Birla Institute of Technology and Science, Pilani, and MBA from Indian Institute of Foreign Trade, New Delhi. He has completed the Advanced Management Program from Harvard Business School, USA.',
  },
  {
    id: 3,
    name: 'Mr. Ramakant Singani',
    position: 'Chief Financial Officer',
    img: imgRamakant,
    bio: '~27 years of experience across all aspects of finance including Budgeting, MIS, ERP implementation and cost management. Prior to Viyash, was Head of GMO Finance for Dr. Reddy\'s.',
  },
  {
    id: 4,
    name: 'Mr. Vasireddy Srinivas',
    position: 'SVP & Head - API Operations',
    img: imgSrinivas,
    bio: 'Mr. Srinivas Vasireddy brings 37 years of extensive experience across all facets of API operations. His expertise spans Manufacturing, PPIC, Third-Party Manufacturing, and driving improvements in Quality, Compliance, and EHS standards. Prior to joining the Company, he served as Head of API (Special Projects) at Mylan Laboratories, where he played a key role in managing critical projects and ensuring operational excellence. His career reflects a strong focus on optimizing processes, enhancing compliance, and delivering sustainable improvements across API operations. He holds a B.Sc. degree from Nagarjuna University.',
  },
  {
    id: 5,
    name: 'Mr. Attanti V. V. Srinivasarao',
    position: 'SVP & Head - API R&D',
    img: imgAttanti,
    bio: 'Mr. Attanti V. V. Srinivasarao holds a Master\'s degree in Organic Chemistry and brings over 33 years of experience spanning all aspects of chemical research and development. Prior to joining Viyash in 2020, he served as Associate Vice President – R&D at Mylan Laboratories Ltd and Torrent Pharmaceuticals Ltd. At Viyash, he is responsible for overall API R&D activities.',
  },
  {
    id: 6,
    name: 'Mr. B. N. Srinivasa Rao',
    position: 'Vice President – Quality & Regulatory Affairs',
    img: imgBNSrinivas,
    bio: 'Mr. B. N. Srinivasa Rao is a Postgraduate in Chemistry and has over 26 years of extensive experience in the pharmaceutical industry, specializing in Quality Assurance, Quality Systems, Regulatory Affairs, and Global Compliance for Active Pharmaceutical Ingredients (APIs). Throughout his career, he has successfully led quality and regulatory functions across internationally regulated markets, including the USFDA, EMA, EDQM, WHO, PMDA, Health Canada, TGA, ANVISA, and other global regulatory authorities.',
  },
  {
    id: 7,
    name: 'Mr. Alexis Goux',
    position: 'Head - Global Formulations',
    img: imgAlexis,
    bio: 'Alexis Goux has conducted most of his career in the Animal Health Industry in International Groups like Ceva Santé Animal and Virbac with large experience in Asia, Latam and Europe both at local and corporate level. He now acts as Chief Operation Director for the International Zone of ALIVIRA, contributing to the growth and transformation of ALIVIRA into one of the fastest growing companies in the AH sector.',
  },
  {
    id: 8,
    name: 'Mr. Peddanna Gumudavelli',
    position: 'Chief Operating Officer, Human Health',
    img: imgPeddanna,
    bio: 'Peddanna has been associated with Appco for over 12 years. Before taking on the COO role in 2025, he led Quality Assurance and Regulatory Affairs for more than a decade, building the site’s quality systems and US FDA regulatory track record.\n\nHe has more than 38 years of experience in the pharmaceutical industry, spanning formulation development, quality, regulatory compliance and operations. Before Appco, he held senior roles at Cispharma, Ohm Laboratories, MPI Pharma and AstraZeneca, India.\n\nPeddanna holds a Master’s degree in Pharmaceutics from the University College of Pharmaceutical Sciences, Kakatiya University.'
  },
  {
    id: 9,
    name: 'Dr. Mallikharjuna Rao Nagineni',
    position: 'Head, Human Resources',
    img: imgMallikharjuna,
    bio: 'Dr. Mallikharjuna brings over 30 years of rich experience in strategic human resource management, industrial relations, organizational development, talent management, employee engagement, business partnering, reward and recognition, Legal and HR technology. He has held leadership positions with reputed organizations, including Mylan Laboratories, Mahindra & Mahindra, Kewalram Chanrai Group, and Biological E. Limited.\n\nHe has extensive experience in HR transformation, mergers and acquisitions, workforce integration, organizational restructuring, and people strategy across domestic and international operations.'
  },
  // {Filings
  //   id: 10,
  //   name: 'Dr. Pankaj Lohan',
  //   position: 'Business Head, Animal Health - India',
  //   img: imgPankajLohan,
  //   bio: 'Dr. Pankaj Lohan has over 27 years of experience in animal health and pet food industry, with leadership roles across leading multinationals like Zoetis, MARS, RANBAXY across the poultry, cattle, companion animal pharma & vaccine businesses including Pet food. He is a trained Veterinary graduate from Veterinary College, Mhow and an alumnus of ICFAI Business School.'
  // },
  // {
  //   id: 11,
  //   name: 'Mr. Ramon Vila',
  //   position: 'Europe Operations',
  //   img: imgRamon,
  //   bio: 'Ramon Vila Viña is an economist with over three decades of experience in the Animal Health industry. He developed his career within the family-owned company Karizoo, where he led its growth and strategic evolution. In 2016, following the acquisition of a majority stake by Alivira, he continued to play a key role in driving the company\'s expansion and transformation.',
  // },
  // {
  //   id: 12,
  //   name: 'Dr. Samson Ponselvan',
  //   position: 'Head – EHS',
  //   img: imgSamson,
  //   bio: 'Dr. Samson Ponselvan JK is a distinguished ESG and EHS leader with over 30 years of global experience driving sustainability, risk governance, and operational excellence across the pharmaceutical and industrial sectors. He currently serves as Head of EHS & ESG at Viyash Scientific Limited, where he leads Corporate EHS and ESG strategy, enabling sustainable growth, and EHS risk management. Prior to this, he was Regional EHS Head – Asia at Teva API (TAPI), where he led regional EHS transformation and global EHS excellence initiatives. Dr. Samson holds a Ph.D. in Environmental Sciences and an Executive MBA from NMIMS, complemented by global certifications in Industrial Hygiene, HAZOP and ISO systems. He has held leadership roles with leading organizations including Teva, Dr. Reddy\'s, Hetero, Solara / Shasun Pharmaceuticals, Matrix / Medicorp Technologies, DNV, and Nalco ACS.',
  // },
];


/* ── Helper to extract initials (stripping titles like Dr./Mr.) ─────────── */
const getInitials = (fullName = '') => {
  const clean = fullName.replace(/^(Dr\.|Mr\.|Mrs\.|Ms\.|Prof\.)\s+/i, '').trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '';
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

/* ── Profile Card ────────────────────────────────────────────────────────── */
const ProfileCard = ({ name, position, img, onClick }) => (
  <article
    className="profile-card"
    onClick={onClick}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onClick()}
    aria-label={`View profile of ${name}`}
  >
    <div className="profile-card-inner">
      {/* Profile photo */}
      <div className="profile-card-img-wrap">
        {img ? (
          <img src={img} alt={name} className="profile-card-img" />
        ) : (
          <div className="profile-card-img-placeholder" aria-label={name}>
            <span className="profile-card-initials">
              {getInitials(name)}
            </span>
          </div>
        )}
      </div>

      {/* Text */}
      <div className="profile-card-text">
        <p className="profile-card-name">{name}</p>
        <p className="profile-card-position">{position}</p>
      </div>
    </div>

    {/* Arrow */}
    <span className="profile-card-arrow-wrap">
      <ArrowIcon />
    </span>
  </article>
);

/* ── Profile Modal ────────────────────────────────────────────────────────── */
const ProfileModal = ({ person, onClose }) => {
  const { name, position, img, bio } = person;

  React.useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div className="pmodal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={`Profile of ${name}`}>
      <div className="pmodal-card" onClick={(e) => e.stopPropagation()}>

        {/* Close button */}
        <button className="pmodal-close" onClick={onClose} aria-label="Close">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>

        {/* Header */}
        <div className="pmodal-header">
          <div className="pmodal-img-wrap">
            {img ? (
              <img src={img} alt={name} className="pmodal-img" />
            ) : (
              <div className="pmodal-img-placeholder">
                <span>{getInitials(name)}</span>
              </div>
            )}
          </div>
          <div className="pmodal-header-text">
            <h3 className="pmodal-name">{name}</h3>
            <p className="pmodal-position">{position}</p>
          </div>
        </div>

        <div className="pmodal-divider" />

        {/* Bio */}
        <p className="pmodal-bio">
          {bio || 'Profile information coming soon.'}
        </p>
      </div>
    </div>
  );
};

/* ── Leadership Component ────────────────────────────────────────────────── */
const Leadership = () => {
  const [activeTab, setActiveTab] = useState('bod');
  const [selectedPerson, setSelectedPerson] = useState(null);

  const people = activeTab === 'bod' ? DIRECTORS : LEADERSHIP;

  return (
    <section className="leadership-section" id="leadership-section" aria-label="Leadership & Management">
      <div className="leadership-structure">
        {/* Section Heading */}
        <SecHeading
          title="Leadership & Management"
          description="Experienced leaders driving our success"
          descAlign="center"
        />

        {/* Tab Bar */}
        <div className="leadership-tabbar" role="tablist" aria-label="Leadership sections">
          <button
            className={`leadership-tab ${activeTab === 'bod' ? 'leadership-tab--active' : ''}`}
            role="tab"
            aria-selected={activeTab === 'bod'}
            onClick={() => setActiveTab('bod')}
            id="tab-bod"
          >
            Board of Directors
          </button>
          <button
            className={`leadership-tab ${activeTab === 'leadership' ? 'leadership-tab--active' : ''}`}
            role="tab"
            aria-selected={activeTab === 'leadership'}
            onClick={() => setActiveTab('leadership')}
            id="tab-leadership"
          >
            Leadership Team
          </button>
        </div>

        {/* Profile Grid */}
        <div
          key={activeTab}
          className="leadership-grid"
          role="tabpanel"
          aria-labelledby={activeTab === 'bod' ? 'tab-bod' : 'tab-leadership'}
        >
          {people.map((person) => (
            <ProfileCard
              key={person.id}
              {...person}
              onClick={() => setSelectedPerson(person)}
            />
          ))}
        </div>
      </div>

      {/* Profile Modal */}
      {selectedPerson && (
        <ProfileModal
          person={selectedPerson}
          onClose={() => setSelectedPerson(null)}
        />
      )}
    </section>
  );
};

export default Leadership;
