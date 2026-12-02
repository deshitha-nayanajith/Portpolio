import React from 'react';
import { FiAward, FiShield, FiCloud, FiCode, FiCpu, FiGlobe } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import './Certifications.css';

const CERTIFICATIONS = [
  { key: 'cert1', icon: <FiCloud size={22} />, year: '2024' },
  { key: 'cert2', icon: <FiCode size={22} />, year: '2024' },
  { key: 'cert3', icon: <FiCode size={22} />, year: '2024' },
  { key: 'cert4', icon: <FiGlobe size={22} />, year: '2024' },
  { key: 'cert5', icon: <FiShield size={22} />, year: '2024' },
  { key: 'cert6', icon: <FiCpu size={22} />, year: '2024' },
  { key: 'cert7', icon: <FiCpu size={22} /> },
];

const Certifications = () => {
  const { t } = useTranslation();

  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="section-header-group">
          <span className="section-eyebrow">{t('certifications.eyebrow')}</span>
          <h2 className="section-title">{t('certifications.title')}</h2>
        </div>

        <div className="cert-grid">
          {CERTIFICATIONS.map((cert) => (
            <article key={cert.key} className="cert-card glass">
              <div className="cert-card-top">
                <span className="cert-icon-box">{cert.icon}</span>
                {cert.year && <span className="cert-year">{cert.year}</span>}
              </div>
              <h3 className="cert-title">{t(`certifications.${cert.key}.title`)}</h3>
              <p className="cert-issuer">
                <FiAward size={14} aria-hidden="true" />
                {t(`certifications.${cert.key}.issuer`)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
