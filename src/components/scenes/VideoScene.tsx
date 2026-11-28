import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Film,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../config/birthday';
import { FlankedTitle } from '../NeonOrnaments';

interface VideoSceneProps {
  onVideoPlayStateChange: (playing: boolean) => void;
  onNext: () => void;
}

function formatTime(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

/**
 * Scene 6: Neon-framed 3-clip cinema video showcase matching Mockup 6, supporting
 * vertical & horizontal MP4 clips uncropped and pausing background music.
 */
export function VideoScene({ onVideoPlayStateChange, onNext }: VideoSceneProps) {
  const { video } = BIRTHDAY_CONFIG;
  const clips = video.clips;

  const frameRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const activeClip = clips[activeIndex];

  useEffect(() => {
    onVideoPlayStateChange(isPlaying);
  }, [isPlaying, onVideoPlayStateChange]);

  useEffect(() => {
    return () => onVideoPlayStateChange(false);
  }, [onVideoPlayStateChange]);

  const selectClip = (nextIndex: number) => {
    if (nextIndex === activeIndex || clips.length === 0) return;
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setIsPlaying(false);
    setHasEnded(false);
    setCurrentTime(0);
    setDuration(0);
    setActiveIndex((nextIndex + clips.length) % clips.length);
  };

  const togglePlay = async () => {
    const el = videoRef.current;
    if (!el) return;

    if (el.ended || hasEnded) {
      el.currentTime = 0;
      setHasEnded(false);
    }

    if (el.paused) {
      try {
        await el.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const handleSeek = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const targetSec = ratio * (duration || 0);

    setCurrentTime(targetSec);
    setHasEnded(false);

    if (videoRef.current) {
      videoRef.current.currentTime = targetSec;
    }
  };

  const toggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      if (videoRef.current) videoRef.current.muted = next;
      return next;
    });
  };

  const toggleFullscreen = async () => {
    const target = frameRef.current;
    if (!target) return;
    if (document.fullscreenElement) {
      await document.exitFullscreen().catch(() => undefined);
    } else if (target.requestFullscreen) {
      await target.requestFullscreen().catch(() => undefined);
    }
  };

  if (!activeClip) return null;

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section className="video-scene" aria-label="Videos especiales">
      <header className="video-header">
        <FlankedTitle title={video.title} className="video-title" />
        <div className="eyebrow">
          <span className="eyebrow__spark">✦</span>
          <span>{video.subtitle}</span>
          <span className="eyebrow__spark">✦</span>
        </div>
      </header>

      <div ref={frameRef} className="cinema-frame cinema-frame--multi">
        <video
          key={activeClip.id}
          ref={videoRef}
          className="cinema-video cinema-video--contain"
          src={`${activeClip.src}#t=0.05`}
          preload="metadata"
          playsInline
          muted={isMuted}
          onClick={togglePlay}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onEnded={() => {
            setIsPlaying(false);
            setHasEnded(true);
          }}
        />

        {(!isPlaying || hasEnded) && (
          <button
            type="button"
            className="cinema-center-play"
            onClick={togglePlay}
            aria-label={hasEnded ? `Volver a reproducir ${activeClip.title}` : `Reproducir ${activeClip.title}`}
          >
            {hasEnded ? (
              <RotateCcw size={26} />
            ) : (
              <Play size={26} fill="currentColor" style={{ marginLeft: 3 }} />
            )}
          </button>
        )}

        <div className="cinema-controls">
          <button
            type="button"
            className="cinema-mini-btn"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pausar video' : 'Reproducir video'}
          >
            {isPlaying ? <Pause size={13} /> : <Play size={13} fill="currentColor" />}
          </button>

          <span className="cinema-time">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>

          <div
            className="cinema-progress"
            role="slider"
            tabIndex={0}
            aria-label="Progreso del video"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(currentTime)}
            onClick={handleSeek}
          >
            <div className="cinema-progress__track">
              <div className="cinema-progress__fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>

          <button
            type="button"
            className="cinema-mini-btn"
            onClick={toggleMute}
            aria-label={isMuted ? 'Activar sonido del video' : 'Silenciar video'}
          >
            {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
          </button>

          <button
            type="button"
            className="cinema-mini-btn"
            onClick={toggleFullscreen}
            aria-label="Pantalla completa"
          >
            <Maximize2 size={13} />
          </button>
        </div>
      </div>

      {clips.length > 1 && (
        <div className="video-switcher" role="tablist" aria-label="Seleccionar video">
          <button
            type="button"
            className="video-switcher__arrow"
            onClick={() => selectClip(activeIndex - 1)}
            aria-label="Video anterior"
          >
            <ChevronLeft size={16} />
          </button>

          <div className="video-switcher__pills">
            {clips.map((clip, idx) => (
              <button
                key={clip.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                className={`video-switcher__pill ${idx === activeIndex ? 'video-switcher__pill--active' : ''}`}
                onClick={() => selectClip(idx)}
              >
                <Film size={12} aria-hidden="true" />
                <span>{clip.title}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            className="video-switcher__arrow"
            onClick={() => selectClip(activeIndex + 1)}
            aria-label="Siguiente video"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}

      {activeClip.subtitle && <p className="video-clip-caption">{activeClip.subtitle}</p>}

      <button type="button" className="pill-btn" onClick={onNext}>
        <span>{video.cta}</span>
        <ArrowRight size={14} aria-hidden="true" />
      </button>
    </section>
  );
}
