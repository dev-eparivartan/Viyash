import React from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './Journey.css';
import journeyDesktop from './assets/image-1.webp';
import journeyMobile from './assets/image-2.webp';

const Journey = () => {
  return (
    <section className="journey-section" aria-label="Our Journey">
      <div className="journey-structure">
        {/* Section Heading */}
        <div className="journey-header">
          <SecHeading title="Our Journey" />
        </div>

        {/* Responsive Diagram Wrapper */}
        <div className="journey-diagram-wrapper">
          <picture className="journey-picture">
            <source media="(max-width: 768px)" srcSet={journeyMobile} />
            <img
              src={journeyDesktop}
              alt="Viyash Life Sciences and SeQuent Scientific Journey Timeline"
              className="journey-img"
              loading="lazy"
            />
          </picture>
        </div>

        {/* Screen Reader & SEO Accessible Content */}
        <div className="sr-only">
          <h2>Our Journey</h2>
          
          <h3>Viyash Life Sciences - Human Health</h3>
          <ol>
            <li>
              <h4>Foundation &amp; Early Growth • 2019-2020</h4>
              <p>Founded in February 2019 by Dr Haribabu Bodepudi.</p>
              <p>Rapid expansion through acquisitions of Vindhya Pharma and Vandana Life Sciences, and establishment of API R&amp;D infrastructure.</p>
            </li>
            <li>
              <h4>Scale &amp; Expansion • 2021</h4>
              <p>Acquisition of Mylan's API and formulation units in Vizag and Mumbai. Strategic investment by the Carlyle Group.</p>
              <p>Acquisition of Symed Labs and Appco Pharma LLC, strengthening global capabilities.</p>
            </li>
            <li>
              <h4>Integration &amp; Global Reach • 2022-2024</h4>
              <p>Unified manufacturing operations, expanded R&amp;D to over 200 scientists, filed 175+ patents, and strengthened global partnerships and regulatory capabilities.</p>
            </li>
          </ol>

          <h3>SeQuent Scientific - Animal Health</h3>
          <ol>
            <li>
              <h4>Foundation &amp; Evolution • 1985–2009</h4>
              <p>Originated as Visistha Trades, transitioned into a focused pharmaceutical and animal health company, and rebranded as SeQuent Scientific Limited.</p>
            </li>
            <li>
              <h4>Global Expansion • 2014–2019</h4>
              <p>Established Alivira as a dedicated animal health brand. Expanded operations across Europe, Latin America, and emerging markets with USFDA veterinary API approvals.</p>
            </li>
            <li>
              <h4>Specialisation &amp; Growth • 2020–2024</h4>
              <p>Focused on pet care and specialised animal healthcare segments, building a strong global manufacturing and distribution network.</p>
            </li>
          </ol>

          <h3>2025 - Viyash Scientific Limited</h3>
          <p>Combined scientific leadership uniting human health and animal health into Viyash Scientific Limited.</p>
        </div>
      </div>
    </section>
  );
};

export default Journey;
