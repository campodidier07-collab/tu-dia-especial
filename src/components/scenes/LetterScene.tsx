import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Gift, Heart } from 'lucide-react';
import { BIRTHDAY_CONFIG, LetterParagraph } from '../../config/birthday';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { FlankedAction, HeartDivider } from '../NeonOrnaments';

interface LetterSceneProps {
  onNext: () => void;
}

interface IndexedParagraph {
  text: string;
  style: 'normal' | 'strong' | 'italic';
  start: number;
  end: number;
}

function buildIndexedParagraphs(paragraphs: LetterParagraph[]): {
  items: IndexedParagraph[];
  totalLength: number;
} {
  const items: IndexedParagraph[] = [];
  let cursor = 0;
  paragraphs.forEach((raw, idx) => {
    const text = typeof raw === 'string' ? raw : raw.text;
    const style = typeof raw === 'string' ? 'normal' : (raw.style ?? 'normal');
    const start = cursor;
    const end = start + text.length;
    items.push({ text, style, start, end });
    cursor = idx < paragraphs.length - 1 ? end + 2 : end;
  });
  return { items, totalLength: cursor };
}

/**
 * Scene 4: Neon-bordered letter card with lilac-to-cyan gradient scrollbar and
 * typewriter animation that writes continuously while keeping scroll manual.
 */
export function LetterScene({ onNext }: LetterSceneProps) {
  const { letter } = BIRTHDAY_CONFIG;
  const reducedMotion = useReducedMotion();

  const { items: indexedParagraphs, totalLength } = useMemo(
    () => buildIndexedParagraphs(letter.paragraphs),
    [letter.paragraphs],
  );
  const [charCount, setCharCount] = useState(() => (reducedMotion ? totalLength : 0));

  const isFinished = charCount >= totalLength;

  useEffect(() => {
    if (reducedMotion) {
      setCharCount(totalLength);
      return;
    }
    setCharCount(0);
    const interval = window.setInterval(() => {
      setCharCount((prev) => {
        if (prev >= totalLength) {
          window.clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, letter.typingSpeedMs);

    return () => window.clearInterval(interval);
  }, [totalLength, letter.typingSpeedMs, reducedMotion]);

  const visibleParagraphs = indexedParagraphs.filter(
    (para, idx) => idx === 0 || charCount > para.start,
  );

  return (
    <section className="letter-scene" aria-label="Carta de cumpleaños">
      <h1 className="display-title display-title--italic letter-heading">{letter.title}</h1>
      <HeartDivider variant="filled" />

      <div className="glass-card letter-card">
        <div className="letter-card__topbar">
          <span className="letter-quote" aria-hidden="true">
            “
          </span>

          {!isFinished && (
            <button
              type="button"
              className="letter-skip-btn"
              onClick={() => setCharCount(totalLength)}
            >
              Ver completa
            </button>
          )}
        </div>

        <div
          className="letter-scroll"
          tabIndex={0}
          aria-label="Contenido de la carta"
        >
          <p className="letter-greeting">
            <span>{letter.greeting}</span>
            <Heart size={15} fill="currentColor" style={{ color: 'var(--neon-lilac)' }} aria-hidden="true" />
          </p>

          <div className="letter-body">
            {visibleParagraphs.map((para, idx) => {
              const isLastVisible = idx === visibleParagraphs.length - 1;
              const sliceLen = Math.max(0, charCount - para.start);
              const visibleText = para.text.slice(0, sliceLen);
              const styleClass =
                para.style === 'strong'
                  ? 'letter-paragraph--strong'
                  : para.style === 'italic'
                    ? 'letter-paragraph--italic'
                    : '';

              return (
                <p key={para.start} className={`letter-paragraph ${styleClass}`.trim()}>
                  {visibleText}
                  {isLastVisible && !isFinished && <span className="letter-cursor" aria-hidden="true" />}
                </p>
              );
            })}
          </div>
        </div>
      </div>

      <div className="letter-cta-wrap">
        {isFinished && (
          <FlankedAction>
            <button type="button" className="pill-btn" onClick={onNext}>
              <Gift size={14} aria-hidden="true" />
              <span>{letter.cta}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </FlankedAction>
        )}
      </div>
    </section>
  );
}
