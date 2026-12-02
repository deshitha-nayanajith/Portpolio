import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { FiGithub, FiExternalLink, FiX, FiCode, FiChevronLeft, FiChevronRight, FiImage } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import './Projects.css';

const hasValidUrl = (url) => Boolean(url && url !== '#');

const COCOSHIELD_IMAGES = [
  '/projects/cocoshield/02.png',
  '/projects/cocoshield/01.png',
  '/projects/cocoshield/03.png',
  '/projects/cocoshield/04.png',
  '/projects/cocoshield/05.png',
  '/projects/cocoshield/06.png',
  '/projects/cocoshield/07.png',
  '/projects/cocoshield/08.png',
  '/projects/cocoshield/09.png',
  '/projects/cocoshield/10.png',
  '/projects/cocoshield/11.png',
  '/projects/cocoshield/12.png',
];

const GROCERYPRO_IMAGES = [
  '/projects/grocerypro/1.png',
  '/projects/grocerypro/2.png',
  '/projects/grocerypro/2.2.png',
  '/projects/grocerypro/3.png',
  '/projects/grocerypro/4.png',
  '/projects/grocerypro/5.png',
  '/projects/grocerypro/6.png',
  '/projects/grocerypro/7.png',
  '/projects/grocerypro/8.png',
  '/projects/grocerypro/9.png',
  '/projects/grocerypro/10.png',
  '/projects/grocerypro/11.png',
  '/projects/grocerypro/13.png',
];

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const { t } = useTranslation();

  const openProjectModal = (project) => {
    setSelectedProject(project);
    setActiveImageIndex(0);
  };

  const activeImages = selectedProject
    ? (selectedProject.images?.length ? selectedProject.images : [selectedProject.image])
    : [];

  const handlePrevImage = useCallback(() => {
    if (!activeImages.length) return;
    setActiveImageIndex((prev) => (prev - 1 + activeImages.length) % activeImages.length);
  }, [activeImages.length]);

  const handleNextImage = useCallback(() => {
    if (!activeImages.length) return;
    setActiveImageIndex((prev) => (prev + 1) % activeImages.length);
  }, [activeImages.length]);

  // Keyboard navigation for modal (Escape, ArrowLeft, ArrowRight)
  useEffect(() => {
    if (!selectedProject) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
      if (e.key === 'ArrowLeft') handlePrevImage();
      if (e.key === 'ArrowRight') handleNextImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, handlePrevImage, handleNextImage]);

  // Prevent scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const projectData = [
    {
      id: 'grocerypro',
      title: t('projects.grocerypro.title'),
      description: t('projects.grocerypro.desc'),
      features: [
        t('projects.grocerypro.feat1'),
        t('projects.grocerypro.feat2'),
        t('projects.grocerypro.feat3'),
        t('projects.grocerypro.feat4'),
      ],
      challenge: t('projects.grocerypro.challenge'),
      solution: t('projects.grocerypro.solution'),
      techStack: ['Next.js', 'React', 'Vercel AI SDK', 'REST API', 'Cloud POS', 'EN/SI i18n'],
      category: 'Web',
      image: GROCERYPRO_IMAGES[0],
      images: GROCERYPRO_IMAGES,
      github: 'https://github.com/deshitha-nayanajith/Shop-Pos-System.git',
      live: 'https://shop-pos-system-seven.vercel.app/login',
    },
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
      image: '/projects/vasantha-pos-v2.jpg',
      images: ['/projects/vasantha-pos-v2.jpg', '/vasantha-pos.png'],
      github: 'https://github.com/deshitha-nayanajith/welding-pos.git',
      live: '#',
    },
    {
      id: 'vasantha-web',
      title: t('projects.vasanthaWeb.title'),
      description: t('projects.vasanthaWeb.desc'),
      features: [
        t('projects.vasanthaWeb.feat1'),
        t('projects.vasanthaWeb.feat2'),
        t('projects.vasanthaWeb.feat3'),
        t('projects.vasanthaWeb.feat4'),
      ],
      challenge: t('projects.vasanthaWeb.challenge'),
      solution: t('projects.vasanthaWeb.solution'),
      techStack: ['React', 'Vite', 'Tailwind CSS', 'Responsive UI', 'WhatsApp API'],
      category: 'Web',
      image: '/projects/vasantha-web.jpg',
      images: ['/projects/vasantha-web.jpg'],
      github: 'https://github.com/deshitha-nayanajith/vasantha-Iron-Work-Web.git',
      live: 'https://vasantha-iron-work-web.vercel.app/',
    },
    {
      id: 'grand-pavilion',
      title: t('projects.grandPavilion.title'),
      description: t('projects.grandPavilion.desc'),
      features: [
        t('projects.grandPavilion.feat1'),
        t('projects.grandPavilion.feat2'),
        t('projects.grandPavilion.feat3'),
        t('projects.grandPavilion.feat4'),
      ],
      challenge: t('projects.grandPavilion.challenge'),
      solution: t('projects.grandPavilion.solution'),
      techStack: ['React', 'Vite', 'Modern CSS', 'Booking UX', 'Multi-Currency'],
      category: 'Web',
      image: '/projects/grand-pavilion.jpg',
      images: ['/projects/grand-pavilion.jpg'],
      github: 'https://github.com/deshitha-nayanajith/hotel-wedsite.git',
      live: 'https://hotel-wedsite.vercel.app/',
    },
    {
      id: 'kottu-house',
      title: t('projects.kottuHouse.title'),
      description: t('projects.kottuHouse.desc'),
      features: [
        t('projects.kottuHouse.feat1'),
        t('projects.kottuHouse.feat2'),
        t('projects.kottuHouse.feat3'),
        t('projects.kottuHouse.feat4'),
      ],
      challenge: t('projects.kottuHouse.challenge'),
      solution: t('projects.kottuHouse.solution'),
      techStack: ['React', 'Vite', 'Tailwind CSS', 'Interactive Menu', 'Table Booking'],
      category: 'Web',
      image: '/projects/kottu-house.jpg',
      images: ['/projects/kottu-house.jpg'],
      github: 'https://github.com/deshitha-nayanajith/Resturnt-Website.git',
      live: 'https://resturnt-psi.vercel.app/',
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
      techStack: ['React Native', 'Python', 'FastAPI', 'Firebase', 'NLP'],
      category: 'Mobile',
      portrait: true,
      image: COCOSHIELD_IMAGES[0],
      images: COCOSHIELD_IMAGES,
      github: 'https://github.com/it21378034/CocoShild-Mobile-App.git',
      live: '#',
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
      images: ['/cse-trade-plus.png'],
      github: 'https://github.com/it21378034/CSE-Trade-Plus.git',
      live: '#',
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
      techStack: ['C#', '.NET', 'MySQL', 'Visual Studio', 'OOP'],
      category: 'Desktop',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop',
      images: ['https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop'],
      github: '#',
      live: '#',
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
      techStack: ['Spring Boot', 'Java', 'MongoDB', 'REST API', 'MVC'],
      category: 'Web',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop',
      images: ['https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop'],
      github: '#',
      live: '#',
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
      techStack: ['React Native', 'Firebase', 'Augmented Reality', 'Cloud'],
      category: 'Mobile',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop',
      images: ['https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop'],
      github: '#',
      live: '#',
    },
  ];

  const categories = [
    { key: 'All', label: t('projects.filter.all') },
    { key: 'Web', label: t('projects.filter.web') },
    { key: 'Mobile', label: t('projects.filter.mobile') },
    { key: 'Desktop', label: t('projects.filter.desktop') },
  ];

  const filteredProjects = filter === 'All'
    ? projectData
    : projectData.filter((project) => project.category === filter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header-group">
          <span className="section-eyebrow">{t('projects.eyebrow')}</span>
          <h2 className="section-title">{t('projects.title')}</h2>
        </div>

        {/* Filter Buttons */}
        <div className="project-filters" role="tablist" aria-label="Project categories">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              role="tab"
              aria-selected={filter === cat.key}
              className={`filter-btn ${filter === cat.key ? 'active' : ''}`}
              onClick={() => setFilter(cat.key)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="project-card glass animate-fade-in"
              onClick={() => openProjectModal(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openProjectModal(project);
                }
              }}
            >
              <div className={`project-image-container${project.portrait ? ' portrait' : ''}`}>
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="project-image"
                />
                {project.images && project.images.length > 1 && (
                  <span className="project-gallery-badge">
                    <FiImage size={13} aria-hidden="true" />
                    {project.images.length}
                  </span>
                )}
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
                  {hasValidUrl(project.github) && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} GitHub`}>
                      <FiGithub size={19} />
                    </a>
                  )}
                  {hasValidUrl(project.live) && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} Live Demo`}>
                      <FiExternalLink size={19} />
                    </a>
                  )}
                  <button
                    type="button"
                    className="project-details-link"
                    onClick={() => openProjectModal(project)}
                  >
                    <FiCode size={15} aria-hidden="true" />
                    {t('projects.viewDetails')}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Details & Multi-Screenshot Modal (portaled to body to avoid section transform/z-index traps) */}
      {selectedProject && createPortal(
        <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
          <div className="modal-content glass animate-scale-up" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedProject(null)} aria-label={t('projects.modal.close')}>
              <FiX size={24} />
            </button>

            <div className="modal-body-layout">
              <div className={`modal-media-banner ${selectedProject.portrait ? 'portrait' : ''}`}>
                <div className="modal-gallery-stage">
                  <img
                    src={activeImages[activeImageIndex]}
                    alt={`${selectedProject.title} screenshot ${activeImageIndex + 1}`}
                  />

                  {activeImages.length > 1 && (
                    <>
                      <button
                        type="button"
                        className="gallery-nav-btn gallery-prev"
                        onClick={handlePrevImage}
                        aria-label="Previous screenshot"
                      >
                        <FiChevronLeft size={22} />
                      </button>
                      <button
                        type="button"
                        className="gallery-nav-btn gallery-next"
                        onClick={handleNextImage}
                        aria-label="Next screenshot"
                      >
                        <FiChevronRight size={22} />
                      </button>
                      <span className="gallery-counter">
                        {activeImageIndex + 1} / {activeImages.length}
                      </span>
                    </>
                  )}
                </div>

                {activeImages.length > 1 && (
                  <div className="gallery-thumbs" role="tablist" aria-label="Project screenshots">
                    {activeImages.map((imgSrc, idx) => (
                      <button
                        key={imgSrc}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeImageIndex}
                        aria-label={`Screenshot ${idx + 1}`}
                        className={`gallery-thumb-btn ${idx === activeImageIndex ? 'active' : ''}`}
                        onClick={() => setActiveImageIndex(idx)}
                      >
                        <img src={imgSrc} alt="" loading="lazy" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="modal-info-scroll">
                <div className="modal-header">
                  <span className="modal-category">{selectedProject.category}</span>
                  <h3 className="modal-title">{selectedProject.title}</h3>
                </div>

                <div className="modal-section">
                  <p className="modal-description">{selectedProject.description}</p>
                </div>

                <div className="modal-section">
                  <h4 className="modal-section-title">{t('projects.modal.features')}</h4>
                  <ul className="modal-features-list">
                    {selectedProject.features.map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                </div>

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

                <div className="modal-section">
                  <div className="project-tech">
                    {selectedProject.techStack.map((tech, i) => (
                      <span key={i} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>

                {(hasValidUrl(selectedProject.github) || hasValidUrl(selectedProject.live)) && (
                  <div className="modal-footer-cta">
                    {hasValidUrl(selectedProject.github) && (
                      <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline modal-cta-btn">
                        <FiGithub size={18} /> {t('projects.modal.code')}
                      </a>
                    )}
                    {hasValidUrl(selectedProject.live) && (
                      <a href={selectedProject.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary modal-cta-btn">
                        <FiExternalLink size={18} /> {t('projects.modal.demo')}
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
};

export default Projects;
