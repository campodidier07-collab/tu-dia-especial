import { useCallback, useEffect, useRef, useState } from 'react';
import { BIRTHDAY_CONFIG, SceneId } from './config/birthday';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { useCountdown } from './hooks/useCountdown';
import { AmbientCanvas } from './components/AmbientCanvas';
import { AuroraBackdrop } from './components/AuroraBackdrop';
import { MusicPlayer } from './components/MusicPlayer';
import { SceneNav } from './components/SceneNav';
import { CountdownScene } from './components/scenes/CountdownScene';
import { GiftScene } from './components/scenes/GiftScene';
import { HeroScene } from './components/scenes/HeroScene';
import { LetterScene } from './components/scenes/LetterScene';
import { MemoriesScene } from './components/scenes/MemoriesScene';
import { VideoScene } from './components/scenes/VideoScene';
import { WishesScene } from './components/scenes/WishesScene';
import { FinaleScene } from './components/scenes/FinaleScene';

const MUSIC_VISIBLE_SCENES = new Set<SceneId>([
  'hero',
  'letter',
  'memories',
  'video',
  'wishes',
  'finale',
]);

export function App() {
  const [scene, setScene] = useState<SceneId>('countdown');
  const [isExiting, setIsExiting] = useState(false);
  const transitionTimerRef = useRef<number | null>(null);

  const countdown = useCountdown(BIRTHDAY_CONFIG.countdown.targetDateIso);
  const audio = useAudioPlayer(
    BIRTHDAY_CONFIG.music.src,
    BIRTHDAY_CONFIG.music.volume,
    BIRTHDAY_CONFIG.music.youtubeVideoId,
  );

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  const goToScene = useCallback((nextScene: SceneId) => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
    }
    setIsExiting(true);
    transitionTimerRef.current = window.setTimeout(() => {
      setScene(nextScene);
      setIsExiting(false);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }, 340);
  }, []);

  const handleGiftClick = useCallback(() => {
    void audio.start();
  }, [audio]);

  const handleOpenGift = useCallback(() => {
    goToScene('hero');
  }, [goToScene]);

  const handleVideoPlayStateChange = useCallback(
    (playing: boolean) => {
      if (playing) {
        audio.pauseForVideo();
      } else {
        audio.resumeAfterVideo();
      }
    },
    [audio],
  );

  const handleMemoriesNext = useCallback(() => {
    const hasVideos = BIRTHDAY_CONFIG.video.enabled && BIRTHDAY_CONFIG.video.clips.length > 0;
    goToScene(hasVideos ? 'video' : 'wishes');
  }, [goToScene]);

  const isUnlockedStage = MUSIC_VISIBLE_SCENES.has(scene);
  const hasVideos = BIRTHDAY_CONFIG.video.enabled && BIRTHDAY_CONFIG.video.clips.length > 0;

  return (
    <div className="app-shell">
      <AuroraBackdrop scene={scene} />
      <AmbientCanvas scene={scene} />

      {isUnlockedStage && (
        <SceneNav activeScene={scene} onSelectScene={goToScene} hasVideo={hasVideos} />
      )}

      <main
        key={scene}
        className={`scene-stage ${isUnlockedStage ? 'scene-stage--unlocked' : ''} ${isExiting ? 'scene-stage--exiting' : 'scene-stage--entering'}`}
      >
        {scene === 'countdown' && (
          <CountdownScene
            countdown={countdown}
            onUnlockContinue={() => {
              if (countdown.isUnlocked) goToScene('gift');
            }}
          />
        )}
        {scene === 'gift' && (
          <GiftScene onGiftClick={handleGiftClick} onOpenGift={handleOpenGift} />
        )}
        {scene === 'hero' && <HeroScene onNext={() => goToScene('letter')} />}
        {scene === 'letter' && <LetterScene onNext={() => goToScene('memories')} />}
        {scene === 'memories' && <MemoriesScene onNext={handleMemoriesNext} />}
        {scene === 'video' && (
          <VideoScene
            onVideoPlayStateChange={handleVideoPlayStateChange}
            onNext={() => goToScene('wishes')}
          />
        )}
        {scene === 'wishes' && <WishesScene onNext={() => goToScene('finale')} />}
        {scene === 'finale' && <FinaleScene onReplay={() => goToScene('hero')} />}
      </main>

      {MUSIC_VISIBLE_SCENES.has(scene) && (
        <MusicPlayer
          isPlaying={audio.isPlaying}
          title={BIRTHDAY_CONFIG.music.title}
          artist={BIRTHDAY_CONFIG.music.artist}
          onToggle={() => void audio.toggle()}
        />
      )}
    </div>
  );
}

export default App;
