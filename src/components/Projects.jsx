import React, { useState } from 'react';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import './Projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const { t } = useTranslation();

  const projectData = [
    {
      title: 'Vasantha Iron Works POS',
      description: 'A modern, responsive web-based POS & Business Management System. Features a real-time dashboard with revenue charts & stock alerts, full customer/invoice/quotation/inventory management, role-based auth (Admin/Staff), PDF generation, and Dockerised deployment.',
      techStack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MySQL', 'Docker'],
      category: 'Web',
      image: '/vasantha-pos.png',
      github: 'https://github.com/it21378034/PopSystem.git',
      live: '#'
    },
    {
      title: 'CocoShield',
      description: 'A mobile-first platform to help coconut farmers across Sri Lanka detect and manage tree diseases—especially Lethal Yellowing Disease—using AI-powered image analysis and real-time reporting tools. Features NLP bilingual (Sinhala/English) input, disease maps, expert chat, and role-based access for Users, Officers, and Admins.',
      techStack: ['React Native', 'Expo', 'FastAPI', 'Firebase', 'Python ML', 'NLP'],
      category: 'Mobile',
      portrait: true,
      image: 'https://media.licdn.com/dms/image/v2/D5622AQFHkUhHCFviPA/feedshare-shrink_800/B56ZhVYyOkHMAg-/0/1753779219937?e=1784160000&v=beta&t=PzBvn0ctbXhRQxSXYNyTo5PEp-uwY9HyCZz_xjfNfJQ',
      github: 'https://github.com/it21378034/CocoShild-Mobile-App.git',
      live: '#'
    },
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with user authentication, product management, and a seamless checkout experience. Built for scale and performance.',
      techStack: ['React', 'Node.js', 'MongoDB', 'Redux'],
      category: 'Web',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800&auto=format&fit=crop',
      github: '#',
      live: '#'
    },
    {
      title: 'Fitness Tracker App',
      description: 'A cross-platform mobile application to track daily workouts, set fitness goals, and monitor progress over time with interactive charts.',
      techStack: ['React Native', 'Firebase', 'Redux'],
      category: 'Mobile',
      image: 'https://images.unsplash.com/photo-1526502619054-0e64c3995874?q=80&w=800&auto=format&fit=crop',
      github: '#',
      live: '#'
    },
    {
      title: 'Task Management System',
      description: 'A beautifully designed Kanban board application for teams to manage projects, assign tasks, and track progress in real-time.',
      techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind'],
      category: 'Web',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?q=80&w=800&auto=format&fit=crop',
      github: '#',
      live: '#'
    },
    {
      title: 'Expense Tracker Pro',
      description: 'An intuitive mobile app helping users track their daily expenses, categorize spending, and stick to their monthly budgets.',
      techStack: ['Flutter', 'Dart', 'SQLite'],
      category: 'Mobile',
      image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800&auto=format&fit=crop',
      github: '#',
      live: '#'
    },
    {
      title: 'Weather Dashboard',
      description: 'A dynamic weather application providing real-time forecasts, interactive maps, and detailed climate data using external APIs.',
      techStack: ['React', 'CSS Variables', 'OpenWeather API'],
      category: 'Web',
      image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=800&auto=format&fit=crop',
      github: '#',
      live: '#'
    }
  ];

  const categories = ['All', 'Web', 'Mobile'];

  const filteredProjects = filter === 'All'
    ? projectData
    : projectData.filter(project => project.category === filter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>

        {/* Filter Buttons */}
        <div className="project-filters">
          <button className={`filter-btn ${filter === 'All' ? 'active' : ''}`} onClick={() => setFilter('All')}>
            {t('projects.filter.all')}
          </button>
          <button className={`filter-btn ${filter === 'Web' ? 'active' : ''}`} onClick={() => setFilter('Web')}>
            {t('projects.filter.web')}
          </button>
          <button className={`filter-btn ${filter === 'Mobile' ? 'active' : ''}`} onClick={() => setFilter('Mobile')}>
            {t('projects.filter.mobile')}
          </button>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <div key={index} className="project-card glass animate-fade-in">
              <div
                className={`project-image-container${project.portrait ? ' portrait' : ''}`}
                style={project.customBg ? { background: project.customBg } : {}}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className={`project-image${project.customBg ? ' blended' : ''}`}
                />
              </div>
              <div className="project-content-wrapper">
                <div className="project-content">
                  <div className="project-header-top">
                    <h3 className="project-title">{project.title}</h3>
                    <span className="project-category-badge">{project.category}</span>
                  </div>
                  <p className="project-desc">{project.description}</p>
                  <div className="project-tech">
                    {project.techStack.map((tech, i) => (
                      <span key={i} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <FiGithub size={20} />
                  </a>
                  <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label="Live Demo">
                    <FiExternalLink size={20} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
