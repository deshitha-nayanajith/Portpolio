import React, { useEffect, useRef, useState } from 'react';
import { FiBriefcase, FiCode, FiCpu } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import './Stats.css';

const Stats = () => {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const stats = [
    { icon: <FiBriefcase size={26} />, value: 1, suffix: '', label: t('stats.experience') },
    { icon: <FiCode size={26} />, value: 6, suffix: '+', label: t('stats.projects') },
    { icon: <FiCpu size={26} />, value: 17, suffix: '+', label: t('stats.technologies') },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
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
    let start = 0;
    const duration = 1500;
    const stepTime = Math.max(Math.floor(duration / target), 50);
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= target) clearInterval(timer);
    }, stepTime);
    return () => clearInterval(timer);
  }, [target]);

  return <>{count}</>;
};

export default Stats;
