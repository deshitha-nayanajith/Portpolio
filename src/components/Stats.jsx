import React, { useEffect, useRef, useState } from 'react';
import { FiBriefcase, FiCode, FiCpu, FiAward } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import './Stats.css';

const Stats = () => {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const stats = [
    { icon: <FiBriefcase size={24} />, value: 2, suffix: '', label: t('stats.experience') },
    { icon: <FiCode size={24} />, value: 10, suffix: '+', label: t('stats.projects') },
    { icon: <FiAward size={24} />, value: 7, suffix: '', label: t('stats.certifications') },
    { icon: <FiCpu size={24} />, value: 18, suffix: '+', label: t('stats.technologies') },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="stats-section" ref={sectionRef}>
      <div className="container stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card glass">
            <div className="stat-icon">{stat.icon}</div>
            <span className="stat-value">
              {isVisible ? <AnimatedCounter target={stat.value} /> : 0}
              {stat.suffix}
            </span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const AnimatedCounter = ({ target }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frameId = null;
    const duration = 1100;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setCount(Math.round(eased * target));
      if (elapsed < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => {
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [target]);

  return <>{count}</>;
};

export default Stats;
