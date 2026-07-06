import { useState, useRef, useCallback, useEffect } from 'react';

/**
 * useStopwatch
 * ------------
 * Encapsulates all stopwatch logic: start, stop (pause), resume, reset.
 *
 * ACCURACY NOTE: Rather than incrementing a counter by a fixed amount every
 * tick (which drifts under load), we record the real start timestamp
 * (Date.now()) and continuously recompute elapsed = now - startTimestamp +
 * accumulatedTime. This keeps the displayed time accurate to the system
 * clock regardless of how often the interval actually fires.
 *
 * MULTIPLE INTERVALS: `intervalRef` guarantees only one setInterval can ever
 * be active — `start()` bails out early if a ref is already set, and every
 * path that stops the timer clears it.
 */
export const useStopwatch = () => {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const intervalRef = useRef(null);
  const startTimestampRef = useRef(0); // when the current "running" segment began
  const accumulatedRef = useRef(0); // total elapsed time from all previous segments

  const tick = useCallback(() => {
    const now = Date.now();
    setElapsedMs(accumulatedRef.current + (now - startTimestampRef.current));
  }, []);

  const start = useCallback(() => {
    if (intervalRef.current) return; // already running — prevent duplicate intervals

    startTimestampRef.current = Date.now();
    setIsRunning(true);
    // Update every 10ms for smooth millisecond display
    intervalRef.current = setInterval(tick, 10);
  }, [tick]);

  const stop = useCallback(() => {
    if (!intervalRef.current) return;

    clearInterval(intervalRef.current);
    intervalRef.current = null;

    // Fold the just-finished segment into the accumulated total
    accumulatedRef.current += Date.now() - startTimestampRef.current;
    setElapsedMs(accumulatedRef.current);
    setIsRunning(false);
  }, []);

  // "Resume" is just start() again — the accumulated time is already preserved
  const resume = useCallback(() => {
    start();
  }, [start]);

  const reset = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    accumulatedRef.current = 0;
    startTimestampRef.current = 0;
    setElapsedMs(0);
    setIsRunning(false);
  }, []);

  // Safety net: clear any running interval if the component unmounts
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return { elapsedMs, isRunning, start, stop, resume, reset };
};

/**
 * formatTime
 * ----------
 * Converts a millisecond count into HH:MM:SS:MS display segments.
 */
export const formatTime = (ms) => {
  const hours = Math.floor(ms / 3600000);
  const minutes = Math.floor((ms % 3600000) / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const milliseconds = Math.floor((ms % 1000) / 10); // display 2-digit centiseconds

  const pad = (num, len = 2) => String(num).padStart(len, '0');

  return {
    hours: pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds),
    milliseconds: pad(milliseconds),
  };
};
