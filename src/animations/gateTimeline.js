/**
 * gateTimeline.js
 * ---------------------------------------------------------------------------
 * Builds the full opening cinematic as a single GSAP timeline:
 *
 *   1. Full black screen (no sound) — the starting state, set in the JSX.
 *   2. A very light fog fades in.
 *   3. The gate appears center-screen with a soft golden glow.
 *   4. The "camera" pushes in slowly toward the gate (scale up, very slow).
 *   5. A cinematic gate-opening sound plays; the two door panels swing open.
 *   6. The instant the doors are fully open, the wedding song starts with a
 *      soft fade-in (handled by the caller via onGateFullyOpen).
 *   7. The camera glides "through" the open gate (further scale + fade).
 *   8. The gate scene fades out completely, revealing Section 1 underneath.
 *
 * Kept as a pure function of refs + callbacks so it has zero JSX/markup
 * concerns — Gate.jsx only has to build the DOM and hand over refs.
 * ---------------------------------------------------------------------------
 */

import { gsap } from './gsapSetup';
import { EASE, DURATION } from '../constants/animationConfig';

/**
 * @param {Object} refs
 * @param {React.RefObject} refs.sceneRef      - group wrapping glow+arch+doors (camera push/enter target)
 * @param {React.RefObject} refs.fogRef        - fog overlay
 * @param {React.RefObject} refs.glowRef       - soft golden glow behind the gate
 * @param {React.RefObject} refs.archRef       - gate arch/frame image
 * @param {React.RefObject} refs.doorLeftRef   - left door panel
 * @param {React.RefObject} refs.doorRightRef  - right door panel
 * @param {React.RefObject} refs.gateContainerRef - full-screen fixed container (fades out at the very end)
 * @param {Object} callbacks
 * @param {Function} callbacks.onGateFullyOpen - fired the instant doors finish opening (starts the music)
 * @param {Function} callbacks.playGateSound   - fired when the gate-opening sound effect should play
 * @param {Function} callbacks.onComplete      - fired when the whole sequence has finished (unmount Gate)
 */
export function buildGateTimeline(refs, callbacks) {
  const {
    sceneRef,
    fogRef,
    glowRef,
    archRef,
    doorLeftRef,
    doorRightRef,
    gateContainerRef,
  } = refs;
  const { onGateFullyOpen, playGateSound, onComplete } = callbacks;

  const tl = gsap.timeline({
    defaults: { ease: EASE.cinematic },
    onComplete,
  });

  // 2. Light fog drifts in.
  tl.to(fogRef.current, {
    opacity: 0.35,
    duration: DURATION.fogFadeIn,
    ease: EASE.ambient,
  });

  // 3. Gate + golden glow appear, softly.
  tl.to(
    glowRef.current,
    { opacity: 1, duration: 2.2, ease: EASE.ambient },
    '-=1.6'
  ).to(
    archRef.current,
    { opacity: 1, scale: 1, duration: 2.2, ease: EASE.cinematic },
    '<'
  );

  // 4. Camera pushes in slowly toward the gate.
  tl.to(sceneRef.current, {
    scale: 1.18,
    duration: DURATION.cameraApproach,
    ease: 'sine.inOut',
  });

  // 5. Cinematic gate-opening sound + the doors swinging open.
  tl.call(() => playGateSound?.());
  tl.to(
    doorLeftRef.current,
    { xPercent: -100, duration: DURATION.gateOpen, ease: EASE.cinematic },
    '<'
  ).to(
    doorRightRef.current,
    { xPercent: 100, duration: DURATION.gateOpen, ease: EASE.cinematic },
    '<'
  );

  // 6. The moment the doors are fully open — start the wedding song.
  tl.call(() => onGateFullyOpen?.());

  // 7. Camera glides through the now-open gate.
  tl.to(sceneRef.current, {
    scale: 2.4,
    opacity: 0,
    duration: DURATION.cameraEnterGate,
    ease: 'power1.in',
  }, '-=0.2');

  // Fog and glow dissolve alongside the camera-enter movement.
  tl.to(
    [fogRef.current, glowRef.current],
    { opacity: 0, duration: DURATION.cameraEnterGate },
    '<'
  );

  // 8. The full-screen black gate container fades away, revealing the page.
  tl.to(
    gateContainerRef.current,
    { opacity: 0, duration: 1.2, ease: EASE.soft },
    '-=0.6'
  );

  return tl;
}
