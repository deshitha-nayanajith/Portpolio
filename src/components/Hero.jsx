import React, { useEffect, useState } from 'react';
import { FiDownload, FiArrowRight } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import './Hero.css';

const FULL_NAME = 'Deshitha Nayanajith.';

const Hero = () => {
  const { t } = useTranslation();
  const [displayedName, setDisplayedName] = useState('');
  const [isTypingDone, setIsTypingDone] = useState(false);
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < FULL_NAME.length) {
        setDisplayedName(FULL_NAME.slice(0, i + 1));
        i++;
      } else {
        setIsTypingDone(true);
        clearInterval(interval);
      }
    }, 80);

    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowScrollIndicator(false);
      } else {
        setShowScrollIndicator(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      clearInterval(interval);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleScrollClick = (e) => {
    e.preventDefault();
    const target = document.getElementById('about');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero section">
      <div className="container hero-container animate-fade-in">
        <div className="hero-content">
          <p className="hero-greeting">{t('hero.greeting')}</p>
          <h1 className="hero-name">
            {displayedName}
            <span className={`typing-cursor ${isTypingDone ? 'blink' : ''}`}>|</span>
          </h1>
          <h2 className="hero-subtitle">{t('hero.subtitle')}</h2>
          <p className="hero-description">
            {t('hero.description')}
          </p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              {t('hero.viewWork')} <FiArrowRight />
            </a>
            <a href="/resume.pdf" download className="btn btn-outline" target="_blank" rel="noopener noreferrer">
              {t('hero.downloadCV')} <FiDownload />
            </a>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <div className="hero-image-glow"></div>
          <img
            src="/profile.jpg"
            alt="Deshitha Nayanajith"
            className="hero-image glass"
          />
        </div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <div className={`scroll-indicator ${showScrollIndicator ? 'visible' : ''}`}>
        <a href="#about" onClick={handleScrollClick} aria-label="Scroll Down">
          <div className="mouse-icon">
            <div className="mouse-wheel"></div>
          </div>
          <div className="scroll-arrows">
            <span></span>
            <span></span>
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
