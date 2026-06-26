import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import DeveloperBackground from './components/DeveloperBackground';
import useScrollReveal from './hooks/useScrollReveal';

function App() {
  useScrollReveal();

  return (
    <>
      <DeveloperBackground />
      <Navbar />
      <main>
        <Hero />
        <div className="reveal"><About /></div>
        <div className="reveal reveal-delay-1"><Skills /></div>
        <div className="reveal reveal-delay-1"><Experience /></div>
        <div className="reveal"><Projects /></div>
        <div className="reveal reveal-delay-2"><ContactForm /></div>
      </main>
      <Footer />
    </>
  );
}

export default App;
