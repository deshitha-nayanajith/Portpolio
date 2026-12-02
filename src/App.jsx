import React, { useState } from 'react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Stats from './components/Stats';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import DeveloperBackground from './components/DeveloperBackground';
import useScrollReveal from './hooks/useScrollReveal';

function App() {
  const [isInitializing, setIsInitializing] = useState(true);
  useScrollReveal(!isInitializing);

  return (
    <>
      {isInitializing ? (
        <Loader onFinish={() => setIsInitializing(false)} />
      ) : (
        <>
          <DeveloperBackground />
          <Navbar />
          <main>
            <Hero />
            <div className="reveal"><About /></div>
            <div className="reveal"><Stats /></div>
            <div className="reveal reveal-delay-1"><Skills /></div>
            <div className="reveal reveal-delay-1"><Experience /></div>
            <div className="reveal"><Projects /></div>
            <div className="reveal reveal-delay-1"><Certifications /></div>
            <div className="reveal reveal-delay-2"><ContactForm /></div>
          </main>
          <Footer />
          <BackToTop />
        </>
      )}
    </>
  );
}

export default App;
