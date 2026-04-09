import React, { useState, useEffect } from 'react';
import guideImg from '../assets/Person1.png';
import ChatBot from './ChatBot';

const questions = [
  {
    question: "What is the primary goal of active listening?",
    options: [
      "To wait for your turn to speak",
      "To understand the speaker's message and feelings",
      "To find mistakes in the speaker's argument",
      "To provide an immediate solution to the problem"
    ],
    correct: 1,
    explanation: "Active listening is about fully concentrating on the speaker to understand both their literal message and the emotions behind it."
  },
  {
    question: "Which of these is an example of a 'reflecting' response?",
    options: [
      "I think you should just quit that job.",
      "That's not a big deal, don't worry about it.",
      "It sounds like you're feeling frustrated with the project delays.",
      "Let me tell you about a similar thing that happened to me."
    ],
    correct: 2,
    explanation: "Reflecting involves mirroring the speaker's emotions back to them to show empathy and confirm your understanding."
  },
  {
    question: "What should you do if you don't understand what the speaker said?",
    options: [
      "Pretend to understand to keep them talking",
      "Interrupt them immediately to ask for a definition",
      "Ask a clarifying question at a natural break",
      "Change the subject to something you both know"
    ],
    correct: 2,
    explanation: "Clarifying questions help you gain a better understanding while showing the speaker that you are truly paying attention."
  },
  {
    question: "Which non-verbal cue shows you are listening effectively?",
    options: [
      "Checking your watch to see how much time is left",
      "Maintaining comfortable eye contact and nodding",
      "Looking around the room to stay observant",
      "Crossing your arms to show you are serious"
    ],
    correct: 1,
    explanation: "Body language like eye contact and nodding signal to the speaker that you are present and engaged in the conversation."
  }
];

const Quiz = ({ onComplete, onNext }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const [isTimeUp, setIsTimeUp] = useState(false);
  const [guideMsg, setGuideMsg] = useState("Listen closely to the question!");

  useEffect(() => {
    if (showResult || showFeedback || isTimeUp) return;
    if (timeLeft <= 0) { setIsTimeUp(true); setGuideMsg("Time's up! Let's see the answer."); return; }
    const timer = setInterval(() => setTimeLeft(p => p - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, showResult, showFeedback, isTimeUp]);

  const handleSelect = (idx) => {
    if (showFeedback || isTimeUp) return;
    setSelectedIdx(idx);
    setShowFeedback(true);
    if (idx === questions[currentStep].correct) {
      setScore(s => s + 1);
      setGuideMsg("Spot on! That's active listening.");
    } else {
      setGuideMsg("Not quite, but it's a great learning point.");
      window.dispatchEvent(new CustomEvent('chatbot-trigger', { 
        detail: { message: "That was a tricky one! Remember, effective listening focuses on the speaker's emotions and needs, not just the facts of the situation. Check out the explanation for more insight! 🧠" } 
      }));
    }
  };

  const nextQuestion = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(s => s + 1);
      setSelectedIdx(null);
      setShowFeedback(false);
      setTimeLeft(15);
      setIsTimeUp(false);
      setGuideMsg("Ready for the next one?");
    } else {
      setShowResult(true);
      if (onComplete) onComplete(score, questions.length);
    }
  };

  if (showResult) {
    return (
      <>
        <div className="card" style={{ textAlign: 'center' }}>
          <h2 style={{ color: 'var(--blue)', fontSize: '2.2rem' }}>Quiz Results</h2>
          <div style={{ margin: '2rem 0' }}>
            <div style={{ fontSize: '3.5rem', fontWeight: '800', color: 'var(--green)' }}>{score} / {questions.length}</div>
            <p style={{ color: 'var(--text-muted)' }}>Foundational Theory Score</p>
          </div>
          <button className="btn-primary" onClick={onNext}>Next: Final Activity</button>
        </div>
        <ChatBot />
      </>
    );
  }

  const currentQ = questions[currentStep];

  return (
    <>
      <div className="quiz-wrapper" style={{ position: 'relative' }}>
        <div className="card" style={{ marginRight: '280px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <span style={{ fontWeight: '600', color: 'var(--blue)' }}>Question {currentStep + 1} of {questions.length}</span>
            <div className={`timer ${timeLeft <= 5 ? 'timer-danger' : ''}`} style={{ 
              background: timeLeft <= 5 ? '#ff4757' : 'var(--blue)',
              color: 'white',
              padding: '0.4rem 1rem',
              borderRadius: '20px',
              fontWeight: '800',
              fontSize: '1.1rem'
            }}>
              {timeLeft}s
            </div>
          </div>

          <div className="progress-bar" style={{ marginBottom: '2rem' }}>
            <div className="progress-fill" style={{ width: `${((currentStep) / questions.length) * 100}%` }}></div>
          </div>

          <h3 style={{ fontSize: '1.6rem', marginBottom: '2rem', lineHeight: '1.4' }}>{currentQ.question}</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {currentQ.options.map((opt, idx) => (
              <button
                key={idx}
                className={`option-btn ${selectedIdx === idx ? (idx === currentQ.correct ? 'correct' : 'incorrect') : ''}`}
                onClick={() => handleSelect(idx)}
                disabled={showFeedback || isTimeUp}
                style={{ textAlign: 'left', padding: '1.1rem' }}
              >
                {opt}
              </button>
            ))}
          </div>

          {(showFeedback || isTimeUp) && (
            <div className={`feedback-card ${selectedIdx === currentQ.correct ? 'correct' : 'incorrect'}`} style={{ marginTop: '2rem', animation: 'slideUp 0.3s ease-out' }}>
              <p style={{ fontWeight: '600', marginBottom: '0.5rem' }}>
                {isTimeUp ? "Time is up!" : (selectedIdx === currentQ.correct ? "✅ Correct!" : "❌ Incorrect")}
              </p>
              <p style={{ fontSize: '0.95rem', opacity: '0.9' }}>{currentQ.explanation}</p>
              <button className="btn-primary" onClick={nextQuestion} style={{ marginTop: '1.2rem' }}>
                {currentStep < questions.length - 1 ? "Next Question" : "View Results"}
              </button>
            </div>
          )}
        </div>

        {/* Floating Guide */}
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
            padding: '0.8rem', 
            borderRadius: '12px', 
            marginBottom: '0.5rem',
            position: 'relative',
            fontSize: '0.85rem',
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

export default Quiz;
