import { useCallback, useEffect, useRef, useState } from 'react';

export interface AudioPlayerControls {
  isPlaying: boolean;
  isYoutubeBlocked: boolean;
  start: () => Promise<void>;
  toggle: () => Promise<void>;
  pauseForVideo: () => void;
  resumeAfterVideo: () => void;
}

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement,
    options: {
      videoId: string;
      width?: string | number;
      height?: string | number;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: () => void;
        onStateChange?: (event: { data: number }) => void;
        onError?: (event: { data: number }) => void;
      };
    },
  ) => YTPlayerInstance;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const MELODY_HZ = [293.66, 369.99, 440.0, 587.33, 493.88, 440.0, 369.99, 329.63];

let ytApiLoadPromise: Promise<YTNamespace> | null = null;

function loadYouTubeIframeApi(): Promise<YTNamespace> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('No window'));
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiLoadPromise) {
    return ytApiLoadPromise;
  }

  ytApiLoadPromise = new Promise<YTNamespace>((resolve, reject) => {
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (prevReady) prevReady();
      if (window.YT?.Player) {
        resolve(window.YT);
      } else {
        reject(new Error('YouTube API unavailable'));
      }
    };

    const existing = document.querySelector<HTMLScriptElement>('script[src="https://www.youtube.com/iframe_api"]');
    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => reject(new Error('Failed to load YouTube IFrame API'));
      document.head.appendChild(script);
    }
  });

  return ytApiLoadPromise;
}

/**
 * Manages background music playback with three tiers:
 * 1) Local audio file (when `src` is configured and reachable as audio/*)
 * 2) YouTube IFrame Player API (when `youtubeVideoId` is configured)
 * 3) Gentle ambient Web Audio API synthesizer fallback
 */
export function useAudioPlayer(
  src: string,
  volume: number,
  youtubeVideoId?: string,
): AudioPlayerControls {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isYoutubeBlocked, setIsYoutubeBlocked] = useState(false);

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const audioModeRef = useRef<'unknown' | 'file' | 'youtube' | 'synth'>('unknown');
  const synthCtxRef = useRef<AudioContext | null>(null);
  const synthMasterRef = useRef<GainNode | null>(null);
  const synthTimerRef = useRef<number | null>(null);
  const noteIdxRef = useRef(0);
  const wasPlayingBeforeVideoRef = useRef(false);
  const isPlayingRef = useRef(false);

  const ytHostRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const ytReadyRef = useRef(false);
  const ytPendingPlayRef = useRef(false);
  const ytFailedRef = useRef(false);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  const stopSynth = useCallback(() => {
    if (synthTimerRef.current !== null) {
      window.clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
    }
    if (synthMasterRef.current && synthCtxRef.current) {
      const now = synthCtxRef.current.currentTime;
      synthMasterRef.current.gain.cancelScheduledValues(now);
      synthMasterRef.current.gain.setTargetAtTime(0.0001, now, 0.15);
    }
  }, []);

  const playBellNote = useCallback((ctx: AudioContext, master: GainNode, freq: number) => {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const noteGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.14, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(0.18, now + 0.08);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

    osc.connect(noteGain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(noteGain);
    noteGain.connect(master);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 2.3);
    harmonic.stop(now + 2.3);
  }, []);

  const startSynth = useCallback(async () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!synthCtxRef.current) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.08, ctx.currentTime);
      master.connect(ctx.destination);
      synthCtxRef.current = ctx;
      synthMasterRef.current = master;
    }

    const ctx = synthCtxRef.current;
    const master = synthMasterRef.current!;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(0.08, ctx.currentTime, 0.25);

    if (synthTimerRef.current === null) {
      const trigger = () => {
        const freq = MELODY_HZ[noteIdxRef.current % MELODY_HZ.length];
        noteIdxRef.current += 1;
        playBellNote(ctx, master, freq);
      };
      trigger();
      synthTimerRef.current = window.setInterval(trigger, 1450);
    }
  }, [playBellNote]);

  // Preload YouTube player off-screen so playVideo() can fire synchronously on user click
  useEffect(() => {
    const cleanYtId = youtubeVideoId?.trim() ?? '';
    if (src.trim() || !cleanYtId) return;

    let cancelled = false;

    const mountHost = document.createElement('div');
    mountHost.setAttribute('aria-hidden', 'true');
    mountHost.style.position = 'fixed';
    mountHost.style.left = '-9999px';
    mountHost.style.bottom = '0';
    mountHost.style.width = '240px';
    mountHost.style.height = '135px';
    mountHost.style.opacity = '0.001';
    mountHost.style.pointerEvents = 'none';

    const playerEl = document.createElement('div');
    mountHost.appendChild(playerEl);
    document.body.appendChild(mountHost);
    ytHostRef.current = mountHost;

    loadYouTubeIframeApi()
      .then((YT) => {
        if (cancelled) return;
        const player = new YT.Player(playerEl, {
          videoId: cleanYtId,
          width: 240,
          height: 135,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            loop: 1,
            modestbranding: 1,
            playsinline: 1,
            playlist: cleanYtId,
            rel: 0,
            origin: window.location.origin,
          },
          events: {
            onReady: () => {
              if (cancelled) return;
              ytReadyRef.current = true;
              player.setVolume(Math.round(Math.max(0, Math.min(1, volume)) * 100));
              if (ytPendingPlayRef.current) {
                ytPendingPlayRef.current = false;
                player.unMute();
                player.setVolume(Math.round(Math.max(0, Math.min(1, volume)) * 100));
                player.playVideo();
                setIsPlaying(true);
              }
            },
            onStateChange: (event) => {
              if (cancelled) return;
              const state = event.data;
              if (state === YT.PlayerState.PLAYING) {
                setIsPlaying(true);
              } else if (state === YT.PlayerState.PAUSED) {
                setIsPlaying(false);
              } else if (state === YT.PlayerState.ENDED) {
                player.seekTo(0, true);
                player.playVideo();
              }
            },
            onError: (event) => {
              if (cancelled) return;
              const code = event.data;
              ytFailedRef.current = true;
              if (code === 101 || code === 150) {
                setIsYoutubeBlocked(true);
              }
              if (audioModeRef.current === 'youtube' || ytPendingPlayRef.current) {
                ytPendingPlayRef.current = false;
                audioModeRef.current = 'synth';
                void startSynth().then(() => {
                  if (!cancelled) setIsPlaying(true);
                });
              }
            },
          },
        });
        ytPlayerRef.current = player;
      })
      .catch(() => {
        if (!cancelled) {
          ytFailedRef.current = true;
        }
      });

    return () => {
      cancelled = true;
      ytReadyRef.current = false;
      ytPendingPlayRef.current = false;
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // ignore destroy errors
        }
        ytPlayerRef.current = null;
      }
      if (ytHostRef.current) {
        ytHostRef.current.remove();
        ytHostRef.current = null;
      }
    };
  }, [src, startSynth, volume, youtubeVideoId]);

  const resolveMode = useCallback(async (): Promise<'file' | 'youtube' | 'synth'> => {
    if (audioModeRef.current !== 'unknown') return audioModeRef.current;

    if (src.trim()) {
      try {
        const res = await fetch(src, { method: 'HEAD' });
        const contentType = res.headers.get('content-type') ?? '';
        if (res.ok && contentType.startsWith('audio/')) {
          audioModeRef.current = 'file';
          return 'file';
        }
      } catch {
        // Fallback below
      }
    }

    if (youtubeVideoId?.trim() && !ytFailedRef.current) {
      audioModeRef.current = 'youtube';
      return 'youtube';
    }

    audioModeRef.current = 'synth';
    return 'synth';
  }, [src, youtubeVideoId]);

  const start = useCallback(async () => {
    // Preserve user gesture synchronously when YouTube player is preloaded and ready
    if (!src.trim() && youtubeVideoId?.trim() && !ytFailedRef.current) {
      audioModeRef.current = 'youtube';
      if (ytReadyRef.current && ytPlayerRef.current) {
        ytPlayerRef.current.unMute();
        ytPlayerRef.current.setVolume(Math.round(Math.max(0, Math.min(1, volume)) * 100));
        ytPlayerRef.current.playVideo();
        setIsPlaying(true);
        return;
      }
      ytPendingPlayRef.current = true;
      setIsPlaying(true);
      return;
    }

    try {
      const mode = await resolveMode();
      if (mode === 'file') {
        if (!audioElRef.current) {
          const audio = new Audio(src);
          audio.loop = true;
          audio.volume = Math.max(0, Math.min(1, volume));
          audio.addEventListener('error', () => {
            audioModeRef.current = 'synth';
            void startSynth();
          });
          audioElRef.current = audio;
        }
        await audioElRef.current.play();
      } else if (mode === 'youtube' && !ytFailedRef.current) {
        if (ytReadyRef.current && ytPlayerRef.current) {
          ytPlayerRef.current.unMute();
          ytPlayerRef.current.setVolume(Math.round(Math.max(0, Math.min(1, volume)) * 100));
          ytPlayerRef.current.playVideo();
        } else {
          ytPendingPlayRef.current = true;
        }
      } else {
        await startSynth();
      }
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, [resolveMode, src, startSynth, volume, youtubeVideoId]);

  const pause = useCallback(() => {
    ytPendingPlayRef.current = false;
    if (audioElRef.current) {
      audioElRef.current.pause();
    }
    if (ytReadyRef.current && ytPlayerRef.current) {
      try {
        ytPlayerRef.current.pauseVideo();
      } catch {
        // ignore
      }
    }
    stopSynth();
    setIsPlaying(false);
  }, [stopSynth]);

  const toggle = useCallback(async () => {
    if (isPlayingRef.current) {
      pause();
    } else {
      await start();
    }
  }, [pause, start]);

  const pauseForVideo = useCallback(() => {
    if (isPlayingRef.current) {
      wasPlayingBeforeVideoRef.current = true;
      pause();
    }
  }, [pause]);

  const resumeAfterVideo = useCallback(() => {
    if (wasPlayingBeforeVideoRef.current) {
      wasPlayingBeforeVideoRef.current = false;
      void start();
    }
  }, [start]);

  useEffect(() => {
    return () => {
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current = null;
      }
      stopSynth();
      if (synthCtxRef.current) {
        void synthCtxRef.current.close();
        synthCtxRef.current = null;
      }
    };
  }, [stopSynth]);

  return {
    isPlaying,
    isYoutubeBlocked,
    start,
    toggle,
    pauseForVideo,
    resumeAfterVideo,
  };
}
