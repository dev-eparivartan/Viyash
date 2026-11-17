import React from 'react';
import Hero from './components/Hero/Hero';
import Offices from './components/Offices/Offices';
import ContactForm from './components/ContactForm/ContactForm';
// import FAQ from './components/FAQ/FAQ';

const Contact = () => {
  return (
    <>
      <Hero />
      <Offices />
      <ContactForm />
      {/* <FAQ /> */}
    </>
  );
};

export default Contact;
