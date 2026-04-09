import React, { useState, useEffect, useRef } from 'react';
import guideImg from '../assets/Person1.png';
import ChatBot from './ChatBot';

const AUDIO_SCRIPT = "I've been working late for three nights straight on this data module, and I keep hitting these weird errors. I feel like I'm hitting a wall alone here, and I don't want to let the team down by falling behind.";
const IDEAL_ANSWER = "The team member feels overwhelmed and isolated ('hitting a wall alone'). Their main technical concern is hitting errors in the data module despite working late. They are also worried about their reputation or contribution ('don't want to let the team down').";

const KEYWORD_GROUPS = [
  { label: 'Frustration / Overwhelmed', keywords: ['overwhelm', 'frustrated', 'frustration', 'stressed', 'exhaust', 'burnout', 'too much', 'drowning'] },
  { label: 'Isolation / Alone', keywords: ['alone', 'isolated', 'lonely', 'no help', 'by himself', 'by herself', 'hitting a wall', 'stuck'] },
  { label: 'Technical Problem', keywords: ['error', 'bug', 'data', 'module', 'code', 'technical', 'problem', 'issue', 'fix', 'working late', 'night'] },
  { label: 'Fear of Failure / Letting team down', keywords: ['let down', 'team', 'fail', 'disappoint', 'reputation', 'behind', 'falling behind', 'contribution'] },
  { label: 'Effort / Hard Work', keywords: ['late', 'night', 'three nights', 'working hard', 'effort', 'trying', 'straight', 'overtime'] },
];

function analyzeAnswer(userText) {
  const lower = userText.toLowerCase();
  let matchedGroups = 0;
  const groupResults = KEYWORD_GROUPS.map((group) => {
    const matched = group.keywords.some((kw) => lower.includes(kw));
    if (matched) matchedGroups++;
    return { label: group.label, matched };
  });
  const scoreOutOf10 = Math.round((matchedGroups / KEYWORD_GROUPS.length) * 10);
  const matchPercent = Math.round((matchedGroups / KEYWORD_GROUPS.length) * 100);
  const isGoodListener = userText.trim().length > 0;
  return { scoreOutOf10, matchPercent, groupResults, isGoodListener };
}

// ─── RESULT SCREEN ───────────────────────────────────────
const ResultScreen = ({ analysis, summary, onNext }) => {
  const [countdown, setCountdown] = useState(5);
  const { scoreOutOf10, matchPercent, groupResults, isGoodListener } = analysis;
  const scoreColor = scoreOutOf10 >= 8 ? '#16a34a' : scoreOutOf10 >= 5 ? '#d97706' : '#dc2626';
  const label = isGoodListener ? 'Good Listener! 🎉' : 'Bad Listener 😔';
  const labelColor = isGoodListener ? '#16a34a' : '#dc2626';
  const labelBg = isGoodListener ? 'rgba(22,163,74,0.1)' : 'rgba(220,38,38,0.1)';
  const labelBorder = isGoodListener ? 'rgba(22,163,74,0.3)' : 'rgba(220,38,38,0.3)';

  useEffect(() => {
    if (countdown <= 0) { onNext(); return; }
    const t = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown, onNext]);

  return (
    <div style={{ animation: 'slideUp 0.5s ease-out' }}>
      <div className="card" style={{ marginRight: '0', maxWidth: '800px', margin: '0 auto' }}>

        {/* Header Banner */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            display: 'inline-block', padding: '0.75rem 2.5rem',
            background: labelBg, border: `2px solid ${labelBorder}`,
            borderRadius: '50px', marginBottom: '1rem'
          }}>
            <span style={{ fontSize: '1.8rem', fontWeight: '900', color: labelColor }}>{label}</span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
            {isGoodListener
              ? 'Great effort! You engaged with the audio and captured key emotions.'
              : 'You did not write any analysis. Active listening requires reflection!'}
          </p>
        </div>

        {/* Score Cards */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <div style={{ textAlign: 'center', background: 'var(--bg-soft-blue)', padding: '1.5rem 2rem', borderRadius: '16px', border: '1px solid var(--border-light)', minWidth: '130px' }}>
            <div style={{ fontSize: '2.8rem', fontWeight: '900', color: scoreColor }}>{scoreOutOf10}<span style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>/10</span></div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: '600', marginTop: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Score</div>
          </div>
          <div style={{ textAlign: 'center', background: 'var(--bg-soft-blue)', padding: '1.5rem 2rem', borderRadius: '16px', border: '1px solid var(--border-light)', minWidth: '130px' }}>
            <div style={{ fontSize: '2.8rem', fontWeight: '900', color: scoreColor }}>{matchPercent}<span style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>%</span></div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: '600', marginTop: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Match</div>
          </div>
        </div>

        {/* Key Concepts */}
        {isGoodListener && (
          <div style={{ marginBottom: '1.5rem', padding: '1.25rem', background: 'var(--bg-soft-green)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
            <h4 style={{ marginBottom: '1rem', color: 'var(--dark-blue)', fontSize: '0.95rem' }}>Key Listening Concepts Identified:</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              {groupResults.map((g, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.88rem', padding: '0.4rem 0.75rem', background: g.matched ? 'rgba(22,163,74,0.08)' : 'rgba(220,38,38,0.05)', borderRadius: '8px' }}>
                  <span>{g.matched ? '✅' : '❌'}</span>
                  <span style={{ color: g.matched ? '#15803d' : '#b91c1c', fontWeight: '500' }}>{g.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Answer Comparison */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{ padding: '1rem', background: 'var(--bg-soft-blue)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
            <h4 style={{ marginBottom: '0.6rem', color: 'var(--dark-blue)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Your Answer</h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-main)', fontStyle: summary ? 'normal' : 'italic', opacity: summary ? 1 : 0.6 }}>
              {summary || 'No answer provided.'}
            </p>
          </div>
          <div style={{ padding: '1rem', background: 'rgba(22,163,74,0.06)', borderRadius: '12px', border: '1px solid rgba(22,163,74,0.25)' }}>
            <h4 style={{ marginBottom: '0.6rem', color: '#15803d', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Ideal Answer</h4>
            <p style={{ fontSize: '0.88rem' }}>{IDEAL_ANSWER}</p>
          </div>
        </div>

        {/* Auto-redirect footer */}
        <div style={{ textAlign: 'center', padding: '1.25rem', background: 'var(--bg-soft-blue)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
            Redirecting to your final dashboard in <strong style={{ color: 'var(--blue)', fontSize: '1.1rem' }}>{countdown}s</strong>...
          </p>
          {/* Countdown progress bar */}
          <div style={{ height: '6px', background: 'rgba(0,0,0,0.08)', borderRadius: '3px', marginBottom: '1.25rem', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${((5 - countdown) / 5) * 100}%`, background: 'var(--blue)', borderRadius: '3px', transition: 'width 1s linear' }}></div>
          </div>
          <button className="btn-primary" onClick={onNext} style={{ padding: '0.75rem 2.5rem' }}>
            View Dashboard Now →
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── MAIN ACTIVITY COMPONENT ─────────────────────────────
const Activity = ({ onComplete, onNext }) => {
  const [summary, setSummary] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const [timeLeft, setTimeLeft] = useState(90);
  const [guideMsg, setGuideMsg] = useState('Listen to the audio, then write your analysis!');
  const [isTimeUp, setIsTimeUp] = useState(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const utteranceRef = useRef(null);
  const progressIntervalRef = useRef(null);
  const audioDurationRef = useRef(0);
  const audioStartRef = useRef(null);

  useEffect(() => {
    if (showResult || isTimeUp) return;
    if (timeLeft <= 0) { setIsTimeUp(true); setGuideMsg("Time's up! Submit what you have."); return; }
    const timer = setInterval(() => setTimeLeft(p => p - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, showResult, isTimeUp]);

  useEffect(() => {
    if (showResult || isTimeUp) return;
    if (summary.length > 5 && summary.length < 50) setGuideMsg('Good start! Mention their feelings.');
    else if (summary.length >= 50 && summary.length < 150) setGuideMsg("You're doing great. Keep going!");
    else if (summary.length >= 150) setGuideMsg('Excellent detail. Almost ready!');
  }, [summary, showResult, isTimeUp]);

  useEffect(() => () => { window.speechSynthesis.cancel(); clearInterval(progressIntervalRef.current); }, []);

  const playAudio = () => {
    if (isPlaying) {
      window.speechSynthesis.cancel();
      clearInterval(progressIntervalRef.current);
      setIsPlaying(false); setAudioProgress(0); return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(AUDIO_SCRIPT);
    utterance.rate = 0.85; utterance.pitch = 1;
    const wordCount = AUDIO_SCRIPT.split(' ').length;
    audioDurationRef.current = (wordCount / 100) * 60 * 1000;
    utterance.onstart = () => {
      setIsPlaying(true); setHasPlayed(true);
      audioStartRef.current = Date.now();
      progressIntervalRef.current = setInterval(() => {
        const elapsed = Date.now() - audioStartRef.current;
        setAudioProgress(Math.min((elapsed / audioDurationRef.current) * 100, 100));
      }, 100);
    };
    utterance.onend = () => { setIsPlaying(false); setAudioProgress(100); clearInterval(progressIntervalRef.current); setGuideMsg('Now write what you heard and felt!'); };
    utterance.onerror = () => { setIsPlaying(false); clearInterval(progressIntervalRef.current); };
    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    const result = analyzeAnswer(summary);
    setAnalysis(result);
    if (onComplete) onComplete(result);
    setShowResult(true);
    setGuideMsg('Great job! Check your results below.');
    window.speechSynthesis.cancel();
    clearInterval(progressIntervalRef.current);
  };

  if (showResult && analysis) {
    return <ResultScreen analysis={analysis} summary={summary} onNext={onNext} />;
  }

  return (
    <div className="activity-wrapper" style={{ position: 'relative' }}>
      <div className="card" style={{ marginRight: '280px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ marginBottom: '0' }}>Final Practical Activity</h2>
          <div className={`timer ${timeLeft <= 10 ? 'timer-danger' : ''}`} style={{
            background: timeLeft <= 10 ? '#ff4757' : 'var(--blue)', color: 'white',
            padding: '0.4rem 1rem', borderRadius: '20px', fontWeight: '800', fontSize: '1.1rem'
          }}>{timeLeft}s</div>
        </div>

        <p style={{ marginBottom: '1.25rem', color: 'var(--text-muted)' }}>
          Listen to the audio recording carefully, then summarize the speaker's core emotions and concerns.
        </p>

        {/* Audio Player */}
        <div style={{ background: 'var(--bg-soft-blue)', padding: '1.5rem', borderRadius: '16px', marginBottom: '1.5rem', border: '1px solid var(--border-light)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <button onClick={playAudio} style={{
              background: isPlaying ? '#ff4757' : 'var(--blue)', color: 'white', border: 'none',
              borderRadius: '50%', width: '52px', height: '52px', fontSize: '1.3rem', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              boxShadow: '0 4px 12px rgba(74,144,226,0.3)', transition: 'all 0.2s ease'
            }}>
              {isPlaying ? '⏹' : '▶'}
            </button>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '600', color: 'var(--dark-blue)', marginBottom: '0.4rem', fontSize: '0.9rem' }}>
                {isPlaying ? '🔊 Playing...' : hasPlayed ? '✅ Played — You can replay' : '🎧 Click play to listen'}
              </div>
              <div style={{ height: '6px', background: 'rgba(0,0,0,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${audioProgress}%`, background: 'var(--blue)', borderRadius: '3px', transition: 'width 0.1s linear' }}></div>
              </div>
            </div>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
            💡 Tip: Listen carefully for emotions, not just facts. You can replay the audio.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: '600' }}>Your Emotional Analysis:</label>
          <textarea value={summary} onChange={(e) => setSummary(e.target.value)}
            placeholder="What is the speaker really feeling? What are their key concerns?"
            style={{ width: '100%', minHeight: '130px', padding: '1rem', borderRadius: '12px', background: 'white', color: 'var(--text-main)', border: '1px solid var(--border-light)', marginBottom: '1.25rem', fontSize: '1rem', resize: 'vertical' }}
            disabled={isTimeUp}
          ></textarea>
          <button
            type={isTimeUp ? 'button' : 'submit'}
            className="btn-primary"
            style={{ width: '100%' }}
            disabled={isTimeUp ? false : !summary.trim()}
            onClick={isTimeUp ? handleSubmit : undefined}
          >
            {isTimeUp ? 'Time is Up! Submit Now' : 'Submit Analysis'}
          </button>
        </form>
      </div>

      {/* Floating Guide */}
      <div className="guide-panel" style={{ position: 'fixed', bottom: '20px', right: '20px', width: '350px', display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1000, pointerEvents: 'none' }}>
        <div className="speech-bubble" style={{ background: 'white', color: 'var(--dark-blue)', padding: '0.8rem', borderRadius: '12px', marginBottom: '0.5rem', position: 'relative', fontSize: '0.85rem', fontWeight: '700', boxShadow: '0 5px 15px rgba(0,0,0,0.3)', textAlign: 'center', animation: 'fadeIn 0.3s ease-out', width: '280px', pointerEvents: 'auto' }}>
          {guideMsg}
          <div style={{ position: 'absolute', bottom: '-8px', right: '40px', borderWidth: '8px 8px 0', borderStyle: 'solid', borderColor: 'white transparent transparent' }}></div>
        </div>
        <img src={guideImg} alt="Guide" style={{ width: '100%', height: 'auto', filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.3))' }} />
      </div>
      <ChatBot />
    </div>
  );
};

export default Activity;
