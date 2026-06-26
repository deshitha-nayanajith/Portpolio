import React from 'react';
import { FiCode, FiCpu, FiLayers } from 'react-icons/fi';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>

        <div className="about-grid">
          {/* Bio */}
          <div className="about-bio glass">
            <p>
              Hi! I'm <strong>Deshitha Nayanajith</strong>, a passionate Software Engineer who loves 
              turning complex problems into elegant, scalable solutions. I specialize in building 
              full-stack web and mobile applications with a strong focus on clean architecture 
              and great user experience.
            </p>
            <br />
            <p>
              I'm always at the forefront of modern development practices. I actively leverage 
              <strong> AI-assisted development tools</strong> to accelerate delivery, write cleaner 
              and more efficient code, and stay ahead in a rapidly evolving tech landscape.
            </p>
            <br />
            <p>
              When I'm not coding, I enjoy exploring new technologies, contributing to open-source 
              projects, and continuously sharpening my skills to deliver the best possible software.
            </p>
          </div>

          {/* Highlights */}
          <div className="about-highlights">
            <div className="highlight-card glass">
              <div className="highlight-icon"><FiCode size={28} color="var(--accent)" /></div>
              <h3>Full-Stack Development</h3>
              <p>Building end-to-end web and mobile applications with modern frameworks and best practices.</p>
            </div>
            <div className="highlight-card glass">
              <div className="highlight-icon"><FiCpu size={28} color="var(--accent)" /></div>
              <h3>AI-Powered Workflow</h3>
              <p>Leveraging cutting-edge AI development tools to write cleaner code and ship features faster.</p>
            </div>
            <div className="highlight-card glass">
              <div className="highlight-icon"><FiLayers size={28} color="var(--accent)" /></div>
              <h3>Scalable Architecture</h3>
              <p>Designing robust, maintainable systems that can grow with the product and business.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
