import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import PostPress from './components/PostPress';
import Strengths from './components/Strengths';
import VisionMission from './components/VisionMission';
import PrintingPress from './components/PrintingPress';
import Contact from './components/Contact';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <PostPress />
        <Strengths />
        <VisionMission />
        <PrintingPress />
      </main>
      <Contact />
      <ScrollToTop />
    </>
  );
}

export default App;
