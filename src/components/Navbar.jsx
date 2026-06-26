import React, { useState, useEffect } from 'react';
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState('dark');
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    // Check saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled glass' : ''}`}>
      <div className="container navbar-container">
        <a href="#" className="logo">
          <span className="accent-text">&lt;</span>
          Portfolio
          <span className="accent-text">/&gt;</span>
        </a>

        {/* Desktop Menu */}
        <ul className="nav-links">
          <li><a href="#about">{t('nav.about')}</a></li>
          <li><a href="#skills">{t('nav.skills')}</a></li>
          <li><a href="#experience">{t('nav.experience')}</a></li>
          <li><a href="#projects">{t('nav.projects')}</a></li>
          <li><a href="#contact">{t('nav.contact')}</a></li>
        </ul>

        {/* Desktop Language Switcher & Theme Toggle */}
        <div className="nav-actions desktop-only">
          <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle Theme">
            {theme === 'dark' ? <FiSun size={20} /> : <FiMoon size={20} />}
          </button>

          <div className="lang-switcher">
            <button
              className={`lang-btn ${i18n.language === 'en' ? 'active' : ''}`}
              onClick={() => changeLanguage('en')}
            >
              EN
            </button>
            <span className="lang-divider">|</span>
            <button
              className={`lang-btn ${i18n.language === 'de' ? 'active' : ''}`}
              onClick={() => changeLanguage('de')}
            >
              DE
            </button>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="mobile-menu-btn" onClick={toggleMenu}>
          {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`mobile-menu glass ${isMobileMenuOpen ? 'open' : ''}`}>
        <ul>
          <li><a href="#about" onClick={toggleMenu}>{t('nav.about')}</a></li>
          <li><a href="#skills" onClick={toggleMenu}>{t('nav.skills')}</a></li>
          <li><a href="#experience" onClick={toggleMenu}>{t('nav.experience')}</a></li>
          <li><a href="#projects" onClick={toggleMenu}>{t('nav.projects')}</a></li>
          <li><a href="#contact" onClick={toggleMenu}>{t('nav.contact')}</a></li>

          {/* Mobile Actions */}
          <li className="mobile-actions">
            <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle Theme">
              {theme === 'dark' ? <FiSun size={20} /> : <FiMoon size={20} />}
            </button>

            <div className="lang-switcher-mobile">
              <button
                className={`lang-btn ${i18n.language === 'en' ? 'active' : ''}`}
                onClick={() => { changeLanguage('en'); toggleMenu(); }}
              >
                EN
              </button>
              <span className="lang-divider">|</span>
              <button
                className={`lang-btn ${i18n.language === 'de' ? 'active' : ''}`}
                onClick={() => { changeLanguage('de'); toggleMenu(); }}
              >
                DE
              </button>
            </div>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
