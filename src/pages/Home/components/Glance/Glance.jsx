import React from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './Glance.css';

// Dynamic cards data matching the stats
const defaultGlanceData = [
  {
    id: 'business-segments',
    title: '3',
    tag: 'Business Segments',
  },
  {
    id: 'countries',
    title: '150+',
    tag: 'Countries',
  },
  {
    id: 'global-customers',
    title: '250+',
    tag: 'Global Customers',
  },
  {
    id: 'manufacturing-sites',
    title: '16',
    tag: 'Manufacturing Sites',
  },
  {
    id: 'rd-scientists',
    title: '225+',
    tag: 'R&D Scientists',
  },
  {
    id: 'skilled-employees',
    title: '3,300+',
    tag: 'Skilled Employees',
  },
  {
    id: 'patents-filed',
    title: '190+',
    tag: 'Patents Filed',
  },
  {
    id: 'apis',
    items: [
      { title: '110+', tag: 'Commercial APIs' },
      { title: '30+', tag: 'APIs under development' },
    ],
    title: '110+',
    tag: 'Commercial APIs',
  },
  {
    id: 'drug-registrations',
    items: [
      { title: '1,000+', tag: 'Drug Product Registrations' },
      { title: '110+', tag: 'Formulations under development' },
    ],
    title: '1,000+',
    tag: 'Drug Product Registrations',
  },
];

// Helper to separate number and '+' sign (rendered in orange)
const parseStatTitle = (title = '') => {
  let str = String(title).trim();
  // Ensure thousands formatting with comma if missing (e.g. 3300 -> 3,300, 1000 -> 1,000)
  if (str.startsWith('3300')) str = str.replace('3300', '3,300');
  if (str.startsWith('3000')) str = str.replace('3000', '3,000');
  if (str.startsWith('1000')) str = str.replace('1000', '1,000');

  const match = str.match(/^(.*?)\s*(\+)?$/);
  if (!match) return { number: str, hasPlus: false };
  return {
    number: match[1] || '',
    hasPlus: Boolean(match[2]),
  };
};

const HexCard = ({ card }) => {
  const isDual = Array.isArray(card.items) && card.items.length > 1;

  return (
    <div
      className={`glance-hex-card ${isDual ? 'glance-hex-card-dual' : ''} ${card.highlighted ? 'highlighted' : ''}`}
      id={`glance-hex-${card.id}`}
      aria-label={
        isDual
          ? card.items.map((item) => `${item.title} ${item.tag}`).join(', ')
          : `${card.title} ${card.tag}`
      }
    >
      {/* Crisp vector pointy-topped hexagon frame */}
      <svg
        className="glance-hex-shape"
        viewBox="0 0 240 278"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <polygon
          points="120,2 238,70 238,208 120,276 2,208 2,70"
          className="glance-hex-polygon"
        />
      </svg>

      {/* Hexagon Content */}
      <div className={`glance-hex-content ${isDual ? 'glance-hex-content-dual' : ''}`}>
        {isDual ? (
          card.items.map((item, index) => {
            const { number, hasPlus } = parseStatTitle(item.title);
            return (
              <React.Fragment key={index}>
                {index > 0 && <div className="glance-hex-divider" aria-hidden="true" />}
                <div className="glance-hex-subitem">
                  <div className="glance-hex-stat">
                    <span className="glance-hex-number">{number}</span>
                    {hasPlus && <span className="glance-hex-plus">+</span>}
                  </div>
                  <p className="glance-hex-tag">{item.tag}</p>
                </div>
              </React.Fragment>
            );
          })
        ) : (
          (() => {
            const { number, hasPlus } = parseStatTitle(card.title);
            return (
              <>
                <div className="glance-hex-stat">
                  <span className="glance-hex-number">{number}</span>
                  {hasPlus && <span className="glance-hex-plus">+</span>}
                </div>
                <p className="glance-hex-tag">{card.tag}</p>
              </>
            );
          })()
        )}
      </div>
    </div>
  );
};

const Glance = ({ cards = defaultGlanceData, title = 'Viyash at a glance' }) => {
  // Split 9 cards into 3 honeycomb tiers: 2 on top, 3 in middle, 4 on bottom
  const row1 = cards.slice(0, 2);
  const row2 = cards.slice(2, 5);
  const row3 = cards.slice(5, 9);

  return (
    <section className="glance-section" aria-label="Viyash at a glance">
      {/* Reusable Section Heading */}
      {title && <SecHeading title={title} className="glance-header" />}

      {/* Honeycomb Grid Container (2 - 3 - 4 tiers) */}
      <div className="glance-honeycomb-wrapper">
        <div className="glance-honeycomb">
          {/* Row 1: 2 Hexagons */}
          <div className="glance-hex-row glance-hex-row-1">
            {row1.map((card) => (
              <HexCard key={card.id} card={card} />
            ))}
          </div>

          {/* Row 2: 3 Hexagons */}
          <div className="glance-hex-row glance-hex-row-2">
            {row2.map((card) => (
              <HexCard key={card.id} card={card} />
            ))}
          </div>

          {/* Row 3: 4 Hexagons */}
          <div className="glance-hex-row glance-hex-row-3">
            {row3.map((card) => (
              <HexCard key={card.id} card={card} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Glance;
export { defaultGlanceData };
