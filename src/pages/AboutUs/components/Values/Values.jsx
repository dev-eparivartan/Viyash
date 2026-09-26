import React from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import valuesImage from './assets/image-1.webp';
import './Values.css';

const Values = ({
  heading = 'Our Values',
  centerTitle = 'Values',
}) => {
  return (
    <section className="values-section" aria-label="Our Values">
      <div className="values-structure">
        {/* Section Heading */}
        <div className="values-header">
          <SecHeading title={heading} />
        </div>

        {/* Diagram Container */}
        <div className="values-container">
          {/* Background image */}
          <img
            src={valuesImage}
            alt="Values diagram showing five interconnected hexagons"
            className="values-image"
          />

          {/* Text labels overlaid on each hexagon */}

          {/* Integrity - Top Center ~(49.9%, 19.9%) */}
          <div className="values-label values-label--integrity" aria-label="Integrity">
            Integrity
          </div>

          {/* Adaptability - Top Left ~(17.0%, 40.0%) */}
          <div className="values-label values-label--adaptability" aria-label="Adaptability">
            Adaptability
          </div>

          {/* Collaboration - Top Right ~(82.8%, 40.0%) */}
          <div className="values-label values-label--collaboration" aria-label="Collaboration">
            Collaboration
          </div>

          {/* Accountability - Bottom Left ~(17.0%, 80.0%) */}
          <div className="values-label values-label--accountability" aria-label="Accountability">
            Accountability
          </div>

          {/* Continuous improvement - Bottom Right ~(82.8%, 80.0%) */}
          <div className="values-label values-label--continuous" aria-label="Continuous improvement">
            Continuous<br />improvement
          </div>

          {/* Center "Values" text */}
          <div className="values-center-title">
            {centerTitle}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Values;
