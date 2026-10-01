import React from 'react';
import Hero from './components/Hero/Hero';
import Engine from './components/Engine/Engine';
import Capabilities from './components/Capabilities/Capabilities';
import FormulationCapabilities from './components/FormulationCapabilities/FormulationCapabilities';
import RegulatoryFilling from './components/RegulatoryFilling/RegulatoryFilling';
import CTA from './components/CTA/CTA';
import './Research.css';

const Research = () => {
  return (
    <main className="research-page">
      <Hero />
      <Engine />
      <Capabilities />
      <FormulationCapabilities />
      <RegulatoryFilling />

      <CTA />
    </main>
  );
};

export default Research;
