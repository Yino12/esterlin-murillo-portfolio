import React from 'react';
import Ticker from '../components/Ticker';
import Hero from '../components/Hero';
import WorkSection from '../components/WorkSection';
import DiagonalBanner from '../components/DiagonalBanner';
import Services from '../components/Services';
import About from '../components/About';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Ticker />
      <Hero />
      <WorkSection />
      <DiagonalBanner text="Disponible para nuevos proyectos" />
      <Services />
      <About />
      <Footer />
    </>
  );
}
