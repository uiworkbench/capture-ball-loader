import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import './CaptureBallLoader.css';

export default function CaptureBallLoader({
  theme = 'light',
  autoPlay = false,
  onDemoPointer,
}) {
  const [phase, setPhase] = useState('ready'); // 'ready' | 'throwing' | 'shaking' | 'caught'
  const [progress, setProgress] = useState(0);
  const [flash, setFlash] = useState(false);
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  const schedule = (fn, ms) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  const startThrow = () => {
    if (phase === 'throwing' || phase === 'shaking') return;
    clearTimers();
    setPhase('throwing');
    setProgress(18);
    setFlash(false);

    schedule(() => {
      setFlash(true);
      setProgress(34);
    }, 680);

    schedule(() => {
      setFlash(false);
      setPhase('shaking');
      setProgress(52);
    }, 840);

    schedule(() => setProgress(74), 1550);
    schedule(() => setProgress(92), 2250);

    schedule(() => {
      setPhase('caught');
      setProgress(100);
    }, 2950);
  };

  const reset = () => {
    clearTimers();
    setPhase('ready');
    setProgress(0);
    setFlash(false);
  };

  useEffect(() => {
    if (!autoPlay) {
      onDemoPointer?.({ visible: false, x: 50, y: 50, clicking: false });
      return undefined;
    }

    let loopTimer = null;
    const runCycle = () => {
      reset();
      onDemoPointer?.({ visible: true, x: 75, y: 76, clicking: false });

      const t1 = setTimeout(() => {
        onDemoPointer?.({ visible: true, x: 78, y: 78, clicking: true });
        startThrow();
      }, 600);

      const t2 = setTimeout(() => {
        onDemoPointer?.({ visible: false, x: 78, y: 78, clicking: false });
      }, 950);

      loopTimer = setTimeout(runCycle, 5400);
      timersRef.current.push(t1, t2);
    };

    runCycle();
    return () => {
      clearTimers();
      clearTimeout(loopTimer);
    };
  }, [autoPlay]);

  const targetHidden = phase === 'shaking' || phase === 'caught';

  return (
    <div className="cbl-card" data-theme={theme} data-phase={phase}>
      <div className="cbl-header">
        <span className="cbl-title">Capture Orb Loader</span>
        <span className="cbl-badge" data-phase={phase}>
          {phase === 'caught' ? '100% CAPTURED' : `${progress}%`}
        </span>
      </div>

      <div className="cbl-arena">
        <div className="cbl-pad" />

        <div className="cbl-target" data-hidden={targetHidden}>
          <Sparkles size={20} />
        </div>

        <div className="cbl-flash" data-active={flash} />

        {phase === 'caught' && (
          <div className="cbl-stars">
            <Sparkles size={15} />
            <Sparkles size={19} />
            <Sparkles size={15} />
          </div>
        )}

        <div className="cbl-ball-wrap" data-phase={phase}>
          <svg className="cbl-ball-svg" viewBox="0 0 64 64">
            <circle cx="32" cy="32" r="28" fill="#ffffff" stroke="#18181b" strokeWidth="4" />
            <path
              d="M 4 32 A 28 28 0 0 1 60 32 Z"
              fill="#ef4444"
              stroke="#18181b"
              strokeWidth="4"
            />
            <line x1="4" y1="32" x2="60" y2="32" stroke="#18181b" strokeWidth="4.5" />
            <circle cx="32" cy="32" r="9.5" fill="#ffffff" stroke="#18181b" strokeWidth="4" />
            <circle
              className="cbl-core-led"
              cx="32"
              cy="32"
              r="4.2"
              fill={phase === 'caught' ? '#10b981' : '#ffffff'}
            />
          </svg>
        </div>
      </div>

      <div className="cbl-track">
        <div className="cbl-bar" style={{ width: `${progress}%` }} />
      </div>

      <div className="cbl-footer">
        <span className="cbl-status-text">
          {phase === 'ready' && 'Ready to throw'}
          {phase === 'throwing' && 'Throwing capture orb...'}
          {phase === 'shaking' && 'Securing payload...'}
          {phase === 'caught' && 'Gotcha! App ready'}
        </span>

        {phase === 'caught' ? (
          <button type="button" className="cbl-btn" onClick={reset}>
            <RotateCcw size={13} />
            Throw Again
          </button>
        ) : (
          <button type="button" className="cbl-btn" onClick={startThrow}>
            {phase === 'ready' ? 'Throw & Load' : 'Loading...'}
          </button>
        )}
      </div>
    </div>
  );
}
