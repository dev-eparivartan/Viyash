import React from 'react';
import SecHeading from '../../components/SecHeading/SecHeading';
import './Terms.css';

const Terms = () => {
  return (
    <div className="terms-page">
      {/* Top Banner & Header Section */}
      <section className="terms-header-section">
        <div className="terms-header-container">
          <SecHeading
            title="Terms of Use"
            align="center"
            showDivider={true}
            className="terms-sec-heading"
          />
        </div>
      </section>

      {/* Main Content Document Section */}
      <section className="terms-content-section">
        <div className="terms-container">
          <div className="terms-card">
            {/* Section 1: Acceptance of Terms */}
            <div className="terms-block">
              <h2 className="terms-block-title">1. Acceptance of Terms</h2>
              <p className="terms-text">
                Welcome to Viyash Scientific Limited ("Viyash", "we", "our", or "us"). By accessing or using our website, services, or digital platforms, you agree to be bound by these Terms of Use and all applicable laws and regulations. If you do not agree with any part of these terms, please refrain from using our website.
              </p>
            </div>

            {/* Section 2: Intellectual Property Rights */}
            <div className="terms-block">
              <h2 className="terms-block-title">2. Intellectual Property Rights</h2>
              <p className="terms-text">
                All content, trademarks, logos, brand assets, product specifications, text, imagery, and software code on this website are the exclusive property of Viyash Scientific Limited or its licensors and are protected by applicable intellectual property and copyright laws. Unauthorized reproduction, distribution, scraping, or modification of any material is strictly prohibited without prior written consent.
              </p>
            </div>

            {/* Section 3: Permitted Use of Website */}
            <div className="terms-block">
              <h2 className="terms-block-title">3. Permitted Use of Website</h2>
              <p className="terms-text">
                You agree to use our website only for lawful, legitimate corporate and business inquiry purposes. You agree not to:
              </p>
              <ul className="terms-list">
                <li className="terms-list-item">Engage in any activity that compromises the security or integrity of our digital network infrastructure.</li>
                <li className="terms-list-item">Attempt to gain unauthorized access to server logs, administrative accounts, or restricted system areas.</li>
                <li className="terms-list-item">Transmit any malicious software, viruses, or automated data extraction bots.</li>
              </ul>
            </div>

            {/* Section 4: Product & Medical Information Disclaimer */}
            <div className="terms-block">
              <h2 className="terms-block-title">4. Product & Medical Information Disclaimer</h2>
              <p className="terms-text">
                Information presented on this website regarding Active Pharmaceutical Ingredients (APIs), formulations, dosage forms, therapeutic categories, and regulatory approvals is provided solely for general informational and B2B inquiry purposes. It does not constitute medical advice, diagnosis, or direct consumer marketing.
              </p>
            </div>

            {/* Section 5: Limitation of Liability */}
            <div className="terms-block">
              <h2 className="terms-block-title">5. Limitation of Liability</h2>
              <p className="terms-text">
                Viyash Scientific Limited, its affiliates, directors, officers, and employees shall not be held liable for any direct, indirect, incidental, consequential, or punitive damages resulting from your access to, use of, or inability to access or use this website or any information contained herein.
              </p>
            </div>

            {/* Section 6: Third-Party Links */}
            <div className="terms-block">
              <h2 className="terms-block-title">6. Third-Party Links</h2>
              <p className="terms-text">
                Our website may contain hyperlinks to external third-party websites or resources. Viyash does not control, monitor, or endorse the privacy practices, content, or terms of third-party websites and assumes no liability for external links.
              </p>
            </div>

            {/* Section 7: Indemnification */}
            <div className="terms-block">
              <h2 className="terms-block-title">7. Indemnification</h2>
              <p className="terms-text">
                You agree to indemnify, defend, and hold harmless Viyash Scientific Limited and its employees, agents, and representatives from and against any claims, losses, liabilities, or legal expenses arising out of your violation of these Terms of Use.
              </p>
            </div>

            {/* Section 8: Governing Law & Jurisdiction */}
            <div className="terms-block">
              <h2 className="terms-block-title">8. Governing Law & Jurisdiction</h2>
              <p className="terms-text">
                These Terms of Use shall be governed by and construed in accordance with the laws of India. Any legal action or dispute arising in connection with this website shall be subject to the exclusive jurisdiction of the courts located in Hyderabad, Telangana, India.
              </p>
            </div>

            {/* Section 9: Changes to Terms */}
            <div className="terms-block">
              <h2 className="terms-block-title">9. Changes to Terms</h2>
              <p className="terms-text">
                We reserve the right to revise or update these Terms of Use at any time without prior notice. The updated terms will take effect immediately upon posting to this page. You are encouraged to review this page periodically.
              </p>
            </div>

            {/* Section 10: Contact Us */}
            <div className="terms-block contact-block">
              <h2 className="terms-block-title">10. Contact Information</h2>
              <p className="terms-text">
                For any questions, legal notices, or clarifications regarding these Terms of Use, please contact us at{' '}
                <a href="mailto:info@viyash.com" className="terms-contact-link">
                  info@viyash.com
                </a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Terms;
