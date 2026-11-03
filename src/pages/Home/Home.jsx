import React from 'react';
import Hero from './components/Hero/Hero';
import Proper from './components/Proper/Proper';
import Glance from './components/Glance/Glance';
import Business from './components/Business/Business';
import Manufacturing from './components/Manufacturing/Manufacturing';
import Sustainability from './components/Sustainability/Sustainability';
import CTA from './components/CTA/CTA';

const Home = () => {
  return (
    <>
      <Hero />
      <Proper />
      <Glance />
      {/* <Business /> */}
      <Manufacturing />
      <Sustainability />
      <CTA />
    </>
  );
};

export default Home;
