import type { ReactNode } from 'react';
import { Heart } from 'lucide-react';

export function NeonHeartIcon({
  size = 18,
  filled = false,
  className = '',
}: {
  size?: number;
  filled?: boolean;
  className?: string;
}) {
  return (
    <Heart
      size={size}
      className={`neon-heart-icon ${filled ? 'neon-heart-icon--filled' : ''} ${className}`.trim()}
      fill={filled ? 'currentColor' : 'none'}
      strokeWidth={1.85}
      aria-hidden="true"
    />
  );
}

export function FlankedEyebrow({ text }: { text: string }) {
  return (
    <div className="flanked-row">
      <span className="flanked-line flanked-line--left" aria-hidden="true" />
      <div className="eyebrow">
        <span className="eyebrow__spark">✦</span>
        <span>{text}</span>
        <span className="eyebrow__spark">✦</span>
      </div>
      <span className="flanked-line flanked-line--right" aria-hidden="true" />
    </div>
  );
}

export function FlankedTitle({
  title,
  as = 'h1',
  className = '',
}: {
  title: string;
  as?: 'h1' | 'h2';
  className?: string;
}) {
  const Tag = as;
  return (
    <div className="flanked-title-row">
      <span className="flanked-line flanked-line--left flanked-line--wide" aria-hidden="true" />
      <NeonHeartIcon size={20} className="flanked-title-row__heart" />
      <Tag className={`display-title display-title--italic ${className}`.trim()}>{title}</Tag>
      <NeonHeartIcon size={20} className="flanked-title-row__heart" />
      <span className="flanked-line flanked-line--right flanked-line--wide" aria-hidden="true" />
    </div>
  );
}

export function HeartDivider({
  variant = 'outline',
  wide = false,
}: {
  variant?: 'outline' | 'filled';
  wide?: boolean;
}) {
  return (
    <div className="flanked-row" aria-hidden="true">
      <span className={`flanked-line flanked-line--left ${wide ? 'flanked-line--wide' : ''}`.trim()} />
      <NeonHeartIcon size={variant === 'outline' ? 22 : 16} filled={variant === 'filled'} />
      <span className={`flanked-line flanked-line--right ${wide ? 'flanked-line--wide' : ''}`.trim()} />
    </div>
  );
}

export function FlankedAction({ children }: { children: ReactNode }) {
  return (
    <div className="flanked-action">
      <span className="flanked-line flanked-line--left flanked-line--wide" aria-hidden="true" />
      {children}
      <span className="flanked-line flanked-line--right flanked-line--wide" aria-hidden="true" />
    </div>
  );
}

export function PolaroidHeartBadge() {
  return (
    <span className="polaroid__heart-badge" aria-hidden="true">
      <Heart size={13} strokeWidth={2} />
    </span>
  );
}
