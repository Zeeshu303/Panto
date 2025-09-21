import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import WhyUs from './components/WhyUs';
import BestSelling from './components/BestSelling';
import Experience from './components/Experience';
import Materials from './components/Materials';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <>
      {/* HEADER + HERO */}
      <section className="hero-wrapper">
        <Header />
        <Hero />
      </section>

      {/* WHY CHOOSING US */}
      <WhyUs />

      {/* BEST SELLING PRODUCT */}
      <BestSelling />

      {/* EXPERIENCE SECTION */}
      <Experience />

      {/* MATERIALS SECTION */}
      <Materials />

      {/* TESTIMONIALS SECTION */}
      <Testimonials />

      {/* FOOTER */}
      <Footer />
    </>
  );
}

export default App;