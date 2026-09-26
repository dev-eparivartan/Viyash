import React from 'react';
import SecHeading from '../../components/SecHeading/SecHeading';
import './Privacy.css';

const Privacy = () => {
  return (
    <div className="privacy-page">
      {/* Top Banner & Header Section */}
      <section className="privacy-header-section">
        <div className="privacy-header-container">
          <SecHeading
            title="Privacy Policy"
            align="center"
            showDivider={true}
            className="privacy-sec-heading"
          />
        </div>
      </section>

      {/* Main Content Document Section */}
      <section className="privacy-content-section">
        <div className="privacy-container">
          <div className="privacy-card">
            {/* Section 1: Introduction */}
            <div className="privacy-block">
              <h2 className="privacy-block-title">Introduction</h2>
              <p className="privacy-text">
                Welcome to Viyash. This Privacy Policy outlines how we collect, use, disclose, and safeguard your personal information when you visit our website or use our services.
              </p>
            </div>

            {/* Section 2: Information We Collect */}
            <div className="privacy-block">
              <h2 className="privacy-block-title">Information We Collect</h2>
              <ul className="privacy-list">
                <li className="privacy-list-item">
                  <strong>Personal Data:</strong> Includes your name, email address, contact details, and any other information you provide directly.
                </li>
                <li className="privacy-list-item">
                  <strong>Usage Data:</strong> Information on how you access and use our website, including IP addresses, browser type, and operating system.
                </li>
                <li className="privacy-list-item">
                  <strong>Cookies and Tracking Technologies:</strong> Details about cookies used on our site and your rights concerning them.
                </li>
              </ul>
            </div>

            {/* Section 3: Use of Your Information */}
            <div className="privacy-block">
              <h2 className="privacy-block-title">Use of Your Information</h2>
              <ul className="privacy-list">
                <li className="privacy-list-item">To provide, operate, and maintain our website and services.</li>
                <li className="privacy-list-item">To improve our website, services, and user experience.</li>
                <li className="privacy-list-item">
                  To communicate with you, including responding to your inquiries, providing updates, and sending marketing information (where consent is obtained).
                </li>
                <li className="privacy-list-item">To comply with legal obligations and protect against fraud.</li>
              </ul>
            </div>

            {/* Section 4: Sharing Your Information */}
            <div className="privacy-block">
              <h2 className="privacy-block-title">Sharing Your Information</h2>
              <p className="privacy-text">
                We do not share your personal data with third parties except:
              </p>
              <ul className="privacy-list">
                <li className="privacy-list-item">With your consent.</li>
                <li className="privacy-list-item">To comply with legal obligations.</li>
                <li className="privacy-list-item">
                  With trusted service providers who assist us in operating our website and services.
                </li>
              </ul>
            </div>

            {/* Section 5: Data Security */}
            <div className="privacy-block">
              <h2 className="privacy-block-title">Data Security</h2>
              <p className="privacy-text">
                We implement reasonable security practices to protect your personal data from unauthorized access, alteration, or disclosure. Our security measures include encryption, access controls, and regular security assessments.
              </p>
            </div>

            {/* Section 6: Your Rights */}
            <div className="privacy-block">
              <h2 className="privacy-block-title">Your Rights</h2>
              <ul className="privacy-list">
                <li className="privacy-list-item">
                  <strong>Access and Correction:</strong> You can request access to your personal data and correct inaccuracies.
                </li>
                <li className="privacy-list-item">
                  <strong>Deletion:</strong> You can request the deletion of your personal data where applicable.
                </li>
                <li className="privacy-list-item">
                  <strong>Withdrawal of Consent:</strong> If you have provided consent, you may withdraw it at any time.
                </li>
              </ul>
            </div>

            {/* Section 7: Cookies and Tracking Technologies */}
            <div className="privacy-block">
              <h2 className="privacy-block-title">Cookies and Tracking Technologies</h2>
              <p className="privacy-text">
                Detailed explanation of cookies and similar tracking technologies used on the website. Information on how users can manage cookies through their browser settings.
              </p>
            </div>

            {/* Section 8: International Data Transfers */}
            <div className="privacy-block">
              <h2 className="privacy-block-title">International Data Transfers & Retention</h2>
              <p className="privacy-text">
                We retain your personal data only as long as necessary to fulfill the purposes outlined in this Privacy Policy unless a longer retention period is required or permitted by law.
              </p>
            </div>

            {/* Section 9: Third-Party Links */}
            <div className="privacy-block">
              <h2 className="privacy-block-title">Third-Party Links</h2>
              <p className="privacy-text">
                Our website may contain links to third-party websites. We are not responsible for the privacy practices of these websites and encourage you to read their privacy policies.
              </p>
            </div>

            {/* Section 10: Updates to This Privacy Policy */}
            <div className="privacy-block">
              <h2 className="privacy-block-title">Updates to This Privacy Policy</h2>
              <p className="privacy-text">
                We may update this Privacy Policy from time to time. Any changes will be posted on this page, and we encourage you to review it periodically.
              </p>
            </div>

            {/* Section 11: Contact Us */}
            <div className="privacy-block contact-block">
              <h2 className="privacy-block-title">Contact Us</h2>
              <p className="privacy-text">
                If you have any questions or concerns about this Privacy Policy or the way your information is handled, please contact us at{' '}
                <a href="mailto:info@viyash.com" className="privacy-contact-link">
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

export default Privacy;
