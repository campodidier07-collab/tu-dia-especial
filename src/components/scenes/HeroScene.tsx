import { BIRTHDAY_CONFIG } from '../../config/birthday';
import { FlankedAction, FlankedEyebrow, PolaroidHeartBadge } from '../NeonOrnaments';

interface HeroSceneProps {
  onNext: () => void;
}

/**
 * Scene 3: Editorial title with a swirling orbital light ring, framed by 6
 * neon-backlit Polaroids with top-left heart badges.
 */
export function HeroScene({ onNext }: HeroSceneProps) {
  const { hero } = BIRTHDAY_CONFIG;

  return (
    <section className="hero-scene" aria-label="Portada especial">
      {hero.floatingPhotos.slice(0, 6).map((photo, index) => (
        <div key={photo.src + index} className={`hero-polaroid hero-polaroid--${index}`} aria-hidden="true">
          <div className="polaroid">
            <PolaroidHeartBadge />
            <div className="polaroid__media">
              <img src={photo.src} alt="" loading="eager" />
            </div>
          </div>
        </div>
      ))}

      <div className="hero-center">
        <FlankedEyebrow text={hero.eyebrow} />

        <div className="hero-title-wrap">
          <svg className="hero-orbit-svg" viewBox="0 0 520 230" aria-hidden="true">
            <defs>
              <linearGradient id="heroOrbitGrad" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#c084fc" stopOpacity="0.1" />
                <stop offset="35%" stopColor="#8b5cf6" stopOpacity="0.7" />
                <stop offset="85%" stopColor="#38bdf8" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.25" />
              </linearGradient>
            </defs>
            <ellipse
              cx="260"
              cy="122"
              rx="236"
              ry="58"
              transform="rotate(-9 260 122)"
              fill="none"
              stroke="url(#heroOrbitGrad)"
              strokeWidth="1.7"
            />
            <path
              d="M476 74 L480 86 L492 90 L480 94 L476 106 L472 94 L460 90 L472 86 Z"
              fill="#e9d5ff"
            />
          </svg>

          <h1 className="display-title hero-title">
            <span>{hero.titleLine1}</span>
            <span>{hero.titleLine2}</span>
          </h1>
        </div>

        <p className="subtitle-italic">{hero.subtitle}</p>

        <FlankedAction>
          <button type="button" className="pill-btn" onClick={onNext}>
            <span className="eyebrow__spark" aria-hidden="true">✦</span>
            <span>{hero.cta}</span>
            <span className="eyebrow__spark" aria-hidden="true">✦</span>
          </button>
        </FlankedAction>
      </div>

      <div className="hero-mobile-strip" aria-hidden="true">
        {hero.floatingPhotos.slice(0, 3).map((photo, index) => (
          <div
            key={photo.src + index}
            className="polaroid"
            style={{ transform: `rotate(${index === 0 ? -5 : index === 1 ? 2 : 6}deg)` }}
          >
            <PolaroidHeartBadge />
            <div className="polaroid__media">
              <img src={photo.src} alt="" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
