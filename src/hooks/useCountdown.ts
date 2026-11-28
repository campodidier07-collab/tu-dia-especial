import { useEffect, useState } from 'react';

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isUnlocked: boolean;
  totalSecondsLeft: number;
}

function computeParts(targetMs: number): CountdownState {
  const diffMs = Math.max(0, targetMs - Date.now());
  const totalSecondsLeft = Math.ceil(diffMs / 1000);
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
  const seconds = Math.floor((diffMs / 1000) % 60);

  return {
    days,
    hours,
    minutes,
    seconds,
    isUnlocked: diffMs <= 0,
    totalSecondsLeft,
  };
}

/**
 * Strictly counts down to the configured ISO target date/time; the gift stays
 * locked until the countdown reaches 00:00:00:00.
 */
export function useCountdown(targetDateIso: string): CountdownState {
  const parsed = Date.parse(targetDateIso);
  const targetMs = Number.isNaN(parsed) ? Date.now() : parsed;
  const [parts, setParts] = useState<CountdownState>(() => computeParts(targetMs));

  useEffect(() => {
    setParts(computeParts(targetMs));
    const id = window.setInterval(() => {
      setParts(computeParts(targetMs));
    }, 250);
    return () => window.clearInterval(id);
  }, [targetMs]);

  return parts;
}
