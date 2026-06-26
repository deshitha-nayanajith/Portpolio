import React from 'react';
import './DeveloperBackground.css';

const DeveloperBackground = () => {
  return (
    <div className="dev-bg-container" aria-hidden="true">
      <video 
        className="bg-video-element"
        autoPlay 
        loop 
        muted 
        playsInline
      >
        <source src="/bg-video.mp4" type="video/mp4" />
      </video>
    </div>
  );
};

export default DeveloperBackground;
