import React, { useState } from 'react';
import Simulation from './components/Simulation';
import Quiz from './components/Quiz';
import Activity from './components/Activity';
import Dashboard from './components/Dashboard';
import Landing from './components/Landing';
import Rules from './components/Rules';
import logo from './assets/image.png';
import './index.css';

function App() {
  const [appState, setAppState] = useState('landing');
  const [activeTab, setActiveTab] = useState('simulation');
  const [simulationData, setSimulationData] = useState({ score: 0, total: 3 });
  const [quizData, setQuizData] = useState({ score: 0, total: 4 });
  const [activityData, setActivityData] = useState({ score: 0, matchPercent: 0, isGoodListener: false });

  const updateSimulationScore = (score, total) => setSimulationData({ score, total });
  const updateQuizScore = (score, total) => setQuizData({ score, total });
  const updateActivityData = (data) => setActivityData(data);

  const renderContent = () => {
    switch (activeTab) {
      case 'simulation':
        return <Simulation onComplete={updateSimulationScore} onNext={() => setActiveTab('quiz')} />;
      case 'quiz':
        return <Quiz onComplete={updateQuizScore} onNext={() => setActiveTab('activity')} />;
      case 'activity':
        return <Activity onComplete={updateActivityData} onNext={() => setActiveTab('dashboard')} />;
      case 'dashboard':
        return <Dashboard simulationData={simulationData} quizData={quizData} activityData={activityData} />;
      default:
        return <Simulation onComplete={updateSimulationScore} onNext={() => setActiveTab('quiz')} />;
    }
  };

  if (appState === 'landing') {
    return (
      <>
        <div style={{ position: 'fixed', top: '20px', left: '30px', display: 'flex', alignItems: 'center', gap: '10px', zIndex: 3000 }}>
          <img src={logo} alt="Logo" style={{ width: '32px', height: '32px', objectFit: 'contain' }} />
          <span style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--blue)', letterSpacing: '0.5px' }}>ARAMCO</span>
        </div>
        <Landing onStart={() => setAppState('rules')} />
      </>
    );
  }

  if (appState === 'rules') {
    return (
      <>
        <div style={{ position: 'fixed', top: '20px', left: '30px', display: 'flex', alignItems: 'center', gap: '10px', zIndex: 3000 }}>
          <img src={logo} alt="Logo" style={{ width: '32px', height: '32px', objectFit: 'contain' }} />
          <span style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--blue)', letterSpacing: '0.5px' }}>ARAMCO</span>
        </div>
        <Rules onStartGame={() => setAppState('main')} />
      </>
    );
  }

  return (
    <div className="app-container">
      {/* Brand Logo Fixed */}
      <div style={{ position: 'fixed', top: '20px', left: '30px', display: 'flex', alignItems: 'center', gap: '10px', zIndex: 3000 }}>
        <img src={logo} alt="Logo" style={{ width: '35px', height: '35px', objectFit: 'contain' }} />
        <span style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--blue)', letterSpacing: '0.5px' }}>ARAMCO</span>
      </div>

      <header className="header" style={{ position: 'relative' }}>
        <h1>Effective Listening Training Game</h1>
        <p style={{ color: 'var(--text-muted)' }}>Master the art of hearing beyond words</p>
      </header>

      {/* Navbar removed for linear game flow */}

      <main>
        {renderContent()}
      </main>

      <footer style={{ textAlign: 'center', marginTop: '2rem', paddingBottom: '2rem', color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
        &copy; 2024 Effective Listening Training Game. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
