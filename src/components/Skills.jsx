import React, { useState } from 'react';
import {
  FaReact, FaNodeJs, FaPython, FaDocker, FaGitAlt, FaDatabase, FaCode, FaServer, FaJava, FaAws,
} from 'react-icons/fa';
import {
  SiTypescript, SiTailwindcss, SiMongodb, SiPostgresql, SiMysql, SiSpringboot, SiFirebase, SiFlutter, SiDotnet,
} from 'react-icons/si';
import { useTranslation } from 'react-i18next';
import './Skills.css';

const SKILL_ITEMS = [
  { name: 'C#', category: 'Languages', icon: <FaCode color="#239120" /> },
  { name: '.NET / ASP.NET', category: '.NET & Web', icon: <SiDotnet color="#512BD4" /> },
  { name: 'Entity Framework', category: '.NET & Web', icon: <FaServer color="#7c3aed" /> },
  { name: 'REST / JSON APIs', category: '.NET & Web', icon: <FaServer color="#3b82f6" /> },
  { name: 'React & React Native', category: 'Frameworks', icon: <FaReact color="#61DAFB" /> },
  { name: 'Spring Boot', category: 'Frameworks', icon: <SiSpringboot color="#6DB33F" /> },
  { name: 'Java', category: 'Languages', icon: <FaJava color="#f89820" /> },
  { name: 'Python', category: 'Languages', icon: <FaPython color="#3776AB" /> },
  { name: 'TypeScript / JS', category: 'Languages', icon: <SiTypescript color="#3178C6" /> },
  { name: 'Node.js', category: '.NET & Web', icon: <FaNodeJs color="#339933" /> },
  { name: 'Oracle (PL/SQL)', category: 'Databases', icon: <FaDatabase color="#F80000" /> },
  { name: 'MS SQL Server', category: 'Databases', icon: <FaDatabase color="#CC2927" /> },
  { name: 'MySQL', category: 'Databases', icon: <SiMysql color="#4479A1" /> },
  { name: 'PostgreSQL', category: 'Databases', icon: <SiPostgresql color="#336791" /> },
  { name: 'MongoDB', category: 'Databases', icon: <SiMongodb color="#47A248" /> },
  { name: 'Firebase', category: 'Databases', icon: <SiFirebase color="#FFCA28" /> },
  { name: 'Flutter', category: 'Frameworks', icon: <SiFlutter color="#02569B" /> },
  { name: 'Tailwind CSS', category: '.NET & Web', icon: <SiTailwindcss color="#06B6D4" /> },
  { name: 'AWS Cloud', category: 'Frameworks', icon: <FaAws color="#FF9900" /> },
  { name: 'Docker & Git', category: 'Frameworks', icon: <FaDocker color="#2496ED" /> },
  { name: 'Git / CI-CD', category: 'Frameworks', icon: <FaGitAlt color="#F05032" /> },
];

const CATEGORIES = ['All', '.NET & Web', 'Databases', 'Languages', 'Frameworks'];

const Skills = () => {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState('All');

  const visibleSkills = activeCategory === 'All'
    ? SKILL_ITEMS
    : SKILL_ITEMS.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header-group">
          <span className="section-eyebrow">{t('skills.eyebrow')}</span>
          <h2 className="section-title">{t('skills.title')}</h2>
          <p className="section-subtitle">{t('skills.subtitle')}</p>
        </div>

        <div className="skills-filters" role="tablist" aria-label="Skill categories">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`skill-filter-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category === 'All' ? t('skills.filterAll') : category}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {visibleSkills.map((skill, index) => (
            <div
              key={skill.name}
              className="skill-card glass"
              style={{ animationDelay: `${Math.min(index * 35, 350)}ms` }}
            >
              <div className="skill-icon">{skill.icon}</div>
              <span className="skill-name">{skill.name}</span>
              <span className="skill-cat-tag">{skill.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
