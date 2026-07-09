import React from 'react';
import { FiBriefcase, FiBookOpen } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import './Experience.css';

const Experience = () => {
  const { t } = useTranslation();

  const workExperience = [
    {
      role: t('experience.work1.role'),
      company: t('experience.work1.company'),
      period: t('experience.work1.period'),
      description: [
        t('experience.work1.desc1'),
        t('experience.work1.desc2'),
        t('experience.work1.desc3'),
        t('experience.work1.desc4'),
        t('experience.work1.desc5'),
      ],
    },
    {
      role: t('experience.work2.role'),
      company: t('experience.work2.company'),
      period: t('experience.work2.period'),
      description: [
        t('experience.work2.desc1'),
        t('experience.work2.desc2'),
        t('experience.work2.desc3'),
        t('experience.work2.desc4'),
        t('experience.work2.desc5'),
        t('experience.work2.desc6'),
      ],
    }
  ];

  const education = [
    {
      degree: t('experience.edu1.degree'),
      institution: t('experience.edu1.institution'),
      period: t('experience.edu1.period'),
      description: [
        t('experience.edu1.desc1'),
        t('experience.edu1.desc2'),
        t('experience.edu1.desc3'),
        t('experience.edu1.desc4'),
        t('experience.edu1.desc5'),
      ],
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">{t('experience.title')}</h2>
        
        <div className="experience-container">
          {/* Work Experience Timeline */}
          <div className="timeline-section">
            <h3 className="timeline-title">
              <FiBriefcase className="timeline-icon-header" /> {t('experience.workTitle')}
            </h3>
            <div className="timeline">
              {workExperience.map((exp, index) => (
                <div key={index} className="timeline-item glass animate-fade-in">
                  <div className="timeline-dot"></div>
                  <h4 className="timeline-role">{exp.role}</h4>
                  <h5 className="timeline-company">{exp.company}</h5>
                  <span className="timeline-period">{exp.period}</span>
                  <ul className="timeline-desc-list">
                    {Array.isArray(exp.description) 
                      ? exp.description.map((item, i) => <li key={i}>{item}</li>)
                      : <li>{exp.description}</li>
                    }
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education Timeline */}
          <div className="timeline-section">
            <h3 className="timeline-title">
              <FiBookOpen className="timeline-icon-header" /> {t('experience.educationTitle')}
            </h3>
            <div className="timeline">
              {education.map((edu, index) => (
                <div key={index} className="timeline-item glass animate-fade-in">
                  <div className="timeline-dot"></div>
                  <h4 className="timeline-role">{edu.degree}</h4>
                  <h5 className="timeline-company">{edu.institution}</h5>
                  <span className="timeline-period">{edu.period}</span>
                  <ul className="timeline-desc-list">
                    {Array.isArray(edu.description) 
                      ? edu.description.map((item, i) => <li key={i}>{item}</li>)
                      : <li>{edu.description}</li>
                    }
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
