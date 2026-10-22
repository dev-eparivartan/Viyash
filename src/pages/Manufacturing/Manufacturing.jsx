import React from 'react';
import Hero from './components/Hero/Hero';
import Stats from './components/Stats/Stats';
import Complexity from './components/Complexity/Complexity';
import Facilities from './components/Facilities/Facilities';
import './Manufacturing.css';

const Manufacturing = () => {
  return (
    <div className="manufacturing-page">
      <Hero />
      <Stats />
      <Complexity />
      <Facilities />
    </div>
  );
};

export default Manufacturing;
