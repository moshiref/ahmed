import { useRef, useLayoutEffect } from 'react';
import { gsap } from '../../animations/gsapSetup';
import PetalField from '../shared/PetalField';

/**
 * Gate (loading screen)
 * ---------------------------------------------------------------------------
 * The opening experience is now pure atmosphere: a full screen of falling
 * flowers and twinkling stars on a deep night background. The "camera"
 * pushes quickly into the field of petals (fast zoom), the wedding song
 * fades in, and the whole scene dissolves into the invitation itself.
 *
 * No gate image, no doors — just petals, stars, and a swift camera dive.
 *
 * @param {Object} props
 * @param {() => void} props.onFinished - called once the sequence ends so the
 *        parent (App) can unmount the loading screen and show the content.
 * ---------------------------------------------------------------------------
 */
export default function Gate({ onFinished }) {
  const gateContainerRef = useRef(null);
  const sceneRef = useRef(null);

  useLayoutEffect(() => {
    const tl = gsap.timeline({
      defaults: { ease: 'power2.out' },
      onComplete: onFinished,
    });

    // 1. Quick camera push into the field of flowers & stars.
    tl.fromTo(
      sceneRef.current,
      { scale: 1 },
      { scale: 1.6, duration: 2.2, ease: 'sine.inOut' }
    );

    // 2. Fast final dive "through" the petals — the scene blooms and fades.
    tl.to(sceneRef.current, {
      scale: 2.6,
      opacity: 0,
      duration: 1.6,
      ease: 'power1.in',
    });

    // 4. The whole loading screen fades away, revealing the invitation.
    tl.to(
      gateContainerRef.current,
      { opacity: 0, duration: 1.0, ease: 'power1.inOut' },
      '-=0.5'
    );

    return () => tl.kill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={gateContainerRef}
      className="fixed inset-0 z-[100] overflow-hidden bg-[#0B0A08]"
      aria-hidden="true"
    >
      {/* Scene group: the "camera" zooms into this whole layer. */}
      <div ref={sceneRef} className="absolute inset-0 will-change-transform">
        {/* Full screen of falling flowers & twinkling stars. */}
        <PetalField variant="dark" density={40} />

        {/* Soft golden ambient glow at the center, purely atmospheric. */}
        <div
          className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(231,201,138,0.35) 0%, rgba(200,169,106,0.15) 45%, transparent 72%)',
            filter: 'blur(40px)',
          }}
        />
      </div>
    </div>
  );
}
