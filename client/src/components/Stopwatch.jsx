import { useEffect, useRef } from 'react';
import toast from 'react-hot-toast';
import { FiPlay, FiPause, FiRotateCcw } from 'react-icons/fi';
import { useStopwatch, formatTime } from '../hooks/useStopwatch';
import { saveStopwatchTime } from '../services/authService';
import { useAuth } from '../hooks/useAuth';

/**
 * Stopwatch
 * ---------
 * The core feature of the app. Renders a circular "chronograph bezel"
 * (the design's signature element) around a monospace digital readout,
 * with Start / Stop / Resume / Reset controls.
 *
 * On Stop, the elapsed segment is persisted to MongoDB via
 * saveStopwatchTime so total usage time survives across sessions.
 */
const Stopwatch = () => {
  const { elapsedMs, isRunning, start, stop, resume, reset } = useStopwatch();
  const { updateLocalUser } = useAuth();
  const lastSavedRef = useRef(0); // tracks how much of elapsedMs has already been persisted

  const { hours, minutes, seconds, milliseconds } = formatTime(elapsedMs);

  const handleStop = async () => {
    stop();
  };

  // Persist newly-accumulated time to the backend whenever the timer stops
  useEffect(() => {
    if (!isRunning && elapsedMs > lastSavedRef.current) {
      const delta = elapsedMs - lastSavedRef.current;
      lastSavedRef.current = elapsedMs;

      saveStopwatchTime(delta)
        .then((data) => {
          updateLocalUser({ totalStopwatchTime: data.totalStopwatchTime });
        })
        .catch(() => {
          // Non-critical — don't interrupt the user's timing session over a save failure
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning]);

  const handleReset = () => {
    reset();
    lastSavedRef.current = 0;
    toast.success('Stopwatch reset');
  };

  // Generate tick marks for the analog-style bezel ring (60 ticks, like a real chronograph)
  const ticks = Array.from({ length: 60 }, (_, i) => i);

  return (
    <div className="glass-card p-8 sm:p-10 flex flex-col items-center gap-8">
      {/* Circular bezel with tick marks — the signature visual element */}
      <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
        <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full">
          {ticks.map((i) => {
            const isMajor = i % 5 === 0;
            const angle = (i * 6 * Math.PI) / 180;
            const outerR = 96;
            const innerR = isMajor ? 86 : 91;
            const x1 = 100 + outerR * Math.sin(angle);
            const y1 = 100 - outerR * Math.cos(angle);
            const x2 = 100 + innerR * Math.sin(angle);
            const y2 = 100 - innerR * Math.cos(angle);
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={isMajor ? '#22D3EE' : 'rgba(255,255,255,0.25)'}
                strokeWidth={isMajor ? 2 : 1}
                strokeLinecap="round"
              />
            );
          })}
          {/* Progress arc — sweeps once per second for a "live" sense of motion */}
          <circle
            cx="100"
            cy="100"
            r="96"
            fill="none"
            stroke="url(#sweepGradient)"
            strokeWidth="2"
            strokeDasharray={`${(Number(seconds) / 60) * 603}, 603`}
            strokeLinecap="round"
            transform="rotate(-90 100 100)"
            opacity={isRunning ? 1 : 0.3}
          />
          <defs>
            <linearGradient id="sweepGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#A78BFA" />
            </linearGradient>
          </defs>
        </svg>

        {/* Digital readout */}
        <div className="flex flex-col items-center z-10">
          <div className="font-mono text-3xl sm:text-4xl font-semibold tracking-tight flex items-baseline gap-1">
            <span>{hours}</span>
            <span className="text-accent-cyan">:</span>
            <span>{minutes}</span>
            <span className="text-accent-cyan">:</span>
            <span>{seconds}</span>
            <span className="text-accent-violet text-xl sm:text-2xl">:{milliseconds}</span>
          </div>
          <span className="text-xs uppercase tracking-[0.2em] text-slate-500 mt-2">
            {isRunning ? 'Running' : elapsedMs > 0 ? 'Paused' : 'Ready'}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {!isRunning ? (
          <button
            onClick={elapsedMs > 0 ? resume : start}
            className="btn-primary flex items-center gap-2"
          >
            <FiPlay size={18} /> {elapsedMs > 0 ? 'Resume' : 'Start'}
          </button>
        ) : (
          <button onClick={handleStop} className="btn-secondary flex items-center gap-2 !border-stop/40 text-stop">
            <FiPause size={18} /> Stop
          </button>
        )}

        <button
          onClick={handleReset}
          disabled={elapsedMs === 0 && !isRunning}
          className="btn-secondary flex items-center gap-2"
        >
          <FiRotateCcw size={18} /> Reset
        </button>
      </div>
    </div>
  );
};

export default Stopwatch;
