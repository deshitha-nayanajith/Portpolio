import React, { useEffect, useState } from 'react';
import './ParticleBackground.css';

const CODE_TAGS = [
  '<div>', '</div>', 'const', 'import', 'export',
  'return()', '<App />', 'async',
  'useState()', 'useEffect()', '.map()', 'function',
  'class', '</>', 'await', 'npm install', 'git push',
  'props', 'render()', 'null', 'true',
  'interface', 'type', ':root',
  'flex', 'grid', '@media',
];

const ParticleBackground = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const count = 20;
    const newParticles = Array.from({ length: count }, (_, i) => {
      // Alternate between left margin (0-8%) and right margin (92-100%)
      const isLeft = i % 2 === 0;
      const left = isLeft
        ? `${Math.random() * 8}%`
        : `${92 + Math.random() * 8}%`;

      return {
        id: i,
        label: CODE_TAGS[i % CODE_TAGS.length],
        left,
        top: `${Math.random() * 100}%`,
        duration: `${Math.random() * 20 + 14}s`,
        delay: `-${Math.random() * 18}s`,
        opacity: Math.random() * 0.18 + 0.07,
        fontSize: `${Math.random() * 0.15 + 0.6}rem`,
      };
    });
    setParticles(newParticles);
  }, []);

  return (
    <div className="particle-container" aria-hidden="true">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle code-tag"
          style={{
            left: p.left,
            top: p.top,
            animationDuration: p.duration,
            animationDelay: p.delay,
            opacity: p.opacity,
            fontSize: p.fontSize,
          }}
        >
          {p.label}
        </div>
      ))}
    </div>
  );
};

export default ParticleBackground;
