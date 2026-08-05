/**
 * colors.js
 * ---------------------------------------------------------------------------
 * Single source of truth for the wedding site's color palette in JavaScript
 * land (Tailwind's own tokens live in `src/index.css` under `@theme`).
 *
 * Anything that needs a color value *inside JS* (GSAP tweens on boxShadow,
 * inline styles, canvas/SVG work, etc.) should import from here instead of
 * hard-coding a hex value again, so the palette only ever has one home.
 * ---------------------------------------------------------------------------
 */

export const COLORS = {
  cream: '#F8F6F2',      // page background
  gold: '#C8A96A',       // primary gold accent
  goldLight: '#E7C98A',  // light gold / highlight accent
  ink: '#2C2C2C',        // primary text color
  night: '#0B0A08',      // deep black used only during the opening cinematic
  glass: 'rgba(255,255,255,0.55)', // glass-white card base
};

// Pre-built rgba helpers for glow / shadow effects used across GSAP tweens.
export const GLOW = {
  soft: 'rgba(200, 169, 106, 0.25)',
  medium: 'rgba(200, 169, 106, 0.45)',
  strong: 'rgba(200, 169, 106, 0.65)',
};
