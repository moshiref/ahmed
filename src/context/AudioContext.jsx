import { createContext, useContext } from 'react';
import { useBackgroundAudio } from '../hooks/useBackgroundAudio';

const AudioContext = createContext(null);

/**
 * AudioProvider
 * ---------------------------------------------------------------------------
 * Wraps the app once so both the Gate (which triggers fadeIn) and the small
 * floating mute toggle (rendered after the gate opens) can share the exact
 * same audio instance.
 * ---------------------------------------------------------------------------
 */
export function AudioProvider({ children }) {
  const audio = useBackgroundAudio();
  return <AudioContext.Provider value={audio}>{children}</AudioContext.Provider>;
}

export function useAudioContext() {
  const ctx = useContext(AudioContext);
  if (!ctx) {
    throw new Error('useAudioContext must be used within an AudioProvider');
  }
  return ctx;
}
