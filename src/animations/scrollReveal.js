/**
 * scrollReveal.js
 * ---------------------------------------------------------------------------
 * Reusable "cinematic reveal" used by every section: elements start slightly
 * lower, blurred and scaled down, then ease up into full focus as they enter
 * the viewport. This is the one visual grammar for "content appearing"
 * across the whole site — no bounce, no pop, just a slow soft resolve.
 * ---------------------------------------------------------------------------
 */

import { gsap } from './gsapSetup';
import { EASE, DURATION } from '../constants/animationConfig';

/**
 * Reveals a single element (or a NodeList/array of elements) as it scrolls
 * into view.
 *
 * @param {Element|Element[]|NodeList} targets - element(s) to animate
 * @param {Object} [options]
 * @param {number} [options.y=40] - starting vertical offset (px)
 * @param {number} [options.blur=10] - starting blur amount (px)
 * @param {number} [options.scale=0.96] - starting scale
 * @param {number} [options.duration=DURATION.sectionFade]
 * @param {number} [options.stagger=0.15] - stagger between multiple targets
 * @param {string|Element} [options.trigger] - ScrollTrigger trigger (defaults to targets)
 * @param {string} [options.start='top 80%'] - ScrollTrigger start position
 */
export function revealOnScroll(targets, options = {}) {
  const {
    y = 40,
    blur = 10,
    scale = 0.96,
    duration = DURATION.sectionFade,
    stagger = 0.15,
    trigger,
    start = 'top 80%',
  } = options;

  return gsap.fromTo(
    targets,
    {
      opacity: 0,
      y,
      scale,
      filter: `blur(${blur}px)`,
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      duration,
      stagger,
      ease: EASE.cinematic,
      scrollTrigger: {
        trigger: trigger || targets,
        start,
        toggleActions: 'play none none reverse',
      },
    }
  );
}

/**
 * Animates the shimmering gold divider's width from 0 to full as it enters
 * the viewport (used below section titles).
 */
export function revealDivider(target, options = {}) {
  const { duration = 1.4, trigger, start = 'top 85%' } = options;

  return gsap.fromTo(
    target,
    { width: 0, opacity: 0 },
    {
      width: '120px',
      opacity: 1,
      duration,
      ease: EASE.cinematic,
      scrollTrigger: {
        trigger: trigger || target,
        start,
        toggleActions: 'play none none reverse',
      },
    }
  );
}
