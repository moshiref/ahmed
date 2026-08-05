import { useAudioContext } from '../../context/AudioContext';

/**
 * MuteToggle
 * ---------------------------------------------------------------------------
 * A minimal floating control letting the visitor mute/unmute the wedding
 * song without stopping it — kept visually quiet (a thin gold circle) so it
 * never breaks the calm, cinematic atmosphere.
 * ---------------------------------------------------------------------------
 */
export default function MuteToggle() {
  const { toggleMute, isMuted } = useAudioContext();

  return (
    <button
      type="button"
      onClick={toggleMute}
      aria-label={isMuted ? 'تشغيل الصوت' : 'كتم الصوت'}
      className="fixed bottom-6 left-6 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-cream/70 text-gold shadow-[0_4px_20px_rgba(200,169,106,0.25)] backdrop-blur-md transition-transform duration-500 hover:scale-105"
    >
      {isMuted ? (
        // Muted icon
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M11 5 6 9H3v6h3l5 4V5Z" />
          <line x1="16" y1="9" x2="21" y2="15" />
          <line x1="21" y1="9" x2="16" y2="15" />
        </svg>
      ) : (
        // Unmuted icon
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M11 5 6 9H3v6h3l5 4V5Z" />
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          <path d="M18 6a9 9 0 0 1 0 12" />
        </svg>
      )}
    </button>
  );
}
