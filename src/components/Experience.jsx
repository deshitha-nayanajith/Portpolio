import React from 'react';
import { FiBriefcase, FiBookOpen } from 'react-icons/fi';
import './Experience.css';

const Experience = () => {
  const workExperience = [
    {
      role: 'Software Engineering Internship',
      company: 'Navitsa Technologies (Pvt) Ltd',
      period: '2025 - 2026',
      description: [
        'Developed and optimized SQL stored procedures for efficient data processing and retrieval.',
        'Designed and generated dynamic reports using C# and related technologies.',
        'Built and maintained web applications, contributing to both frontend and backend development.',
        'Collaborated with team members to analyze requirements and implement scalable solutions.',
        'Gained hands-on experience in database management, system design, and application development.'
      ],
    },
    {
      role: 'Software Engineering Internship',
      company: 'Colombo Stock Exchange',
      period: 'Past Experience', // Assuming past based on Navitsa being 2025-2026
      description: [
        'Developed and maintained internal web applications using ASP.NET to support stock exchange operations.',
        'Designed and managed Oracle database tables and views to handle large-scale financial data securely and efficiently.',
        'Wrote, modified, and optimized PL/SQL procedures and worked extensively with Oracle stored procedures.',
        'Integrated ASP.NET front-end with Oracle back-end to ensure seamless data flow.',
        'Collaborated with senior developers and DBAs to improve system features and reliability.',
        'Key Projects: Education Academy Portal, OASYS API Development, and Perpetual Bond Module.'
      ],
    }
  ];

  const education = [
    {
      degree: 'Bachelor of Information Technology',
      institution: 'Sri Lanka Institute of Information Technology',
      period: '2021 - 2026',
      description: [
        'Comprehensive undergraduate studies focusing on software engineering, database management, and modern web technologies.',
        'Actively participated in practical assignments and projects that simulated real-world IT challenges.',
        'Completed coursework in Data Structures, Algorithms, Object-Oriented Programming, and Web Application Development.',
        'Collaborated with peers on team-based software engineering projects utilizing Agile methodologies.',
        'Consistently maintained high academic standing while engaging in extracurricular coding activities.'
      ],
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">Experience & Education</h2>
        
        <div className="experience-container">
          {/* Work Experience Timeline */}
          <div className="timeline-section">
            <h3 className="timeline-title">
              <FiBriefcase className="timeline-icon-header" /> Work Experience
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
              <FiBookOpen className="timeline-icon-header" /> Education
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
