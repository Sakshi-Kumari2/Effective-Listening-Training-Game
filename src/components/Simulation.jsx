import React, { useState, useEffect } from 'react';
import guideImg from '../assets/Person1.png';
import ChatBot from './ChatBot';

const scenarios = [
  {
    character: "Alex (Colleague)",
    text: "I'm literally drowning in work, and now they want me to take on the Miller project too. It's just too much.",
    options: [
      { text: "Tell me about it, everyone is busy right now.", correct: false, explanation: "This minimizes Alex's feelings by comparing them to everyone else." },
      { text: "It sounds like you're feeling overwhelmed with the current workload and the new addition.", correct: true, explanation: "Excellent! This reflects both the situation and the emotion (overwhelmed)." },
      { text: "You should just say no to them.", correct: false, explanation: "This is giving advice too early without validating Alex's feelings first." }
    ]
  },
  {
    character: "Sarah (Friend)",
    text: "I finally finished the marathon! It was so hard but I did it. I can't believe it's over.",
    options: [
      { text: "What was your final time?", correct: false, explanation: "This focuses on facts/data rather than Sarah's emotional achievement." },
      { text: "You must be incredibly proud of yourself for pushing through such a challenge.", correct: true, explanation: "Great! This validates her hard work and the pride she feels." },
      { text: "Marathons are tough, I remember when I ran one last year.", correct: false, explanation: "This shifts the focus to you instead of staying with Sarah's moment." }
    ]
  },
  {
    character: "Jordan (Partner)",
    text: "I feel like I'm always the one who has to remember everything around here. It's exhausting.",
    options: [
      { text: "I do plenty of things too!", correct: false, explanation: "This is a defensive response that starts an argument instead of listening." },
      { text: "I'm sorry, I'll try to help more next time.", correct: false, explanation: "This is a quick fix/apology that doesn't acknowledge the 'exhaustion' Jordan mentioned." },
      { text: "It sounds like you're feeling really drained by the mental load of managing everything.", correct: true, explanation: "Perfect. This labels the emotion and the specific burden (mental load) Jordan expressed." }
    ]
  }
];

const Simulation = ({ onComplete, onNext }) => {
  const [scenariosBuffer] = useState(scenarios);
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const [isTimeUp, setIsTimeUp] = useState(false);
  const [guideMsg, setGuideMsg] = useState("Try to label the emotion you hear.");

  useEffect(() => {
    if (showResult || showFeedback || isTimeUp) return;
    if (timeLeft <= 0) {
      setIsTimeUp(true);
      setGuideMsg("Time's up! Let's see the empathetic response.");
      return;
    }
    const timer = setInterval(() => setTimeLeft(p => p - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, showResult, showFeedback, isTimeUp]);

  const handleOptionSelect = (option) => {
    if (showFeedback || isTimeUp) return;
    setSelectedOption(option);
    setShowFeedback(true);
    if (option.correct) {
      setScore(s => s + 1);
      setGuideMsg("Perfect! You're hearing the 'unsaid' words.");
    } else {
      setGuideMsg("Wait, was that empathetic or defensive?");
      window.dispatchEvent(new CustomEvent('chatbot-trigger', { 
        detail: { message: "I noticed that response was a bit defensive or advice-focused. In active listening, it's better to reflect their feelings first (e.g., 'It sounds like you're feeling...') before offering solutions! 👂" } 
      }));
    }
  };

  const nextScenario = () => {
    if (currentStep < scenariosBuffer.length - 1) {
      setCurrentStep(s => s + 1);
      setSelectedOption(null);
      setShowFeedback(false);
      setTimeLeft(15);
      setIsTimeUp(false);
      setGuideMsg("New scenario: Listen for the underlying emotion.");
    } else {
      setShowResult(true);
      if (onComplete) onComplete(score, scenariosBuffer.length);
    }
  };

  const reset = () => {
    setCurrentStep(0);
    setScore(0);
    setSelectedOption(null);
    setShowFeedback(false);
    setShowResult(false);
    setTimeLeft(15);
    setIsTimeUp(false);
    setGuideMsg("Ready to try again?");
  };

  if (showResult) {
    return (
      <>
        <div className="card" style={{ textAlign: 'center' }}>
          <h2 style={{ color: 'var(--blue)', fontSize: '2.2rem' }}>Simulation Complete</h2>
          <div style={{ margin: '2rem 0' }}>
            <div style={{ fontSize: '3.5rem', fontWeight: '800', color: 'var(--green)' }}>{score} / {scenariosBuffer.length}</div>
            <p style={{ color: 'var(--text-muted)' }}>Empathetic Response Score</p>
          </div>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-main)', maxWidth: '600px', margin: '0 auto 2rem' }}>
            {score === scenariosBuffer.length ? "Excellent job! You are a master of empathetic response." : "Good attempt. Effective listening takes practice to avoid advice-giving traps."}
          </p>
          <div style={{ textAlign: 'center', marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            <button className="btn-primary" onClick={reset}>Restart Simulation</button>
            <button className="btn-primary" onClick={onNext}>Next: Knowledge Quiz</button>
          </div>
        </div>
        <ChatBot />
      </>
    );
  }

  const currentScenario = scenariosBuffer[currentStep];

  return (
    <>
      <div className="simulation-wrapper" style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
        
        {/* Left Column: Game Content */}
        <div className="card" style={{ flex: '1', position: 'relative', marginRight: '280px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <span style={{ fontWeight: '600', color: 'var(--blue)' }}>Scenario {currentStep + 1} of {scenariosBuffer.length}</span>
            <div className={`timer ${timeLeft <= 5 ? 'timer-danger' : ''}`} style={{ 
              background: timeLeft <= 5 ? '#ff4757' : 'var(--blue)',
              color: 'white',
              padding: '0.5rem 1rem',
              borderRadius: '20px',
              fontWeight: '800',
              fontSize: '1.2rem',
              boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
            }}>
              {timeLeft}s
            </div>
          </div>

          <div className="progress-bar" style={{ marginBottom: '2rem' }}>
            <div className="progress-fill" style={{ width: `${((currentStep) / scenariosBuffer.length) * 100}%` }}></div>
          </div>

          <h3 style={{ fontSize: '1.8rem', marginBottom: '0.5rem', color: 'var(--dark-blue)' }}>{currentScenario.character}</h3>
          <p className="scenario-text" style={{ fontStyle: 'italic', fontSize: '1.2rem', marginBottom: '2rem', padding: '1.5rem', background: 'var(--bg-soft-green)', borderRadius: '12px', border: '1px solid var(--border-light)', color: 'var(--text-main)' }}>
            "{currentScenario.text}"
          </p>

          <p style={{ marginBottom: '1rem', fontWeight: '600' }}>Choose your response:</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {currentScenario.options.map((option, idx) => (
              <button
                key={idx}
                className={`option-btn ${selectedOption === option ? (option.correct ? 'correct' : 'incorrect') : ''}`}
                onClick={() => handleOptionSelect(option)}
                disabled={showFeedback || isTimeUp}
                style={{ textAlign: 'left', padding: '1.2rem' }}
              >
                {option.text}
              </button>
            ))}
          </div>

          {isTimeUp && !showFeedback && (
            <div className="feedback-card incorrect" style={{ marginTop: '2rem', animation: 'slideUp 0.3s ease-out' }}>
              <h4>Oops! Time's Up.</h4>
              <p>You need to respond within 15 seconds to keep the conversation flowing.</p>
              <button className="btn-primary" onClick={nextScenario} style={{ marginTop: '1rem' }}>Continue</button>
            </div>
          )}

          {showFeedback && (
            <div className={`feedback-card ${selectedOption.correct ? 'correct' : 'incorrect'}`} style={{ marginTop: '2rem', animation: 'slideUp 0.3s ease-out' }}>
              <h4>{selectedOption.correct ? '🔥 Great Listening!' : '💡 Learning Opportunity'}</h4>
              <p>{selectedOption.explanation}</p>
              <button className="btn-primary" onClick={nextScenario} style={{ marginTop: '1rem' }}>Next Scenario</button>
            </div>
          )}
        </div>

        {/* Bottom Right Floating Guide */}
        <div className="guide-panel" style={{ 
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          width: '350px', 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center',
          zIndex: 1000,
          pointerEvents: 'none'
        }}>
          <div className="speech-bubble" style={{ 
            background: 'white', 
            color: 'var(--dark-blue)', 
            padding: '1rem', 
            borderRadius: '15px', 
            marginBottom: '0.5rem',
            position: 'relative',
            fontSize: '0.9rem',
            fontWeight: '700',
            boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
            textAlign: 'center',
            animation: 'fadeIn 0.3s ease-out',
            width: '280px',
            border: '1px solid var(--border-light)',
            pointerEvents: 'auto'
          }}>
            {guideMsg}
            <div style={{
              position: 'absolute',
              bottom: '-8px',
              right: '40px',
              borderWidth: '8px 8px 0',
              borderStyle: 'solid',
              borderColor: 'white transparent transparent'
            }}></div>
          </div>
          <img src={guideImg} alt="Guide" style={{ width: '100%', height: 'auto', filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.3))' }} />
        </div>
      </div>
      <ChatBot />
    </>
  );
};

export default Simulation;
