import React, { useEffect, useState } from 'react';
import './Loader.css';

const BOOT_COMMAND = 'init deshitha.dev --stack="dotnet,react,cloud"';

const Loader = ({ onFinish }) => {
  const [text, setText] = useState('');
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    let index = 0;
    let fadeTimer = null;
    let finishTimer = null;

    const interval = setInterval(() => {
      if (index < BOOT_COMMAND.length) {
        index += 1;
        setText(BOOT_COMMAND.slice(0, index));
        setProgress(Math.round((index / BOOT_COMMAND.length) * 100));
      } else {
        clearInterval(interval);
        fadeTimer = setTimeout(() => {
          setFadeOut(true);
          finishTimer = setTimeout(() => {
            onFinish();
          }, 500);
        }, 350);
      }
    }, 24);

    return () => {
      clearInterval(interval);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (finishTimer) clearTimeout(finishTimer);
    };
  }, [onFinish]);

  return (
    <div className={`loader-overlay ${fadeOut ? 'fade-out' : ''}`} role="status" aria-live="polite">
      <div className="loader-container">
        <div className="hex-spinner">
          <div className="hex-inner"></div>
          <div className="hex-core">&lt;/&gt;</div>
          <div className="hex-glow"></div>
        </div>

        <div className="loader-console">
          <span className="console-prompt">$</span>
          <span className="console-text">{text}</span>
          <span className="console-cursor">_</span>
        </div>

        <div className="loader-progress-track" aria-hidden="true">
          <div className="loader-progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="loader-grid"></div>
      </div>
    </div>
  );
};

export default Loader;
