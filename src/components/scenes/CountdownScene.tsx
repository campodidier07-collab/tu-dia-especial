import { Hourglass, Lock, Sparkles } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../config/birthday';
import { CountdownState } from '../../hooks/useCountdown';
import { FlankedAction, FlankedEyebrow } from '../NeonOrnaments';

interface CountdownSceneProps {
  countdown: CountdownState;
  onUnlockContinue: () => void;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function formatRemaining(days: number, hours: number, minutes: number, seconds: number): string {
  if (days > 0) return `Faltan ${days}d ${pad2(hours)}h ${pad2(minutes)}m`;
  if (hours > 0) return `Faltan ${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}`;
  return `Faltan ${pad2(minutes)}:${pad2(seconds)}`;
}

/**
 * Scene 1: Locked countdown gate matching Mockup 1, unlocking strictly when
 * the real target time reaches 00:00:00:00.
 */
export function CountdownScene({ countdown, onUnlockContinue }: CountdownSceneProps) {
  const { countdown: copy } = BIRTHDAY_CONFIG;
  const { days, hours, minutes, seconds, isUnlocked, totalSecondsLeft } = countdown;

  const isFinalSeconds = !isUnlocked && totalSecondsLeft <= 10;
  const units = [
    { label: 'Días', value: pad2(days), pulse: false },
    { label: 'Horas', value: pad2(hours), pulse: false },
    { label: 'Minutos', value: pad2(minutes), pulse: false },
    { label: 'Segundos', value: pad2(seconds), pulse: isFinalSeconds },
  ];

  return (
    <section className="countdown-scene" aria-label="Cuenta regresiva">
      <FlankedEyebrow text={copy.eyebrow} />

      <h1 className="display-title display-title--italic countdown-title">
        <span>{copy.titleLine1}</span>
        <span className="countdown-title__subline">{copy.titleLine2}</span>
      </h1>

      <p className="subtitle-italic">{copy.subtitle}</p>

      <div className="countdown-grid" role="timer" aria-live="off">
        {units.map((unit, idx) => (
          <div key={unit.label} className="countdown-item">
            <div className="countdown-unit">
              <div className={`countdown-card ${unit.pulse ? 'countdown-card--pulse' : ''}`}>
                <span className="countdown-digits">{unit.value}</span>
              </div>
              <span className="countdown-label">{unit.label}</span>
            </div>
            {idx < units.length - 1 && (
              <span className="countdown-colon" aria-hidden="true">
                :
              </span>
            )}
          </div>
        ))}
      </div>

      <p className="countdown-status">
        {isUnlocked ? (
          <>
            <Sparkles size={16} className="countdown-status__icon" aria-hidden="true" />
            <span>{copy.unlockedStatus}</span>
            <Sparkles size={16} className="countdown-status__icon" aria-hidden="true" />
          </>
        ) : (
          <>
            <Hourglass size={15} className="countdown-status__icon" aria-hidden="true" />
            <span>{copy.waitingStatus}</span>
          </>
        )}
      </p>

      {isUnlocked ? (
        <FlankedAction>
          <button type="button" className="pill-btn pill-btn--primary" onClick={onUnlockContinue}>
            <Sparkles size={14} aria-hidden="true" />
            <span>{copy.unlockedButton}</span>
            <Sparkles size={14} aria-hidden="true" />
          </button>
        </FlankedAction>
      ) : (
        <>
          <FlankedAction>
            <button type="button" className="pill-btn pill-btn--locked" disabled aria-disabled="true">
              <Lock size={13} aria-hidden="true" />
              <span>{copy.lockedButton}</span>
              <Lock size={13} aria-hidden="true" />
            </button>
          </FlankedAction>

          <div className="flanked-row">
            <span className="flanked-line flanked-line--left" aria-hidden="true" />
            <p className="countdown-remaining">{formatRemaining(days, hours, minutes, seconds)}</p>
            <span className="flanked-line flanked-line--right" aria-hidden="true" />
          </div>
        </>
      )}
    </section>
  );
}
