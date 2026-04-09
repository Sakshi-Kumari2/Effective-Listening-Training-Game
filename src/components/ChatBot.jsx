import React, { useState, useRef, useEffect } from 'react';

const BOT_RESPONSES = {
  greetings: ['hi', 'hello', 'hey', 'hii', 'namaste'],
  listening: ['listen', 'listening', 'active listening', 'empathy', 'empathetic'],
  tips: ['tip', 'tips', 'advice', 'help', 'suggest', 'how to', 'improve'],
  score: ['score', 'points', 'result', 'performance', 'marks'],
  quiz: ['quiz', 'question', 'answer', 'test'],
  simulation: ['simulation', 'scenario', 'situation', 'respond'],
  activity: ['activity', 'audio', 'recording', 'listen to', 'summarize'],
};

const RESPONSES = {
  greetings: [
    "Hi there! 👋 I'm your listening coach. Ask me anything about effective listening!",
    "Hello! Ready to become a better listener? Ask me for tips! 🎯",
  ],
  listening: [
    "Active listening means fully concentrating, understanding, and responding thoughtfully — not just waiting for your turn to speak! 🧠",
    "Empathetic listening = hearing the emotion behind the words. Always acknowledge feelings before offering solutions! ❤️",
    "Great listeners maintain eye contact, nod, and reflect back what they heard to confirm understanding. 👁️",
  ],
  tips: [
    "💡 Tip #1: Don't interrupt! Let the speaker finish before you respond.\n\n💡 Tip #2: Reflect feelings — say 'It sounds like you're feeling...' to validate emotions.\n\n💡 Tip #3: Ask open-ended questions to show curiosity!",
    "🎯 Quick Tips:\n• Avoid the 'Advice Trap' — empathize first!\n• Make eye contact & nod\n• Summarize what you heard\n• Ask clarifying questions",
  ],
  score: [
    "Your score reflects how empathetically you responded in each scenario. Aim for 70%+ to reach 'Strong Listener' level! 🏆",
    "Each section has different weight. Simulation tests your empathy, Quiz tests theory, and Activity tests real comprehension! 📊",
  ],
  quiz: [
    "In the Quiz, each question tests a key principle of effective listening. Read carefully — sometimes two answers seem right! 🤔",
    "Quiz tip: The correct answer is usually the one that acknowledges emotions first, before offering advice or solutions! ✅",
  ],
  simulation: [
    "In each scenario, choose the response that best reflects the speaker's feelings — avoid giving advice or minimizing their experience! 🎭",
    "Simulation tip: Look for words like 'feeling', 'seems like', 'sounds like' — these signal empathetic responses! 👂",
  ],
  activity: [
    "For the activity, listen to the audio at least twice! First for facts, second for emotions. Then write your analysis. 🎧",
    "Activity tip: Focus on what the speaker is FEELING, not just what happened. Keywords like 'overwhelmed', 'alone', 'worried' matter! 💬",
  ],
  default: [
    "Great question! I'm specialized in listening skills. Try asking me: 'Give me tips', 'What is active listening?', or 'How to improve my score?' 😊",
    "I'm not sure about that, but I can help you with listening tips and strategies! Try 'Give me a tip' or 'What is empathy?' 🤔",
  ],
};

function getResponse(input) {
  const lower = input.toLowerCase();
  for (const [key, triggers] of Object.entries(BOT_RESPONSES)) {
    if (triggers.some(t => lower.includes(t))) {
      const arr = RESPONSES[key];
      return arr[Math.floor(Math.random() * arr.length)];
    }
  }
  return RESPONSES.default[Math.floor(Math.random() * RESPONSES.default.length)];
}

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: "Hi! 👋 I'm your Listening Coach. Ask me anything about effective listening, tips, or this game!" }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  useEffect(() => {
    const handleTrigger = (e) => {
      setOpen(true);
      if (e.detail?.message) {
        // Delay slightly to feel natural
        setTimeout(() => {
          setMessages(prev => [...prev, { from: 'bot', text: e.detail.message }]);
        }, 300);
      }
    };
    window.addEventListener('chatbot-trigger', handleTrigger);
    return () => window.removeEventListener('chatbot-trigger', handleTrigger);
  }, []);

  const sendMessage = (text) => {
    const userMsg = text || input.trim();
    if (!userMsg) return;
    setInput('');
    setMessages(prev => [...prev, { from: 'user', text: userMsg }]);
    setTyping(true);
    setTimeout(() => {
      const reply = getResponse(userMsg);
      setMessages(prev => [...prev, { from: 'bot', text: reply }]);
      setTyping(false);
    }, 800 + Math.random() * 400);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const quickReplies = ['Give me a tip 💡', 'What is active listening?', 'How to improve?'];

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(o => !o)}
        title="Chat with Listening Coach"
        style={{
          position: 'fixed', bottom: '28px', left: '28px', zIndex: 2000,
          width: '58px', height: '58px', borderRadius: '50%', border: 'none',
          background: open ? 'var(--blue)' : 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
          color: 'white', fontSize: '1.5rem', cursor: 'pointer',
          boxShadow: '0 6px 25px rgba(37,99,235,0.45)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
          transform: open ? 'rotate(0deg) scale(1.05)' : 'rotate(0deg)',
          animation: open ? 'none' : 'chatPulse 2.5s ease-in-out infinite',
        }}
      >
        {open ? '✕' : '💬'}
      </button>

      {/* Chat Panel */}
      {open && (
        <div style={{
          position: 'fixed', bottom: '100px', left: '28px', zIndex: 1999,
          width: '320px', background: 'white',
          borderRadius: '20px', boxShadow: '0 20px 60px rgba(0,0,0,0.18)',
          border: '1px solid var(--border-light)',
          display: 'flex', flexDirection: 'column', overflow: 'hidden',
          animation: 'slideUpChat 0.3s cubic-bezier(0.4,0,0.2,1)',
          maxHeight: '480px',
        }}>
          {/* Header */}
          <div style={{
            background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)',
            padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem'
          }}>
            <div style={{
              width: '38px', height: '38px', borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)', display: 'flex',
              alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0
            }}>🎓</div>
            <div>
              <div style={{ color: 'white', fontWeight: '700', fontSize: '0.95rem' }}>Listening Coach</div>
              <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span style={{ width: '7px', height: '7px', background: '#4ade80', borderRadius: '50%', display: 'inline-block' }}></span>
                Online now
              </div>
            </div>
          </div>

          {/* Messages */}
          <div style={{
            flex: 1, overflowY: 'auto', padding: '1rem',
            display: 'flex', flexDirection: 'column', gap: '0.75rem',
            scrollbarWidth: 'none',
          }}>
            {messages.map((msg, i) => (
              <div key={i} style={{
                display: 'flex', justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start',
                animation: 'fadeIn 0.25s ease-out'
              }}>
                <div style={{
                  maxWidth: '82%', padding: '0.65rem 0.9rem',
                  borderRadius: msg.from === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                  background: msg.from === 'user' ? 'linear-gradient(135deg, #3b82f6, #1d4ed8)' : '#f1f5f9',
                  color: msg.from === 'user' ? 'white' : 'var(--text-main)',
                  fontSize: '0.85rem', lineHeight: '1.5', whiteSpace: 'pre-line',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                }}>
                  {msg.text}
                </div>
              </div>
            ))}
            {typing && (
              <div style={{ display: 'flex', gap: '4px', padding: '0.5rem 0.75rem', background: '#f1f5f9', borderRadius: '16px 16px 16px 4px', width: 'fit-content', animation: 'fadeIn 0.2s ease' }}>
                {[0,1,2].map(i => (
                  <div key={i} style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#94a3b8', animation: `dotBounce 1s ease-in-out ${i * 0.2}s infinite` }}></div>
                ))}
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick Replies */}
          {messages.length <= 2 && (
            <div style={{ padding: '0 1rem 0.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {quickReplies.map((qr, i) => (
                <button key={i} onClick={() => sendMessage(qr)} style={{
                  background: 'white', border: '1px solid var(--border-light)',
                  color: 'var(--blue)', padding: '0.35rem 0.75rem', borderRadius: '20px',
                  fontSize: '0.75rem', cursor: 'pointer', fontWeight: '600',
                  transition: 'all 0.2s ease',
                }}
                  onMouseEnter={e => { e.target.style.background = 'var(--blue)'; e.target.style.color = 'white'; }}
                  onMouseLeave={e => { e.target.style.background = 'white'; e.target.style.color = 'var(--blue)'; }}
                >{qr}</button>
              ))}
            </div>
          )}

          {/* Input */}
          <div style={{
            padding: '0.75rem 1rem', borderTop: '1px solid var(--border-light)',
            display: 'flex', gap: '0.5rem', alignItems: 'center', background: '#fafafa'
          }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Ask me anything..."
              style={{
                flex: 1, padding: '0.6rem 0.9rem', borderRadius: '20px',
                border: '1px solid var(--border-light)', fontSize: '0.85rem',
                background: 'white', color: 'var(--text-main)', outline: 'none',
              }}
            />
            <button onClick={() => sendMessage()} disabled={!input.trim()} style={{
              width: '36px', height: '36px', borderRadius: '50%', border: 'none',
              background: input.trim() ? 'var(--blue)' : '#e2e8f0',
              color: 'white', cursor: input.trim() ? 'pointer' : 'default',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.9rem', flexShrink: 0, transition: 'all 0.2s ease',
            }}>➤</button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes chatPulse {
          0%, 100% { box-shadow: 0 6px 25px rgba(37,99,235,0.45); }
          50% { box-shadow: 0 6px 35px rgba(37,99,235,0.7), 0 0 0 8px rgba(37,99,235,0.1); }
        }
        @keyframes slideUpChat {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes dotBounce {
          0%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-6px); }
        }
      `}</style>
    </>
  );
};

export default ChatBot;
