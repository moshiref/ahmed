import { useRef, useCallback, useState, useEffect } from 'react';
import { gsap } from '../animations/gsapSetup';
import { DURATION } from '../constants/animationConfig';

/**
 * useBackgroundAudio
 * ---------------------------------------------------------------------------
 * Owns ONE persistent <audio> element for the wedding song
 * (public/assets/audio/wedding-music.mp3) for the entire life of the app.
 *
 * Why a single persistent instance:
 *  - The song must survive the Gate unmounting and the auto-scroll into
 *    Section 2, so it cannot live inside the Gate component itself.
 *  - To change the song later, the couple only replaces the mp3 file at the
 *    same path — nothing in this hook ever needs to change.
 *
 * Exposes:
 *  - fadeIn(): starts playback at volume 0 and eases up to full volume
 *              (called the instant the gate finishes opening)
 *  - toggleMute(): mute/unmute control for the small floating UI toggle
 *  - isMuted, isReady
 * ---------------------------------------------------------------------------
 */
export function useBackgroundAudio() {
  const audioRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  // Lazily create the Audio element once.
  if (audioRef.current === null && typeof window !== 'undefined') {
    const audio = new Audio('/assets/audio/wedding-music.mp3');
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;
    audioRef.current = audio;
  }

  const fadeIn = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || hasStarted) return;

    const attemptPlay = () => {
      audio
        .play()
        .then(() => {
          setHasStarted(true);
          gsap.to(audio, {
            volume: 1,
            duration: DURATION.musicFadeIn,
            ease: 'sine.inOut',
          });
        })
        .catch(() => {
          // Autoplay-with-sound was blocked by the browser. Fall back to
          // unlocking playback on the visitor's very first interaction —
          // the experience still proceeds visually either way.
          const unlock = () => {
            audio.play().then(() => {
              setHasStarted(true);
              gsap.to(audio, {
                volume: 1,
                duration: DURATION.musicFadeIn,
                ease: 'sine.inOut',
              });
            });
            window.removeEventListener('pointerdown', unlock);
            window.removeEventListener('keydown', unlock);
          };
          window.addEventListener('pointerdown', unlock, { once: true });
          window.addEventListener('keydown', unlock, { once: true });
        });
    };

    attemptPlay();
  }, [hasStarted]);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  }, []);

  // Clean up the audio element if the whole app unmounts.
  useEffect(() => {
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  return { fadeIn, toggleMute, isMuted, hasStarted };
}
