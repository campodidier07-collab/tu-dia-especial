import { useEffect, useState } from 'react';
import { Heart, RotateCcw } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../config/birthday';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { FlankedAction, HeartDivider } from '../NeonOrnaments';

interface FinaleSceneProps {
  onReplay: () => void;
}

/**
 * Scene 8: Kinetic cycling italic serif headline with horizontal starlight
 * flare divider beneath it, friendship sign-off, and flanked replay button.
 */
export function FinaleScene({ onReplay }: FinaleSceneProps) {
  const { finale } = BIRTHDAY_CONFIG;
  const reducedMotion = useReducedMotion();
  const phrases = finale.rotatingTitles;

  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(() => (reducedMotion ? phrases[0].length : 0));
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIdx % phrases.length];
    if (reducedMotion) {
      setCharCount(current.length);
      return;
    }

    let delay = isDeleting ? 48 : 88;

    if (!isDeleting && charCount === current.length) {
      delay = 1750;
    } else if (isDeleting && charCount === 0) {
      delay = 320;
    }

    const id = window.setTimeout(() => {
      if (!isDeleting && charCount < current.length) {
        setCharCount((c) => c + 1);
      } else if (!isDeleting && charCount === current.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setIsDeleting(false);
        setPhraseIdx((idx) => (idx + 1) % phrases.length);
      }
    }, delay);

    return () => window.clearTimeout(id);
  }, [charCount, isDeleting, phraseIdx, phrases, reducedMotion]);

  const displayedTitle = phrases[phraseIdx % phrases.length].slice(0, charCount);

  return (
    <section className="finale-scene" aria-label="Cierre especial">
      <HeartDivider variant="outline" wide />

      <div className="finale-headline-block">
        <h1 className="display-title display-title--italic finale-headline" aria-live="polite">
          <span>{displayedTitle}</span>
          <span className="finale-cursor" aria-hidden="true" />
        </h1>
        <span className="finale-flare-divider" aria-hidden="true" />
      </div>

      <div className="finale-copy">
        <p className="subtitle-italic">{finale.line1}</p>
        <p className="subtitle-italic">{finale.line2}</p>
      </div>

      <p className="finale-signoff">
        <span>{finale.signOff}</span>
        <Heart size={18} fill="currentColor" style={{ color: 'var(--neon-lilac)' }} aria-hidden="true" />
      </p>

      <FlankedAction>
        <button type="button" className="pill-btn" onClick={onReplay}>
          <RotateCcw size={13} aria-hidden="true" />
          <span>{finale.replayCta}</span>
        </button>
      </FlankedAction>
    </section>
  );
}
