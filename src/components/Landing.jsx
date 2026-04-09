import React from 'react';
import landingVideo from '../assets/LandingBg.mp4';
import './landing.css';

const Landing = ({ onStart }) => {
  return (
    <div className="landing-page">
      {/* Background Video */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="landing-bg-video"
      >
        <source src={landingVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Background Floating Circles */}
      <div className="floating-circle c1"></div>
      <div className="floating-circle c2"></div>
      <div className="floating-circle c3"></div>

      <div className="landing-content">
        <h1 className="landing-title">Effective Listening Training Game</h1>
        <p className="landing-subtitle">
          Master the secret of high-performance communication and empathy.
        </p>
        <button className="start-btn" onClick={onStart}>
          Start Game
        </button>
      </div>

      <div style={{ position: 'absolute', bottom: '2rem', color: 'var(--text-muted)', fontSize: '0.95rem', fontWeight: '600' }}>
        Press Start to Begin Your Journey
      </div>
    </div>
  );
};

export default Landing;
