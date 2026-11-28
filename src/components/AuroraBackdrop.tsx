import { SceneId } from '../config/birthday';

interface AuroraBackdropProps {
  scene: SceneId;
}

/**
 * Full-viewport luminous violet & electric-blue silk aurora ribbons sweeping
 * gracefully around the corners over a deep pitch-black obsidian sky.
 */
export function AuroraBackdrop({ scene }: AuroraBackdropProps) {
  const isCalm = scene === 'gift';

  return (
    <svg
      className={`aurora-backdrop ${isCalm ? 'aurora-backdrop--calm' : ''}`}
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <filter id="auroraBlurSoft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
        <filter id="auroraBlurTight" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <linearGradient id="silkVioletBlue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c084fc" stopOpacity="0.92" />
          <stop offset="48%" stopColor="#7c3aed" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id="silkBlueViolet" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
          <stop offset="52%" stopColor="#4f46e5" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#c084fc" stopOpacity="0.92" />
        </linearGradient>
        <radialGradient id="cornerGlowViolet" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#a855f7" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cornerGlowBlue" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Corner atmospheric aura blooms */}
      <circle cx="80" cy="70" r="320" fill="url(#cornerGlowBlue)" opacity="0.55" />
      <circle cx="1360" cy="820" r="360" fill="url(#cornerGlowBlue)" opacity="0.6" />
      <circle cx="110" cy="830" r="330" fill="url(#cornerGlowViolet)" opacity="0.6" />
      <circle cx="1370" cy="80" r="290" fill="url(#cornerGlowViolet)" opacity="0.5" />

      {/* Top-Left flowing silk ribbons */}
      <g className="aurora-wave aurora-wave--tl">
        <path
          d="M-60,260 C110,210 190,85 390,35 C235,145 140,295 -60,410 Z"
          fill="url(#silkBlueViolet)"
          opacity="0.34"
          filter="url(#auroraBlurSoft)"
        />
        <path
          d="M-40,180 C130,150 220,40 430,-20"
          fill="none"
          stroke="url(#silkBlueViolet)"
          strokeWidth="3.2"
          opacity="0.88"
          filter="url(#auroraBlurTight)"
        />
        <path
          d="M-40,180 C130,150 220,40 430,-20"
          fill="none"
          stroke="#bae6fd"
          strokeWidth="1.4"
          opacity="0.92"
        />
        <path
          d="M-60,330 C120,255 180,105 470,15"
          fill="none"
          stroke="url(#silkVioletBlue)"
          strokeWidth="2.4"
          opacity="0.72"
          filter="url(#auroraBlurTight)"
        />
        <path
          d="M-60,330 C120,255 180,105 470,15"
          fill="none"
          stroke="#e9d5ff"
          strokeWidth="1"
          opacity="0.75"
        />
      </g>

      {/* Bottom-Left flowing silk ribbons */}
      <g className="aurora-wave aurora-wave--bl">
        <path
          d="M-80,620 C120,660 265,785 520,920 L-80,920 Z"
          fill="url(#silkVioletBlue)"
          opacity="0.38"
          filter="url(#auroraBlurSoft)"
        />
        <path
          d="M-60,655 C140,685 265,815 495,925"
          fill="none"
          stroke="url(#silkVioletBlue)"
          strokeWidth="3.4"
          opacity="0.92"
          filter="url(#auroraBlurTight)"
        />
        <path
          d="M-60,655 C140,685 265,815 495,925"
          fill="none"
          stroke="#f3e8ff"
          strokeWidth="1.4"
          opacity="0.9"
        />
        <path
          d="M-40,765 C155,745 275,845 595,915"
          fill="none"
          stroke="url(#silkBlueViolet)"
          strokeWidth="2.4"
          opacity="0.76"
          filter="url(#auroraBlurTight)"
        />
      </g>

      {/* Top-Right flowing silk ribbons */}
      <g className="aurora-wave aurora-wave--tr">
        <path
          d="M990,-20 C1150,75 1280,145 1500,260 L1500,-20 Z"
          fill="url(#silkVioletBlue)"
          opacity="0.34"
          filter="url(#auroraBlurSoft)"
        />
        <path
          d="M970,-15 C1155,85 1295,120 1480,210"
          fill="none"
          stroke="url(#silkVioletBlue)"
          strokeWidth="2.8"
          opacity="0.82"
          filter="url(#auroraBlurTight)"
        />
        <path
          d="M1070,-20 C1210,70 1320,170 1495,310"
          fill="none"
          stroke="#bae6fd"
          strokeWidth="1.2"
          opacity="0.78"
        />
      </g>

      {/* Bottom-Right flowing silk ribbons */}
      <g className="aurora-wave aurora-wave--br">
        <path
          d="M920,920 C1120,760 1245,630 1500,565 L1500,920 Z"
          fill="url(#silkBlueViolet)"
          opacity="0.4"
          filter="url(#auroraBlurSoft)"
        />
        <path
          d="M940,925 C1140,795 1265,640 1490,540"
          fill="none"
          stroke="url(#silkBlueViolet)"
          strokeWidth="3.5"
          opacity="0.94"
          filter="url(#auroraBlurTight)"
        />
        <path
          d="M940,925 C1140,795 1265,640 1490,540"
          fill="none"
          stroke="#bae6fd"
          strokeWidth="1.5"
          opacity="0.95"
        />
        <path
          d="M840,920 C1080,825 1245,715 1495,675"
          fill="none"
          stroke="url(#silkVioletBlue)"
          strokeWidth="2.4"
          opacity="0.78"
          filter="url(#auroraBlurTight)"
        />
      </g>
    </svg>
  );
}
