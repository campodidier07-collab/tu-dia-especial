import { useState, type CSSProperties } from 'react';
import { ArrowRight, Heart, Play, Sparkles } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../config/birthday';
import { FlankedAction, FlankedTitle, PolaroidHeartBadge } from '../NeonOrnaments';
import { PolaroidLightbox } from '../PolaroidLightbox';

interface MemoriesSceneProps {
  onNext: () => void;
}

/**
 * Scene 5: Neon-backlit scattered Polaroid masonry wall (27 memories) with
 * heart badges, matching Mockup 5, and full-aspect Lightbox inspection.
 */
export function MemoriesScene({ onNext }: MemoriesSceneProps) {
  const { memories, video } = BIRTHDAY_CONFIG;
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  return (
    <section className="memories-scene" aria-label="Galería de recuerdos">
      <header className="memories-header">
        <FlankedTitle title={memories.title} className="memories-title" />
        <div className="eyebrow">
          <Sparkles size={13} className="eyebrow__spark" aria-hidden="true" />
          <span>{memories.subtitle}</span>
          <Sparkles size={13} className="eyebrow__spark" aria-hidden="true" />
        </div>
      </header>

      <div className="memories-grid">
        {memories.photos.map((photo, index) => {
          const orientClass =
            photo.orientation === 'landscape'
              ? 'polaroid__media--landscape'
              : 'polaroid__media--portrait';

          return (
            <button
              key={photo.id}
              type="button"
              className="memory-card-btn"
              onClick={() => setSelectedIdx(index)}
              aria-label={`Ampliar recuerdo: ${photo.caption}`}
            >
              <figure
                className="polaroid"
                style={{ '--tilt': `${photo.tiltDeg}deg` } as CSSProperties}
              >
                <PolaroidHeartBadge />
                <div className={`polaroid__media ${orientClass}`}>
                  <img src={photo.src} alt={photo.caption} loading="lazy" decoding="async" />
                </div>
                <figcaption className="polaroid__caption">
                  <span>{photo.caption}</span>
                  <Heart size={11} style={{ color: '#8b5cf6', flexShrink: 0 }} aria-hidden="true" />
                </figcaption>
              </figure>
            </button>
          );
        })}
      </div>

      <FlankedAction>
        <button type="button" className="pill-btn" onClick={onNext}>
          <span>{video.enabled && video.clips.length > 0 ? memories.ctaVideo : memories.ctaSkipVideo}</span>
          {video.enabled && video.clips.length > 0 ? (
            <Play size={13} fill="currentColor" aria-hidden="true" />
          ) : (
            <ArrowRight size={14} aria-hidden="true" />
          )}
        </button>
      </FlankedAction>

      {selectedIdx !== null && (
        <PolaroidLightbox
          photos={memories.photos}
          activeIndex={selectedIdx}
          onClose={() => setSelectedIdx(null)}
          onSelectIndex={setSelectedIdx}
        />
      )}
    </section>
  );
}
