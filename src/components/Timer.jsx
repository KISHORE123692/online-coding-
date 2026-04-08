import React, { useEffect } from 'react';
import { useCodingContext } from '../context/CodingContext';
import { Clock, Play, Square } from 'lucide-react';

const Timer = () => {
  const { timerActive, setTimerActive, timeElapsed, setTimeElapsed } = useCodingContext();

  useEffect(() => {
    let interval = null;
    if (timerActive) {
      interval = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timerActive, setTimeElapsed]);

  const toggleTimer = () => {
    setTimerActive(!timerActive);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--bg-tertiary)', padding: '0.4rem 1rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
      <Clock size={16} color="var(--text-secondary)" />
      <span style={{ fontFamily: 'var(--font-code)', fontWeight: '600', color: timerActive ? 'var(--accent-color)' : 'var(--text-primary)', width: '50px' }}>
        {formatTime(timeElapsed)}
      </span>
      <button 
        onClick={toggleTimer}
        style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: timerActive ? 'var(--error-color)' : 'var(--success-color)' }}
      >
        {timerActive ? <Square size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
      </button>
    </div>
  );
};

export default Timer;
