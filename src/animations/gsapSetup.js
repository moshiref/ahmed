/**
 * gsapSetup.js
 * ---------------------------------------------------------------------------
 * Registers every GSAP plugin the project uses, exactly once, and re-exports
 * a configured `gsap` instance. Import `gsap` from THIS file everywhere
 * (never straight from 'gsap') so plugins are always guaranteed to be ready.
 * ---------------------------------------------------------------------------
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// A single shared "cinematic" GSAP default so every tween created anywhere
// in the app starts from the same soft, non-bouncy baseline unless a
// component deliberately overrides it.
gsap.defaults({
  ease: 'power2.out',
});

export { gsap, ScrollTrigger, ScrollToPlugin };
