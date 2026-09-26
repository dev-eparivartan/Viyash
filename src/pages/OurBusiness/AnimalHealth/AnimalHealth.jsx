import React from 'react';
import Hero from './Hero/Hero';
import PageInfo from './PageInfo/PageInfo';
import Capabilities from './Capabilities/Capabilities';
import Presence from './Presence/Presence';

const AnimalHealth = () => {
  return (
    <main className="animal-health-page">
      <Hero />
      <PageInfo />
      <Capabilities />
      <Presence />
    </main>
  );
};

export default AnimalHealth;
