import React from 'react';
import { FiCode, FiCpu, FiLayers } from 'react-icons/fi';
import { useTranslation, Trans } from 'react-i18next';
import './About.css';

const About = () => {
  const { t } = useTranslation();

  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">{t('about.title')}</h2>

        <div className="about-grid">
          {/* Bio */}
          <div className="about-bio glass">
            <p dangerouslySetInnerHTML={{ __html: t('about.bio1') }} />
            <br />
            <p dangerouslySetInnerHTML={{ __html: t('about.bio2') }} />
            <br />
            <p>{t('about.bio3')}</p>
          </div>

          {/* Highlights */}
          <div className="about-highlights">
            <div className="highlight-card glass">
              <div className="highlight-icon"><FiCode size={28} color="var(--accent)" /></div>
              <h3>{t('about.highlight1.title')}</h3>
              <p>{t('about.highlight1.desc')}</p>
            </div>
            <div className="highlight-card glass">
              <div className="highlight-icon"><FiCpu size={28} color="var(--accent)" /></div>
              <h3>{t('about.highlight2.title')}</h3>
              <p>{t('about.highlight2.desc')}</p>
            </div>
            <div className="highlight-card glass">
              <div className="highlight-icon"><FiLayers size={28} color="var(--accent)" /></div>
              <h3>{t('about.highlight3.title')}</h3>
              <p>{t('about.highlight3.desc')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
