/**
 * animationConfig.js
 * ---------------------------------------------------------------------------
 * Central "dial" for every timing/easing value used by GSAP across the site.
 * The brief calls for animation that is slow, soft, and cinematic — never
 * bouncy or "poppy" — so every ease below is a smooth deceleration curve
 * and every duration is deliberately generous.
 *
 * Tweaking the overall pacing of the experience (e.g. making the gate open
 * faster) should only ever require editing numbers in this one file.
 * ---------------------------------------------------------------------------
 */

export const EASE = {
  // Long, soft deceleration — the workhorse ease for almost everything.
  cinematic: 'power2.out',
  // Even gentler, for very slow ambient movement (fog, glow pulsing).
  ambient: 'sine.inOut',
  // Slow, weighty ease-in for elements that recede/close (e.g. fog fading in).
  soft: 'power1.inOut',
};

export const DURATION = {
  fogFadeIn: 1.6,
  cameraApproach: 2.2,      // brisk push toward the gate
  gateOpen: 2.4,            // the two gate doors swinging open
  cameraEnterGate: 1.8,     // camera "flying" through the open gate
  pageReveal: 1.4,          // Section 1 content fading up after the gate sequence
  sectionFade: 1.6,         // generic scroll-reveal fade for section content
  dividerGlint: 3.2,
  autoScroll: 6,            // seconds for the slow guided auto-scroll on Section 1
};

export const DELAY = {
  betweenNameLines: 0.35,
  beforeAutoScroll: 3.2,    // pause after Section 1 content settles, before auto-scroll starts
};
