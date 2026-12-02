import React, { useEffect, useState } from 'react';
import { FiDownload, FiArrowRight, FiTerminal } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import './Hero.css';

const FULL_NAME = 'Deshitha Nayanajith.';

const Hero = () => {
  const { t } = useTranslation();
  const [displayedName, setDisplayedName] = useState('');
  const [isTypingDone, setIsTypingDone] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);

  const roles = [
    t('hero.role1'),
    t('hero.role2'),
    t('hero.role3'),
  ];

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < FULL_NAME.length) {
        i += 1;
        setDisplayedName(FULL_NAME.slice(0, i));
      } else {
        setIsTypingDone(true);
        clearInterval(interval);
      }
    }, 65);

    const roleTimer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % 3);
    }, 3200);

    const handleScroll = () => {
      setShowScrollIndicator(window.scrollY <= 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      clearInterval(interval);
      clearInterval(roleTimer);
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
          <div className="hero-status-pill glass">
            <span className="status-dot" aria-hidden="true" />
            <span>{t('hero.status')}</span>
          </div>

          <p className="hero-greeting">{t('hero.greeting')}</p>
          <h1 className="hero-name">
            {displayedName}
            <span className={`typing-cursor ${isTypingDone ? 'blink' : ''}`}>|</span>
          </h1>

          <div className="hero-role-rotator" aria-live="polite">
            <FiTerminal className="role-terminal-icon" size={20} aria-hidden="true" />
            <h2 key={roleIndex} className="hero-subtitle role-slide-in">
              {roles[roleIndex]}
            </h2>
          </div>

          <p className="hero-description">
            {t('hero.description')}
          </p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              {t('hero.viewWork')} <FiArrowRight />
            </a>
            <a
              href="/Deshitha_Nayanajith_CV.pdf"
              download="Deshitha_Nayanajith_CV.pdf"
              className="btn btn-outline"
            >
              {t('hero.downloadCV')} <FiDownload />
            </a>
          </div>
        </div>

        <div className="hero-visual-column">
          <div className="hero-image-wrapper">
            <div className="hero-image-glow" />
            <div className="hero-orbit-ring" aria-hidden="true">
              <span className="orbit-badge orbit-badge-1">.NET / C#</span>
              <span className="orbit-badge orbit-badge-2">React</span>
              <span className="orbit-badge orbit-badge-3">Oracle / SQL</span>
              <span className="orbit-badge orbit-badge-4">AWS</span>
            </div>
            <img
              src="/profile.jpg"
              alt="Deshitha Nayanajith"
              className="hero-image glass"
            />
          </div>

          <div className="hero-code-card glass" aria-label="Developer summary card">
            <div className="code-card-header">
              <span className="code-dot red" />
              <span className="code-dot yellow" />
              <span className="code-dot green" />
              <span className="code-filename">engineer.config.ts</span>
            </div>
            <pre className="code-card-body">
              <code>
                <span className="tok-kw">const</span> <span className="tok-var">profile</span> = {'{\n'}
                {'  '}role: <span className="tok-str">&quot;Full-Stack SWE&quot;</span>,{'\n'}
                {'  '}core: [<span className="tok-str">&quot;C# / .NET&quot;</span>, <span className="tok-str">&quot;React&quot;</span>, <span className="tok-str">&quot;SQL&quot;</span>],{'\n'}
                {'  '}location: <span className="tok-str">&quot;Malabe, LK&quot;</span>{'\n'}
                {'}'};
              </code>
            </pre>
          </div>
        </div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <div className={`scroll-indicator ${showScrollIndicator ? 'visible' : ''}`}>
        <a href="#about" onClick={handleScrollClick} aria-label="Scroll Down">
          <div className="mouse-icon">
            <div className="mouse-wheel" />
          </div>
          <div className="scroll-arrows">
            <span />
            <span />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
