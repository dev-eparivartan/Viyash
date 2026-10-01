import React from 'react';
import Hero from './components/Hero/Hero';
import SearchCard from './components/SearchCard/SearchCard';
import Capabilities from './components/Capabilities/Capabilities';
import BusinessModel from './components/BusinessModel/BusinessModel';
import CTA from './components/CTA/CTA';

const HumanHealth = () => {
  return (
    <main className="human-health-page">
      <Hero />
      <SearchCard />
      <Capabilities />
      <BusinessModel />
      <CTA />
    </main>
  );
};

export default HumanHealth;
