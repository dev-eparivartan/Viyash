import React from 'react';
import SecHeading from '../../../components/SecHeading/SecHeading';
import './InvestorsContact.css';

const InvestorsContact = () => {
  const contactsData = [
    {
      id: 'contact-1',
      title: 'Registered Office:',
      person: null,
      address: [
        '3rd Floor, Srivallis Corporate, Plot No. 290, SYN 33 34',
        'PTO 39, Guttala Begumpet, Jubilee Hills, Hyderabad,',
        'Shaikpet, Telangana, 500033',
      ],
      tel: '+91 9391139886',
      email: null,
      extra: null,
    },
    {
      id: 'contact-2',
      title: 'All investors communication and IEPF related queries to the Company can be addressed to:',
      person: 'Ms. Yoshita Vora, Company Secretary and Compliance Officer',
      address: [
        'Viyash Scientific Limited 301, 3rd Floor, Dosti Pinnacle,',
        'Plot No. E7, Road No.22 Wagle Industrial Estate,',
        'Thane (W), Mumbai - 400 604',
      ],
      tel: '+91-22-4111 4777',
      email: 'investorrelations@viyash.com',
      extra: null,
    },
    {
      id: 'contact-3',
      title: 'Registrar and Transfer Agent:',
      person: null,
      address: [
        'KFin Technologies Limited Selenium Building, Tower-B,',
        'Plot No 31 & 32, Financial District, Nanakramguda,',
        'Serilingampally, Hyderabad, Rangareddy, Telangana,',
        'India - 500 032',
      ],
      tel: '+91-910 009 4099',
      email: 'einward.ris@kfintech.com',
      extra: 'Contact: 1800 309 4001 (Toll free)',
    },
    {
      id: 'contact-4',
      title: 'Authorized Key Managerial Personnel To Determine Materiality Of An Event/information:',
      person: 'Dr. Haribabu Bodepudi, Managing Director and Group CEO',
      address: [
        "Viyash Scientific Limited, 3rd Floor, Srivalli's Corporate,",
        'Plot No.290, Road No.6, Sy.No.33, 34P to 39, Guttala',
        'Begumpet, Jubilee Hills, Hyderabad, Shaikpet,',
        'Telangana, India-500033',
      ],
      tel: '+91 40 23635000',
      email: 'investorrelations@viyash.com',
      extra: null,
    },
    {
      id: 'contact-5',
      title: 'Authorized Key Managerial Personnel To Determine Materiality Of An Event/information:',
      person: 'Mr. Rajaram Narayanan, Whole time Director and CEO- Animal Health',
      address: [
        'Viyash Scientific Limited, 3rd Floor, Dosti Pinnacle, Plot',
        'No. E7, Road No 22, Wagle Industrial Estate, Thane',
        '(W), Mumbai - 400 604',
      ],
      tel: '+91 22 4111 4777',
      email: 'investorrelations@viyash.com',
      extra: null,
    },
    {
      id: 'contact-6',
      title: 'Authorized Key Managerial Personnel To Determine Materiality Of An Event/information:',
      person: 'Mr. Ramakant Singani, Chief Financial Officer',
      address: [
        "Viyash Scientific Limited, 3rd Floor, Srivalli's Corporate,",
        'Plot No.290, Road No.6, Sy.No.33, 34P to 39, Guttala',
        'Begumpet, Jubilee Hills, Hyderabad, Shaikpet,',
        'Telangana, India-500033',
      ],
      tel: '+91 40 23635000',
      email: 'investorrelations@viyash.com',
      extra: null,
    },
  ];

  return (
    <main className="investors-contact-page">
      <section className="investors-contact-hero-section">
        <div className="investors-contact-container">
          <SecHeading
            title="Investor Contacts"
            align="center"
            descAlign="center"
            className="investors-contact-heading"
          />

          <div className="investors-contact-grid">
            {contactsData.map((card) => (
              <div key={card.id} className="investor-contact-card">
                <h3 className="contact-card-title">{card.title}</h3>

                <div className="contact-icon-badge" aria-hidden="true">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#65A30D"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 21.7C17.3 17 20 13 20 9a8 8 0 1 0-16 0c0 4 2.7 8 8 12.7z" />
                    <circle cx="12" cy="9" r="3" />
                  </svg>
                </div>

                <div className="contact-card-body">
                  {card.person && (
                    <h4 className="person-name-title">{card.person}</h4>
                  )}

                  <div className="address-block">
                    {card.address.map((line, idx) => (
                      <p key={idx} className="address-line">
                        {line}
                      </p>
                    ))}
                  </div>

                  {card.tel && (
                    <p className="contact-meta-row">
                      <strong>Tel No.:</strong>{' '}
                      <a href={`tel:${card.tel.replace(/\s+/g, '')}`}>{card.tel}</a>
                    </p>
                  )}

                  {card.email && (
                    <p className="contact-meta-row">
                      <strong>Email:</strong>{' '}
                      <a href={`mailto:${card.email}`}>{card.email}</a>
                    </p>
                  )}

                  {card.extra && (
                    <p className="contact-meta-row">
                      <strong>Contact:</strong> {card.extra.replace('Contact: ', '')}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default InvestorsContact;
