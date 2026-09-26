import React, { useState, useEffect } from 'react';
import SecHeading from '../../../../components/SecHeading/SecHeading';
import './Advantage.css';

const Advantage = ({ onTabChange }) => {
  const [activeTab, setActiveTab] = useState('advantage');

  const tabs = [
    { id: 'advantage', targetId: 'advantage', label: 'The Viyash Advantage' },
    { id: 'diversity', targetId: 'diversity', label: 'Diversity & Inclusion' },
    { id: 'apply', targetId: 'apply-now', label: 'Apply Now' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        { id: 'advantage', tabId: 'advantage' },
        { id: 'diversity', tabId: 'diversity' },
        { id: 'apply-now', tabId: 'apply' },
      ];

      const scrollPosition = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveTab(sections[i].tabId);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleTabClick = (tab) => {
    setActiveTab(tab.id);
    if (onTabChange) {
      onTabChange(tab.id);
    }
    const element = document.getElementById(tab.targetId);
    if (element) {
      const yOffset = -60;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const pillars = [
    {
      id: 'global-exposure',
      cardClass: 'advantage-card--1',
      title: 'Global Exposure',
      desc: 'Work across a portfolio spanning 150+ countries, with opportunities for international assignments.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none">
          <g clipPath="url(#clip0_1577_26430)">
            <path d="M18.95 13.5H15.1667C14.7246 13.5 14.3007 13.6756 13.9882 13.9882C13.6756 14.3007 13.5 14.7246 13.5 15.1667V18.95" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M6.83203 3.7832V5.16654C6.83203 5.82958 7.09542 6.46546 7.56426 6.9343C8.03311 7.40314 8.66899 7.66654 9.33203 7.66654C9.77406 7.66654 10.198 7.84213 10.5105 8.15469C10.8231 8.46725 10.9987 8.89118 10.9987 9.3332C10.9987 10.2499 11.7487 10.9999 12.6654 10.9999C13.1074 10.9999 13.5313 10.8243 13.8439 10.5117C14.1564 10.1992 14.332 9.77523 14.332 9.3332C14.332 8.41654 15.082 7.66654 15.9987 7.66654H18.6404" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M10.1654 19.291V15.9993C10.1654 15.5573 9.98977 15.1334 9.67721 14.8208C9.36465 14.5083 8.94073 14.3327 8.4987 14.3327C8.05667 14.3327 7.63275 14.1571 7.32019 13.8445C7.00763 13.532 6.83203 13.108 6.83203 12.666V11.8327C6.83203 11.3907 6.65644 10.9667 6.34388 10.6542C6.03132 10.3416 5.60739 10.166 5.16536 10.166H2.70703" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <rect x="1" y="1" width="20" height="20" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
          <defs>
            <clipPath id="clip0_1577_26430">
              <rect x="1" y="1" width="20" height="20" fill="white"/>
            </clipPath>
          </defs>
        </svg>
      ),
    },
    {
      id: 'innovation-culture',
      cardClass: 'advantage-card--2',
      title: 'Innovation-Driven Culture',
      desc: 'Contribute to novel API synthesis, CDMO innovation, and formulation science at the frontier of pharma.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M3.9995 14.0007C3.81027 14.0013 3.62474 13.9482 3.46446 13.8476C3.30418 13.747 3.17574 13.603 3.09405 13.4323C3.01237 13.2616 2.9808 13.0712 3.003 12.8833C3.02521 12.6954 3.10028 12.5176 3.2195 12.3707L13.1195 2.17065C13.1938 2.08493 13.295 2.02701 13.4065 2.00638C13.518 1.98576 13.6332 2.00366 13.7332 2.05716C13.8332 2.11065 13.9121 2.19655 13.9568 2.30076C14.0016 2.40497 14.0096 2.5213 13.9795 2.63065L12.0595 8.65065C12.0029 8.80217 11.9839 8.96517 12.0041 9.12566C12.0243 9.28614 12.0832 9.43933 12.1756 9.57208C12.268 9.70482 12.3913 9.81317 12.5348 9.88781C12.6783 9.96246 12.8377 10.0012 12.9995 10.0007H19.9995C20.1887 10 20.3743 10.0531 20.5345 10.1537C20.6948 10.2543 20.8233 10.3983 20.905 10.569C20.9866 10.7397 21.0182 10.9301 20.996 11.118C20.9738 11.3059 20.8987 11.4837 20.7795 11.6307L10.8795 21.8307C10.8052 21.9164 10.704 21.9743 10.5925 21.9949C10.481 22.0155 10.3658 21.9976 10.2658 21.9441C10.1658 21.8907 10.0869 21.8048 10.0422 21.7005C9.99742 21.5963 9.98943 21.48 10.0195 21.3707L11.9395 15.3507C11.9961 15.1991 12.0151 15.0361 11.9949 14.8756C11.9747 14.7152 11.9158 14.562 11.8234 14.4292C11.731 14.2965 11.6077 14.1881 11.4642 14.1135C11.3207 14.0388 11.1613 14.0001 10.9995 14.0007H3.9995Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
    {
      id: 'governance-ethics',
      cardClass: 'advantage-card--3',
      title: 'Strong Governance & Ethics',
      desc: 'Join an organisation governed by transparent policies, strict compliance, and ethical leadership.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M20 13.0004C20 18.0004 16.5 20.5005 12.34 21.9505C12.1222 22.0243 11.8855 22.0207 11.67 21.9405C7.5 20.5005 4 18.0004 4 13.0004V6.00045C4 5.73523 4.10536 5.48088 4.29289 5.29334C4.48043 5.10581 4.73478 5.00045 5 5.00045C7 5.00045 9.5 3.80045 11.24 2.28045C11.4519 2.09945 11.7214 2 12 2C12.2786 2 12.5481 2.09945 12.76 2.28045C14.51 3.81045 17 5.00045 19 5.00045C19.2652 5.00045 19.5196 5.10581 19.7071 5.29334C19.8946 5.48088 20 5.73523 20 6.00045V13.0004Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
    {
      id: 'growth-platform',
      cardClass: 'advantage-card--4',
      title: 'Sustainable Growth Platform',
      desc: 'Be part of a company growing across API, CDMO, and Animal Health with a clear long-term vision.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="12" viewBox="0 0 22 12" fill="none">
          <g clipPath="url(#clip0_1577_26456)">
            <path d="M14.332 3.91602H19.332V6.41602" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <rect x="1" y="1" width="20" height="10" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
          <defs>
            <clipPath id="clip0_1577_26456">
              <rect x="1" y="1" width="20" height="10" fill="white"/>
            </clipPath>
          </defs>
        </svg>
      ),
    },
  ];

  return (
    <section className="advantage-section" id="advantage" aria-label="The Viyash Advantage">
      {/* Top Sub-Navigation Tab Bar */}
      <div className="advantage-tab-bar-wrapper">
        <div className="advantage-tab-bar-container">
          <ul className="advantage-tabs-list" role="tablist">
            {tabs.map((tab) => (
              <li key={tab.id} role="presentation">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`advantage-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => handleTabClick(tab)}
                >
                  {tab.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Content Container */}
      <div className="advantage-container">
        {/* Main Heading */}
        <SecHeading
          title="The Viyash Advantage"
          align="center"
          descAlign="center"
          className="advantage-heading"
        />
        <p className="advantage-subtitle">
          Four core pillars that define the Viyash employee experience
        </p>

        {/* 4 Pillars Grid */}
        <div className="advantage-grid">
          {pillars.map((pillar) => (
            <div
              key={pillar.id}
              className={`advantage-card ${pillar.cardClass}`}
            >
              <div className="advantage-icon-box">
                {pillar.icon}
              </div>
              <h3 className="advantage-card-title">{pillar.title}</h3>
              <p className="advantage-card-desc">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Advantage;
