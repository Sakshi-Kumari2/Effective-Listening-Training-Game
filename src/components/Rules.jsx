import React, { useState, useEffect } from 'react';
import guideImg from '../assets/Person2.png';
import './rules.css';

const messages = [
  "Welcome! Let me guide you through the game.",
  "You need to listen carefully before answering.",
  "Avoid defensive reactions during conversations.",
  "Choose the best response to score maximum points.",
  "Ready to test your skills? Let's go!"
];

const rules = [
  "Listen carefully without interrupting the speaker.",
  "Do not react offensively or defensively.",
  "Choose the best listening response for the context.",
  "Complete all scenarios to see your score.",
  "Try to reach the 'Strong Listener' performance level."
];

const Rules = ({ onStartGame }) => {
  const [msgIndex, setMsgIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Message Rotation Logic
  useEffect(() => {
    const rotateInterval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % messages.length);
    }, 4500); // 4.5 seconds to account for typing time
    return () => clearInterval(rotateInterval);
  }, []);

  // Typing Animation Logic
  useEffect(() => {
    let charIndex = 0;
    const currentMsg = messages[msgIndex];
    setDisplayedText('');
    setIsTyping(true);

    const typingInterval = setInterval(() => {
      setDisplayedText(currentMsg.slice(0, charIndex + 1));
      charIndex++;
      
      if (charIndex >= currentMsg.length) {
        clearInterval(typingInterval);
        setIsTyping(false);
      }
    }, 40); // 40ms per letter

    return () => clearInterval(typingInterval);
  }, [msgIndex]);

  return (
    <div className="rules-page">
      <h2 style={{ fontSize: '2.2rem', marginBottom: '0.5rem', textAlign: 'center' }}>Game Rules & Instructions</h2>
      
      <div className="rules-container">
        {/* Left Side: Rules */}
        <div className="rules-left">
          <div className="rules-list">
            {rules.map((rule, index) => (
              <div key={index} className="rule-card">
                <div className="rule-number">{index + 1}</div>
                <div style={{ fontWeight: '500' }}>{rule}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Guide */}
        <div className="rules-right">
          <div className="speech-bubble">
            {displayedText}
            {isTyping && <span className="typing-cursor"></span>}
          </div>
          <img src={guideImg} alt="Guide Character" className="guide-avatar" />
        </div>
      </div>

      <div className="start-game-btn">
        <button className="btn-primary" style={{ padding: '1.25rem 4rem', fontSize: '1.2rem' }} onClick={onStartGame}>
          Start Training
        </button>
      </div>
    </div>
  );
};

export default Rules;
