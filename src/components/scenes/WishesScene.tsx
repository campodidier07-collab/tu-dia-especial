import { ArrowRight, Heart } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../config/birthday';
import { NeonHeartIcon } from '../NeonOrnaments';

interface WishesSceneProps {
  onNext: () => void;
}

/**
 * Scene 7: Neon purple-to-cyan gradient-bordered wishes card with a glowing
 * outline heart perched on its top border, matching Mockup 7.
 */
export function WishesScene({ onNext }: WishesSceneProps) {
  const { wishes } = BIRTHDAY_CONFIG;

  return (
    <section className="wishes-scene" aria-label="Deseos de cumpleaños">
      <div className="glass-card wishes-card">
        <div className="wishes-top-heart" aria-hidden="true">
          <NeonHeartIcon size={22} />
        </div>

        <h1 className="display-title display-title--italic wishes-title">{wishes.title}</h1>

        <p className="wishes-subtitle">
          <span>{wishes.subtitle}</span>
          <Heart size={15} fill="currentColor" style={{ color: 'var(--neon-lilac)' }} aria-hidden="true" />
        </p>

        <p className="wishes-body">{wishes.body}</p>

        <div className="flanked-row" aria-hidden="true">
          <span className="flanked-line flanked-line--left" />
          <div className="wishes-heart-badge">
            <Heart size={18} fill="currentColor" />
          </div>
          <span className="flanked-line flanked-line--right" />
        </div>

        <button type="button" className="pill-btn pill-btn--primary" onClick={onNext}>
          <span>{wishes.cta}</span>
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
