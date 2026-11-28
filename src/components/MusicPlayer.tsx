import { Pause, Play } from 'lucide-react';

interface MusicPlayerProps {
  isPlaying: boolean;
  title: string;
  artist?: string;
  onToggle: () => void;
}

/**
 * Floating bottom-right music widget matching the TikTok player badge, styled in
 * midnight glass with a lilac-blue play/pause button and animated equalizer bars.
 */
export function MusicPlayer({ isPlaying, title, artist, onToggle }: MusicPlayerProps) {
  const trackLabel = artist ? `${title} · ${artist}` : title;

  return (
    <div className="music-pill" role="region" aria-label="Reproductor de música">
      <button
        type="button"
        className="music-pill__btn"
        onClick={onToggle}
        aria-label={isPlaying ? `Pausar ${trackLabel}` : `Reproducir ${trackLabel}`}
        aria-pressed={isPlaying}
      >
        {isPlaying ? <Pause size={14} strokeWidth={2.5} /> : <Play size={14} strokeWidth={2.5} />}
      </button>

      <div className={`music-eq ${isPlaying ? 'music-eq--playing' : ''}`} aria-hidden="true">
        <span className="music-eq__bar" />
        <span className="music-eq__bar" />
        <span className="music-eq__bar" />
      </div>

      <span className={`music-pill__label ${!isPlaying ? 'music-pill__label--paused' : ''}`}>
        {isPlaying ? `♪ ${trackLabel}` : `En pausa · ${title}`}
      </span>
    </div>
  );
}
