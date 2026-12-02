import React from 'react';
import { FiCode, FiDatabase, FiLayers } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import './About.css';

const About = () => {
  const { t } = useTranslation();

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header-group">
          <span className="section-eyebrow">{t('about.eyebrow')}</span>
          <h2 className="section-title">{t('about.title')}</h2>
        </div>

        <div className="about-grid">
          <div className="about-bio glass">
            <p dangerouslySetInnerHTML={{ __html: t('about.bio1') }} />
            <p dangerouslySetInnerHTML={{ __html: t('about.bio2') }} />
            <p>{t('about.bio3')}</p>
          </div>

          <div className="about-highlights">
            <div className="highlight-card glass">
              <div className="highlight-icon"><FiCode size={24} /></div>
              <div>
                <h3>{t('about.highlight1.title')}</h3>
                <p>{t('about.highlight1.desc')}</p>
              </div>
            </div>
            <div className="highlight-card glass">
              <div className="highlight-icon"><FiDatabase size={24} /></div>
              <div>
                <h3>{t('about.highlight2.title')}</h3>
                <p>{t('about.highlight2.desc')}</p>
              </div>
            </div>
            <div className="highlight-card glass">
              <div className="highlight-icon"><FiLayers size={24} /></div>
              <div>
                <h3>{t('about.highlight3.title')}</h3>
                <p>{t('about.highlight3.desc')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
