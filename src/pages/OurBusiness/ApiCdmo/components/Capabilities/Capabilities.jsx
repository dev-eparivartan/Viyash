import React from 'react';
import SecHeading from '../../../../../components/SecHeading/SecHeading';
import './Capabilities.css';

const capabilitiesData = [
  {
    id: 1,
    title: 'Domain expertise',
    description: 'Complex chemistry, chiral chemistry, critical reactions',
  },
  {
    id: 2,
    title: 'Backward integration',
    description: 'In-house intermediates for supply reliability',
  },
  {
    id: 3,
    title: 'Technical expertise',
    description: 'Tech transfer teams handling high-potent cytotoxic products',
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
                <div className="bar-title">{item.title}</div>
                <div className="bar-tag">{item.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
