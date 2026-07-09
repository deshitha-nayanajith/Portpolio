import React, { useState, useEffect } from 'react';
import { FiGithub, FiExternalLink, FiX } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import './Projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const { t } = useTranslation();

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const projectData = [
    {
      id: 1,
      title: t('projects.project1.title'),
      description: t('projects.project1.desc'),
      features: [
        t('projects.project1.feat1'),
        t('projects.project1.feat2'),
        t('projects.project1.feat3'),
        t('projects.project1.feat4'),
      ],
      challenge: t('projects.project1.challenge'),
      solution: t('projects.project1.solution'),
      techStack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MySQL', 'Docker'],
      category: 'Web',
      image: '/vasantha-pos.png',
      github: 'https://github.com/it21378034/PopSystem.git',
      live: '#'
    },
    {
      id: 2,
      title: t('projects.project2.title'),
      description: t('projects.project2.desc'),
      features: [
        t('projects.project2.feat1'),
        t('projects.project2.feat2'),
        t('projects.project2.feat3'),
        t('projects.project2.feat4'),
      ],
      challenge: t('projects.project2.challenge'),
      solution: t('projects.project2.solution'),
      techStack: ['React Native', 'Expo', 'FastAPI', 'Firebase', 'Python ML', 'NLP'],
      category: 'Mobile',
      portrait: true,
      image: 'https://media.licdn.com/dms/image/v2/D5622AQFHkUhHCFviPA/feedshare-shrink_800/B56ZhVYyOkHMAg-/0/1753779219937?e=1784160000&v=beta&t=PzBvn0ctbXhRQxSXYNyTo5PEp-uwY9HyCZz_xjfNfJQ',
      github: 'https://github.com/it21378034/CocoShild-Mobile-App.git',
      live: '#'
    },
    {
      id: 3,
      title: t('projects.project3.title'),
      description: t('projects.project3.desc'),
      features: [
        t('projects.project3.feat1'),
        t('projects.project3.feat2'),
        t('projects.project3.feat3'),
        t('projects.project3.feat4'),
      ],
      challenge: t('projects.project3.challenge'),
      solution: t('projects.project3.solution'),
      techStack: ['React', 'Spring Boot', 'Java', 'Vite', 'Tailwind CSS', 'REST API'],
      category: 'Web',
      image: '/cse-trade-plus.png',
      github: 'https://github.com/it21378034/CSE-Trade-Plus.git',
      live: '#'
    },
    {
      id: 4,
      title: t('projects.project4.title'),
      description: t('projects.project4.desc'),
      features: [
        t('projects.project4.feat1'),
        t('projects.project4.feat2'),
        t('projects.project4.feat3'),
        t('projects.project4.feat4'),
      ],
      challenge: t('projects.project4.challenge'),
      solution: t('projects.project4.solution'),
      techStack: ['React', 'Node.js', 'MongoDB', 'Redux'],
      category: 'Web',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800&auto=format&fit=crop',
      github: '#',
      live: '#'
    },
    {
      id: 5,
      title: t('projects.project5.title'),
      description: t('projects.project5.desc'),
      features: [
        t('projects.project5.feat1'),
        t('projects.project5.feat2'),
        t('projects.project5.feat3'),
        t('projects.project5.feat4'),
      ],
      challenge: t('projects.project5.challenge'),
      solution: t('projects.project5.solution'),
      techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind'],
      category: 'Web',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?q=80&w=800&auto=format&fit=crop',
      github: '#',
      live: '#'
    },
    {
      id: 6,
      title: t('projects.project6.title'),
      description: t('projects.project6.desc'),
      features: [
        t('projects.project6.feat1'),
        t('projects.project6.feat2'),
        t('projects.project6.feat3'),
        t('projects.project6.feat4'),
      ],
      challenge: t('projects.project6.challenge'),
      solution: t('projects.project6.solution'),
      techStack: ['Flutter', 'Dart', 'SQLite'],
      category: 'Mobile',
      image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800&auto=format&fit=crop',
      github: '#',
      live: '#'
    },
  ];

  const filteredProjects = filter === 'All'
    ? projectData
    : projectData.filter(project => project.category === filter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">{t('projects.title')}</h2>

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
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="project-card glass animate-fade-in"
              onClick={() => setSelectedProject(project)}
              style={{ cursor: 'pointer' }}
            >
              <div
                className={`project-image-container${project.portrait ? ' portrait' : ''}`}
                style={project.customBg ? { background: project.customBg } : {}}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className={`project-image${project.customBg ? ' blended' : ''}`}
                />
              </div>
              <div className="project-content-wrapper">
                <div className="project-content">
                  <div className="project-header-top">
                    <h3 className="project-title">{project.title}</h3>
                    <span className="project-category-badge">{project.category}</span>
                  </div>
                  <p className="project-desc line-clamp">{project.description}</p>
                  <div className="project-tech">
                    {project.techStack.map((tech, i) => (
                      <span key={i} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
                <div className="project-links" onClick={(e) => e.stopPropagation()}>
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

      {/* Futuristic Glassmorphic Project Details Modal */}
      {selectedProject && (
        <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
          <div className="modal-content glass animate-scale-up" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedProject(null)} aria-label="Close modal">
              <FiX size={24} />
            </button>

            <div className="modal-body-layout">
              {/* Left Side: Media Banner */}
              <div className={`modal-media-banner ${selectedProject.portrait ? 'portrait' : ''}`}>
                <img src={selectedProject.image} alt={selectedProject.title} />
              </div>

              {/* Right Side: Specifications and details */}
              <div className="modal-info-scroll">
                <div className="modal-header">
                  <span className="modal-category">{selectedProject.category}</span>
                  <h3 className="modal-title">{selectedProject.title}</h3>
                </div>

                <div className="modal-section">
                  <p className="modal-description">{selectedProject.description}</p>
                </div>

                {/* Key Features List */}
                <div className="modal-section">
                  <h4 className="modal-section-title">{t('projects.modal.features')}</h4>
                  <ul className="modal-features-list">
                    {selectedProject.features.map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                </div>

                {/* Challenges and Solutions */}
                {(selectedProject.challenge || selectedProject.solution) && (
                  <div className="modal-section">
                    <h4 className="modal-section-title">{t('projects.modal.challenges')}</h4>
                    <div className="challenge-solution-box">
                      {selectedProject.challenge && (
                        <p className="modal-challenge">
                          <strong>{t('projects.modal.challenge')}</strong> {selectedProject.challenge}
                        </p>
                      )}
                      {selectedProject.solution && (
                        <p className="modal-solution">
                          <strong>{t('projects.modal.solution')}</strong> {selectedProject.solution}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Tech Stack used */}
                <div className="modal-section">
                  <div className="project-tech">
                    {selectedProject.techStack.map((tech, i) => (
                      <span key={i} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>

                {/* Project Links CTA */}
                <div className="modal-footer-cta">
                  <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline modal-cta-btn">
                    <FiGithub size={18} /> {t('projects.modal.code')}
                  </a>
                  <a href={selectedProject.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary modal-cta-btn">
                    <FiExternalLink size={18} /> {t('projects.modal.demo')}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
