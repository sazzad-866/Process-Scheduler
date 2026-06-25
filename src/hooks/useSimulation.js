import { useState, useEffect, useRef, useCallback } from 'react';

const BASE_INTERVAL = 800; // ms at 1x speed

/**
 * Simulation playback engine for step-by-step CPU scheduling animation.
 */
export function useSimulation(timeline) {
  const [currentStep, setCurrentStep] = useState(0);
  const [status, setStatus] = useState('idle'); // idle | playing | paused | completed
  const [speed, setSpeed] = useState(1);
  const intervalRef = useRef(null);

  const totalSteps = timeline?.length ?? 0;
  const isAtEnd = currentStep >= totalSteps - 1;

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    clearTimer();
    setCurrentStep(0);
    setStatus('idle');
  }, [clearTimer]);

  const stepForward = useCallback(() => {
    if (!timeline || timeline.length === 0) return;
    setCurrentStep((prev) => {
      const next = Math.min(prev + 1, timeline.length - 1);
      if (next >= timeline.length - 1) {
        clearTimer();
        setStatus('completed');
      }
      return next;
    });
  }, [timeline, clearTimer]);

  const play = useCallback(() => {
    if (!timeline || timeline.length === 0) return;
    if (isAtEnd) {
      setCurrentStep(0);
    }
    setStatus('playing');
  }, [timeline, isAtEnd]);

  const pause = useCallback(() => {
    clearTimer();
    setStatus('paused');
  }, [clearTimer]);

  const resume = useCallback(() => {
    if (!timeline || timeline.length === 0) return;
    if (!isAtEnd) setStatus('playing');
  }, [timeline, isAtEnd]);

  // Auto-advance when playing
  useEffect(() => {
    clearTimer();

    if (status !== 'playing' || !timeline || timeline.length === 0) return;

    const interval = BASE_INTERVAL / speed;
    intervalRef.current = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= timeline.length - 1) {
          clearTimer();
          setStatus('completed');
          return prev;
        }
        return prev + 1;
      });
    }, interval);

    return clearTimer;
  }, [status, speed, timeline, clearTimer]);

  const currentState = timeline?.[currentStep] ?? null;

  return {
    currentStep,
    currentState,
    totalSteps,
    status,
    speed,
    setSpeed,
    isAtEnd,
    play,
    pause,
    resume,
    stepForward,
    reset,
    setCurrentStep,
  };
}
