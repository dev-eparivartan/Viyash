import React, { useState } from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './FAQ.css';

const FAQ_DATA = [
  {
    id: 1,
    question: 'What services does Viyash Scientific offer?',
    answer:
      'Viyash Scientific provides comprehensive pharmaceutical consulting services including regulatory affairs, pharmacovigilance, clinical development, and medical information solutions across global markets.',
  },
  {
    id: 2,
    question: 'How can I request a consultation?',
    answer:
      'You can request a consultation by completing our online enquiry form above or reaching out to our corporate headquarters via phone or email.',
  },
  {
    id: 3,
    question: 'What is your typical project timeline?',
    answer:
      'Project timelines vary based on scope and regulatory requirements. Our team provides detailed project plans and milestones during the initial discovery phase.',
  },
  {
    id: 4,
    question: 'Do you work with companies of all sizes?',
    answer:
      'Yes, we partner with emerging biotech startups, mid-sized pharmaceutical companies, and multinational enterprise organizations worldwide.',
  },
  {
    id: 5,
    question: 'How do I get in touch with your team?',
    answer:
      'Our business development and technical teams respond to all enquiries within 1-2 business days. You can also reach our regional offices directly.',
  },
];

const ArrowDownIcon = () => (
  <svg
    className="faq-arrow-icon"
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M4 6L8 10L12 6"
      stroke="#4A5565"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const ArrowUpIcon = () => (
  <svg
    className="faq-arrow-icon"
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M12 10L8 6L4 10"
      stroke="#0033A0"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const FAQ = () => {
  // FAQs hidden across all pages per user request
  return null;

  // First item open by default
  const [openId, setOpenId] = useState(1);

  const toggleFAQ = (id) => {
    setOpenId((prevId) => (prevId === id ? null : id));
  };

  return (
    <section className="faq-section" aria-label="Frequently Asked Questions">
      <div className="faq-structure">
        {/* Section Heading */}
        <SecHeading
          title="FAQ"
          description="Find answers to commonly asked questions"
          descAlign="center"
        />

        {/* Accordion Container */}
        <div className="faq-accordion" role="region" aria-label="FAQ Accordion">
          {FAQ_DATA.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`faq-item ${isOpen ? 'faq-item--active' : ''}`}
                onClick={() => toggleFAQ(item.id)}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleFAQ(item.id);
                  }
                }}
              >
                <div className="faq-question-row">
                  <h3
                    className={`faq-question-text ${
                      isOpen ? 'faq-question-text--active' : ''
                    }`}
                  >
                    {item.question}
                  </h3>
                  {isOpen ? <ArrowUpIcon /> : <ArrowDownIcon />}
                </div>

                {isOpen && (
                  <p className="faq-answer-text">{item.answer}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
