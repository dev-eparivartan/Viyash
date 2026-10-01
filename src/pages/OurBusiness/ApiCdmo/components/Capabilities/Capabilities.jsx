import React from 'react';
import SecHeading from '../../../../../components/SecHeading/SecHeading';
import './Capabilities.css';

const capabilitiesData = [
  {
    id: 1,
    text: 'Semi- automated GMP pilot plant for all OEB classes (1 to 5)',
  },
  {
    id: 2,
    text: 'Proven Expertise in handling complex & critical reactions',
  },
  {
    id: 3,
    text: 'Niche capabilities in Preparatory HPLC separations at scale',
  },
  {
    id: 4,
    text: 'Advanced spray drying capabilities to address solubility challenges',
  },
  {
    id: 5,
    text: 'Specialized capabilities for complex & high-potency APIs, including dedicated containment for cytotoxic products',
  },
];

const Capabilities = () => {
  return (
    <section className="capabilities-section">
      <div className="capabilities-container">
        {/* Section Heading */}
        <SecHeading
          title="Capabilities That Set Us Apart"
          description="The manufacturing scale, chemistry depth, and technical expertise behind every batch"
          align="center"
          descAlign="center"
          maxWidth={760}
        />

        {/* Main Card */}
        <div className="capabilities-card">
          {/* Left Side Stat Box */}
          <div className="capabilities-left-box">
            <div className="capabilities-stat-value">11+</div>
            <div className="capabilities-stat-tag">Manufacturing facilities at scale</div>
          </div>

          {/* Right Side Bars */}
          <div className="capabilities-right-content">
            {capabilitiesData.map((item) => (
              <div key={item.id} className="capabilities-bar-item">
                <div className="bar-title">{item.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
