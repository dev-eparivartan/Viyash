import React from 'react';
import Hero from './components/Hero/Hero';
import Advantage from './components/Advantage/Advantage';
import Diversity from './components/Diversity/Diversity';
import Application from './components/Application/Application';
import './Careers.css';

const Careers = () => {
  return (
    <main className="careers-page">
      <Hero />
      <Advantage />
      <Diversity />
      <Application />
    </main>
  );
};

export default Careers;