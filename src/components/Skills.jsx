import React from 'react';
import { FaReact, FaNodeJs, FaPython, FaDocker, FaGitAlt, FaDatabase, FaCode, FaServer } from 'react-icons/fa';
import { SiTypescript, SiTailwindcss, SiMongodb, SiPostgresql, SiNextdotjs, SiTensorflow, SiPytorch, SiOpenai } from 'react-icons/si';
import { useTranslation } from 'react-i18next';
import './Skills.css';

const Skills = () => {
  const { t } = useTranslation();

  const skills = [
    { name: 'React', icon: <FaReact color="#61DAFB" /> },
    { name: 'TypeScript', icon: <SiTypescript color="#3178C6" /> },
    { name: 'Next.js', icon: <SiNextdotjs color="#ffffff" /> },
    { name: 'Node.js', icon: <FaNodeJs color="#339933" /> },
    { name: 'C#', icon: <FaCode color="#239120" /> },
    { name: 'ASP.NET', icon: <FaServer color="#512BD4" /> },
    { name: 'Python', icon: <FaPython color="#3776AB" /> },
    { name: 'TensorFlow', icon: <SiTensorflow color="#FF6F00" /> },
    { name: 'PyTorch', icon: <SiPytorch color="#EE4C2C" /> },
    { name: 'OpenAI API', icon: <SiOpenai color="#10a37f" /> },
    { name: 'Oracle DB', icon: <FaDatabase color="#F80000" /> },
    { name: 'SQL', icon: <FaDatabase color="#f29111" /> },
    { name: 'PostgreSQL', icon: <SiPostgresql color="#336791" /> },
    { name: 'MongoDB', icon: <SiMongodb color="#47A248" /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss color="#06B6D4" /> },
    { name: 'Docker', icon: <FaDocker color="#2496ED" /> },
    { name: 'Git', icon: <FaGitAlt color="#F05032" /> },
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">{t('skills.title')}</h2>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="skill-card glass">
              <div className="skill-icon">{skill.icon}</div>
              <span className="skill-name">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
