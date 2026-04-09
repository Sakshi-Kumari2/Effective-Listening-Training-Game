import React, { useEffect, useState } from 'react';
import ChatBot from './ChatBot';

const Dashboard = ({ simulationData, quizData, activityData = {} }) => {
  const { score: simScore = 0, total: simTotal = 3 } = simulationData;
  const { score: quizScore = 0, total: quizTotal = 4 } = quizData;
  const { scoreOutOf10 = 0, matchPercent = 0, isGoodListener = false } = activityData;

  const totalScore = simScore + quizScore;
  const totalPossible = simTotal + quizTotal;
  const overallPct = totalPossible > 0 ? Math.round((totalScore / totalPossible) * 100) : 0;

  const [animatedPct, setAnimatedPct] = useState(0);
  const [animatedSim, setAnimatedSim] = useState(0);
  const [animatedQuiz, setAnimatedQuiz] = useState(0);
  const [animatedActivity, setAnimatedActivity] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const duration = 1200;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const ease = 1 - Math.pow(1 - progress, 3);
      setAnimatedPct(Math.round(ease * overallPct));
      setAnimatedSim(Math.round(ease * (simTotal > 0 ? (simScore / simTotal) * 100 : 0)));
      setAnimatedQuiz(Math.round(ease * (quizTotal > 0 ? (quizScore / quizTotal) * 100 : 0)));
      setAnimatedActivity(Math.round(ease * matchPercent));
      if (step >= steps) clearInterval(timer);
    }, interval);
    return () => clearInterval(timer);
  }, [visible, overallPct, simScore, simTotal, quizScore, quizTotal, matchPercent]);

  const getLevel = (pct) => {
    if (pct >= 80) return { label: 'Expert Listener 🏆', color: '#16a34a', bg: 'rgba(22,163,74,0.1)', border: 'rgba(22,163,74,0.3)' };
    if (pct >= 60) return { label: 'Strong Listener 🌟', color: '#2563eb', bg: 'rgba(37,99,235,0.1)', border: 'rgba(37,99,235,0.3)' };
    if (pct >= 40) return { label: 'Average Listener 📈', color: '#d97706', bg: 'rgba(217,119,6,0.1)', border: 'rgba(217,119,6,0.3)' };
    return { label: 'Beginner Listener 🌱', color: '#dc2626', bg: 'rgba(220,38,38,0.1)', border: 'rgba(220,38,38,0.3)' };
  };

  const level = getLevel(overallPct);

  const RingChart = ({ percent, color, size = 100, strokeWidth = 10 }) => {
    const r = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * r;
    const offset = circumference - (percent / 100) * circumference;
    return (
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth={strokeWidth} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={strokeWidth}
          strokeDasharray={circumference} strokeDashoffset={offset}
          strokeLinecap="round" style={{ transition: 'stroke-dashoffset 0.1s linear' }} />
      </svg>
    );
  };

  const StatSection = ({ label, score, total, percent, color, icon }) => (
    <div style={{
      background: 'white', borderRadius: '20px', padding: '1.5rem',
      border: '1px solid var(--border-light)',
      boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem',
      transition: 'transform 0.2s ease', cursor: 'default'
    }}
      onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <div style={{ fontSize: '1.8rem' }}>{icon}</div>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <RingChart percent={percent} color={color} size={90} strokeWidth={9} />
        <div style={{ position: 'absolute', fontSize: '1rem', fontWeight: '800', color }}>{percent}%</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontWeight: '700', color: 'var(--dark-blue)', fontSize: '1rem', marginBottom: '0.2rem' }}>{label}</div>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{score} / {total} correct</div>
      </div>
    </div>
  );

  const feedback = overallPct >= 80
    ? "Outstanding performance! You are a natural empathetic communicator who consistently picks up on emotional nuance."
    : overallPct >= 60
    ? "Great work! You have a solid grasp of active listening. Focus on catching subtle emotional cues to level up."
    : overallPct >= 40
    ? "Good effort! You understand the basics but sometimes fall into advice traps. Practice empathy-first responses."
    : "Keep practicing! Effective listening is a skill that grows with time. Review the scenarios and try again.";

  return (
    <div style={{ animation: 'slideUp 0.6s ease-out', paddingBottom: '2rem' }}>

      {/* ── HERO BANNER ── */}
      <div style={{
        background: 'linear-gradient(135deg, var(--dark-blue) 0%, #1e40af 100%)',
        borderRadius: '24px', padding: '2.5rem 2rem', textAlign: 'center',
        marginBottom: '2rem', position: 'relative', overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '180px', height: '180px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }}></div>
        <div style={{ position: 'absolute', bottom: '-30px', left: '-30px', width: '120px', height: '120px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }}></div>

        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '0.75rem' }}>Training Complete!</p>
        <h1 style={{ color: 'white', fontSize: '3rem', fontWeight: '900', marginBottom: '0.5rem', lineHeight: 1 }}>
          {animatedPct}<span style={{ fontSize: '1.5rem', opacity: 0.8 }}>%</span>
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1rem', marginBottom: '1.5rem' }}>Overall Score</p>

        <div style={{
          display: 'inline-block', padding: '0.6rem 2rem',
          background: level.bg, border: `2px solid ${level.border}`,
          borderRadius: '50px', backdropFilter: 'blur(10px)'
        }}>
          <span style={{ color: 'white', fontWeight: '800', fontSize: '1.1rem' }}>{level.label}</span>
        </div>
      </div>

      {/* ── SCORE BREAKDOWN ── */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ color: 'var(--dark-blue)', marginBottom: '1.25rem', fontSize: '1.2rem', fontWeight: '700' }}>📊 Score Breakdown</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
          <StatSection label="Simulation" score={simScore} total={simTotal} percent={animatedSim} color="#2563eb" icon="🎭" />
          <StatSection label="Quiz" score={quizScore} total={quizTotal} percent={animatedQuiz} color="#7c3aed" icon="❓" />
          <StatSection label="Activity" score={scoreOutOf10} total={10} percent={animatedActivity} color="#16a34a" icon="🎧" />
        </div>
      </div>

      {/* ── OVERALL PROGRESS BAR ── */}
      <div className="card" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ color: 'var(--dark-blue)', margin: 0, fontSize: '1.1rem' }}>📈 Overall Progress</h3>
          <span style={{ fontWeight: '800', color: level.color, fontSize: '1.2rem' }}>{animatedPct}%</span>
        </div>

        {/* Main bar */}
        <div style={{ height: '12px', background: 'rgba(0,0,0,0.07)', borderRadius: '6px', overflow: 'hidden', marginBottom: '1.5rem' }}>
          <div style={{ height: '100%', width: `${animatedPct}%`, background: `linear-gradient(90deg, #3b82f6, ${level.color})`, borderRadius: '6px', transition: 'width 0.1s linear' }}></div>
        </div>

        {/* Mini bars per section */}
        {[
          { label: 'Simulation', pct: animatedSim, color: '#2563eb' },
          { label: 'Quiz', pct: animatedQuiz, color: '#7c3aed' },
          { label: 'Activity', pct: animatedActivity, color: '#16a34a' },
        ].map(({ label, pct, color }) => (
          <div key={label} style={{ marginBottom: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '500' }}>{label}</span>
              <span style={{ fontSize: '0.85rem', fontWeight: '700', color }}>{pct}%</span>
            </div>
            <div style={{ height: '7px', background: 'rgba(0,0,0,0.06)', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${pct}%`, background: color, borderRadius: '4px', transition: 'width 0.1s linear' }}></div>
            </div>
          </div>
        ))}
      </div>

      {/* ── ACTIVITY LISTENER BADGE ── */}
      <div className="card" style={{ marginBottom: '1.5rem', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <div style={{
          width: '70px', height: '70px', borderRadius: '50%', flexShrink: 0,
          background: isGoodListener ? 'rgba(22,163,74,0.12)' : 'rgba(220,38,38,0.1)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem',
          border: `2px solid ${isGoodListener ? 'rgba(22,163,74,0.3)' : 'rgba(220,38,38,0.3)'}`
        }}>
          {isGoodListener ? '🎙️' : '🔕'}
        </div>
        <div>
          <div style={{ fontWeight: '800', fontSize: '1.1rem', color: isGoodListener ? '#15803d' : '#b91c1c', marginBottom: '0.25rem' }}>
            {isGoodListener ? 'Good Listener!' : 'Bad Listener'}
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: '1.5', margin: 0 }}>
            {isGoodListener
              ? `You actively engaged with the audio and scored ${matchPercent}% keyword match in your analysis.`
              : 'You did not submit an analysis. Remember: reflecting on what you hear is the foundation of active listening.'}
          </p>
        </div>
      </div>

      {/* ── FEEDBACK ── */}
      <div className="card" style={{ padding: '1.5rem', background: 'linear-gradient(135deg, var(--bg-soft-blue), white)' }}>
        <h4 style={{ color: 'var(--dark-blue)', marginBottom: '0.75rem', fontSize: '1rem' }}>💬 Personal Feedback</h4>
        <p style={{ color: 'var(--text-main)', lineHeight: '1.7', fontSize: '0.95rem' }}>{feedback}</p>
      </div>
      <ChatBot />
    </div>
  );
};

export default Dashboard;
