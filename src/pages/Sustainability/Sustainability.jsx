import React from 'react';
import Hero from './components/Hero/Hero';
import Roadmap from './components/Roadmap/Roadmap';
import Impact from './components/Impact/Impact';
import Reports from './components/Reports/Reports';

const Sustainability = () => {
  return (
    <main className="sustainability-page">
      <Hero />
      <Roadmap />
      <Impact />
      <Reports />
    </main>
  );
};

export default Sustainability;



