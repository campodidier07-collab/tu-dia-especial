import type { CSSProperties } from 'react';
import { Heart, Sparkles } from 'lucide-react';

interface GiftBoxProps {
  isOpening: boolean;
  onOpen: () => void;
}

const BURST_PARTICLES = [
  { tx: '-64px', ty: '-125px', delay: '20ms', rot: '-20deg', blue: false },
  { tx: '-26px', ty: '-148px', delay: '80ms', rot: '12deg', blue: true },
  { tx: '18px', ty: '-152px', delay: '40ms', rot: '-12deg', blue: false },
  { tx: '62px', ty: '-122px', delay: '100ms', rot: '22deg', blue: true },
  { tx: '-44px', ty: '-95px', delay: '140ms', rot: '-16deg', blue: true },
  { tx: '44px', ty: '-96px', delay: '160ms', rot: '18deg', blue: false },
  { tx: '0px', ty: '-172px', delay: '120ms', rot: '0deg', blue: false },
];

/**
 * Interactive neon-bordered obsidian gift box encircled by an orbital violet
 * light ring and concentric electric-blue floor reflection rings.
 */
export function GiftBox({ isOpening, onOpen }: GiftBoxProps) {
  return (
    <button
      type="button"
      className={`gift-box-btn ${isOpening ? 'gift-box-btn--opening' : ''}`}
      onClick={onOpen}
      disabled={isOpening}
      aria-label="Abrir caja de regalo"
    >
      <span className="gift-box-halo" aria-hidden="true" />

      <span className="gift-particles" aria-hidden="true">
        {BURST_PARTICLES.map((p, index) => (
          <span
            key={index}
            className={`gift-particle ${p.blue ? 'gift-particle--blue' : ''}`}
            style={
              {
                '--tx': p.tx,
                '--ty': p.ty,
                '--delay': p.delay,
                '--rot': p.rot,
              } as CSSProperties
            }
          >
            {index % 2 === 0 ? <Heart size={18} fill="currentColor" /> : <Sparkles size={16} />}
          </span>
        ))}
      </span>

      <svg className="gift-svg" viewBox="0 0 260 250" aria-hidden="true">
        <defs>
          <linearGradient id="giftBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(16, 18, 46, 0.94)" />
            <stop offset="100%" stopColor="rgba(5, 6, 18, 0.96)" />
          </linearGradient>
          <linearGradient id="giftRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e9d5ff" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
          <linearGradient id="giftStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c084fc" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
          <radialGradient id="floorGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#8b5cf6" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#020309" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Concentric floor reflection rings */}
        <ellipse cx="130" cy="212" rx="108" ry="18" fill="url(#floorGlow)" />
        <ellipse
          cx="130"
          cy="210"
          rx="94"
          ry="13"
          fill="none"
          stroke="url(#giftStroke)"
          strokeWidth="1.1"
          opacity="0.45"
        />
        <ellipse
          cx="130"
          cy="210"
          rx="62"
          ry="8"
          fill="none"
          stroke="#7dd3fc"
          strokeWidth="1.1"
          opacity="0.6"
        />

        {/* Back portion of orbital ring */}
        <path
          d="M22,146 C22,126 70,114 130,114 C190,114 238,126 238,146"
          fill="none"
          stroke="#a855f7"
          strokeWidth="1.2"
          opacity="0.35"
        />

        {/* Box Base */}
        <rect
          x="62"
          y="108"
          width="136"
          height="96"
          rx="12"
          fill="url(#giftBody)"
          stroke="url(#giftStroke)"
          strokeWidth="2"
        />
        <rect x="121" y="108" width="18" height="96" fill="url(#giftRibbon)" opacity="0.94" />
        <rect x="62" y="148" width="136" height="16" fill="url(#giftRibbon)" opacity="0.92" />

        {/* Animated Lid + Bow */}
        <g className="gift-lid">
          <rect
            x="54"
            y="82"
            width="152"
            height="32"
            rx="9"
            fill="url(#giftBody)"
            stroke="url(#giftStroke)"
            strokeWidth="2"
          />
          <rect x="121" y="82" width="18" height="32" fill="url(#giftRibbon)" />

          {/* Sculpted Bow */}
          <path
            d="M130 82 C102 50, 78 64, 94 82 C105 90, 121 84, 130 82 Z"
            fill="url(#giftRibbon)"
          />
          <path
            d="M130 82 C158 50, 182 64, 166 82 C155 90, 139 84, 130 82 Z"
            fill="url(#giftRibbon)"
          />
          <path
            d="M124 82 L106 105 M136 82 L154 105"
            stroke="#c084fc"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="130" cy="80" r="8.5" fill="#f8f6ff" />
        </g>

        {/* Front sweeping orbital light ring */}
        <path
          d="M22,146 C22,168 70,180 130,180 C190,180 238,168 238,146"
          fill="none"
          stroke="url(#giftStroke)"
          strokeWidth="1.6"
          opacity="0.78"
        />
      </svg>
    </button>
  );
}
