import React from 'react';
import Hero from './components/Hero/Hero';
import Capabilities from './components/Capabilities/Capabilities';
import TrustedPartnerApi from './components/TrustedPartnerApi/TrustedPartnerApi';
import Services from './components/Services/Services';
import Models from './components/Models/Models';
import CTA from './components/CTA/CTA';

const ApiCdmo = () => {
  return (
    <main className="api-cdmo-page">
      <Hero />
      <TrustedPartnerApi />
      <Capabilities />
      <Services />
      <Models />
      <CTA />
    </main>
  );
};

export default ApiCdmo;
