/**
 * autoScroll.js
 * ---------------------------------------------------------------------------
 * Implements the very slow, calm "the page is browsing itself" auto-scroll
 * that carries the visitor from Section 1 into Section 2. It cancels itself
 * immediately the moment a real person scrolls, wheels, touches, or presses
 * a key — so it never fights the visitor's own intent.
 * ---------------------------------------------------------------------------
 */

import { gsap } from './gsapSetup';
import { DURATION } from '../constants/animationConfig';

/**
 * Starts a slow, ease-in-out scroll from the current position down to a
 * target Y position (or element). Returns a `cancel()` function.
 *
 * @param {number|string|Element} target - scroll destination (px, selector, or element)
 * @param {number} [duration=DURATION.autoScroll]
 * @returns {() => void} cancel function
 */
export function startAutoScroll(target, duration = DURATION.autoScroll) {
  const tween = gsap.to(window, {
    duration,
    ease: 'sine.inOut', // smooth, symmetrical accel/decel — no jolt at either end
    scrollTo: { y: target, autoKill: true },
  });

  const cancel = () => {
    tween.kill();
    window.removeEventListener('wheel', cancel);
    window.removeEventListener('touchstart', cancel);
    window.removeEventListener('keydown', cancel);
    window.removeEventListener('pointerdown', cancel);
  };

  // Any sign of the visitor taking control stops the automated scroll.
  window.addEventListener('wheel', cancel, { passive: true });
  window.addEventListener('touchstart', cancel, { passive: true });
  window.addEventListener('keydown', cancel);
  window.addEventListener('pointerdown', cancel);

  return cancel;
}
