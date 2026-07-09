import React from 'react';
import { FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import './Footer.css';

const socials = [
  {
    href: 'https://github.com/it21378034',
    icon: FiGithub,
    label: 'GitHub',
    platform: 'github',
  },
  {
    href: 'https://www.linkedin.com/in/deshitha-nayanajith-4a96bb1b5',
    icon: FiLinkedin,
    label: 'LinkedIn',
    platform: 'linkedin',
  },
  {
    href: 'tel:+940719468713',
    icon: FiPhone,
    label: 'Phone',
    platform: 'phone',
    external: false,
  },
  {
    href: 'mailto:deshithanayanajith@gmail.com',
    icon: FiMail,
    label: 'Email',
    platform: 'email',
    external: false,
  },
];

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="footer glass">
      <div className="container footer-container">
        <div className="footer-socials">
          {socials.map(({ href, icon: Icon, label, platform, external = true }) => (
            <a
              key={platform}
              href={href}
              className="social-icon-link"
              data-platform={platform}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              aria-label={label}
            >
              {/* Animated rotating border */}
              <span className="social-icon-border" />
              {/* Glow pulse behind the icon */}
              <span className="social-icon-glow" />
              {/* The icon itself */}
              <Icon className="social-icon-svg" size={22} />
              {/* Tooltip */}
              <span className="social-icon-tooltip">{label}</span>
            </a>
          ))}
        </div>
        <p className="footer-text">
          {t('footer.copyright')}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
