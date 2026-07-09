import React, { useEffect, useState } from 'react';
import './Loader.css';

const Loader = ({ onFinish }) => {
  const [text, setText] = useState('');
  const [fadeOut, setFadeOut] = useState(false);
  const fullText = 'WELCOME...';

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setText((prev) => prev + fullText.charAt(index));
        index++;
      } else {
        clearInterval(interval);
        // Start fade out after text typing completes
        setTimeout(() => {
          setFadeOut(true);
          // Complete loading state after fade animation
          setTimeout(() => {
            onFinish();
          }, 800);
        }, 1200);
      }
    }, 60);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className={`loader-overlay ${fadeOut ? 'fade-out' : ''}`}>
      <div className="loader-container">
        {/* Futuristic Hexagonal Spinner */}
        <div className="hex-spinner">
          <div className="hex-inner"></div>
          <div className="hex-glow"></div>
        </div>

        {/* Typing code console */}
        <div className="loader-console">
          <span className="console-prompt">&gt;</span>
          <span className="console-text">{text}</span>
          <span className="console-cursor">_</span>
        </div>

        {/* Background Grid Accent */}
        <div className="loader-grid"></div>
      </div>
    </div>
  );
};

export default Loader;
