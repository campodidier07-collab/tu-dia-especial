import { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../config/birthday';
import { GiftBox } from '../GiftBox';
import { FlankedEyebrow } from '../NeonOrnaments';

interface GiftSceneProps {
  onGiftClick?: () => void;
  onOpenGift: () => void;
}

/**
 * Scene 2: Deep space gift box encircled by an orbital neon light ring,
 * firing music synchronously on click before transitioning to the Hero.
 */
export function GiftScene({ onGiftClick, onOpenGift }: GiftSceneProps) {
  const [isOpening, setIsOpening] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleOpen = () => {
    if (isOpening) return;
    onGiftClick?.();
    setIsOpening(true);
    timerRef.current = window.setTimeout(() => {
      onOpenGift();
    }, 1050);
  };

  return (
    <section className="gift-scene" aria-label="Caja de regalo">
      <FlankedEyebrow text={BIRTHDAY_CONFIG.gift.eyebrow} />

      <GiftBox isOpening={isOpening} onOpen={handleOpen} />

      <p className="gift-prompt">
        <Sparkles size={15} className="eyebrow__spark" aria-hidden="true" />
        <span>{BIRTHDAY_CONFIG.gift.prompt}</span>
        <Sparkles size={15} className="eyebrow__spark" aria-hidden="true" />
      </p>
    </section>
  );
}
