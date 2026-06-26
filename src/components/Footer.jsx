import React from 'react';
import { FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer glass">
      <div className="container footer-container">
        <div className="footer-socials">
          <a href="https://github.com/it21378034" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FiGithub size={24} /></a>
          <a href="https://www.linkedin.com/in/deshitha-nayanajith-4a96bb1b5" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FiLinkedin size={24} /></a>
          <a href="tel:+940719468713" aria-label="Phone"><FiPhone size={24} /></a>
          <a href="mailto:deshithanayanajith@gmail.com" aria-label="Email"><FiMail size={24} /></a>
        </div>
        <p className="footer-text">
          © Designed & Built by Deshitha Nayanajith
        </p>
      </div>
    </footer>
  );
};

export default Footer;
