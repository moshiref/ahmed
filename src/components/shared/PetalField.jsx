import { useMemo } from 'react';

/**
 * PetalField
 * ---------------------------------------------------------------------------
 * A full-screen field of softly falling flowers & twinkling stars.
 * Used as the loading/gate backdrop AND as the ambient background layer for
 * the whole site, so the entire experience feels wrapped in petals.
 *
 * Everything is generated procedurally (no image assets needed) and animated
 * with pure CSS keyframes defined in index.css — cheap, smooth, and infinite.
 *
 * @param {Object} props
 * @param {'dark'|'light'} props.variant - 'dark' for the gate/loading scene
 *        (bright petals on night background), 'light' for the page sections
 *        (soft gold/rose petals over the cream background).
 * @param {number} [props.density=28] - how many petals/stars to render.
 * ---------------------------------------------------------------------------
 */

const PETAL_COLORS = {
  dark: ['#E7C98A', '#F3D9A4', '#E8B4B8', '#F6E7C8', '#D4AF6A'],
  light: ['#E8B4B8', '#E7C98A', '#F3D9A4', '#E5C1C5', '#D9B98A'],
};

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

export default function PetalField({ variant = 'dark', density = 28 }) {
  const petals = useMemo(() => {
    const colors = PETAL_COLORS[variant] ?? PETAL_COLORS.dark;
    return Array.from({ length: density }, (_, i) => {
      const size = randomBetween(10, 26);
      return {
        id: `petal-${i}`,
        left: randomBetween(0, 100),
        size,
        color: colors[i % colors.length],
        duration: randomBetween(7, 14),
        delay: randomBetween(-14, 0),
        swayDuration: randomBetween(2.4, 4.5),
        spinDuration: randomBetween(3, 7),
        opacity: randomBetween(0.55, 0.95),
        round: Math.random() > 0.5,
      };
    });
  }, [variant, density]);

  const stars = useMemo(() => {
    const count = Math.round(density * 1.4);
    return Array.from({ length: count }, (_, i) => ({
      id: `star-${i}`,
      left: randomBetween(0, 100),
      top: randomBetween(0, 100),
      size: randomBetween(1.5, 3.5),
      duration: randomBetween(1.6, 3.6),
      delay: randomBetween(-4, 0),
      opacity: randomBetween(0.5, 1),
    }));
  }, [density]);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Twinkling stars scattered across the whole screen */}
      {stars.map((s) => (
        <span
          key={s.id}
          className="petal-star"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            opacity: s.opacity,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}

      {/* Falling flowers / petals */}
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal-fall"
          style={{
            left: `${p.left}%`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        >
          <span
            className="petal-sway"
            style={{ animationDuration: `${p.swayDuration}s` }}
          >
            <span
              className="petal-spin block"
              style={{
                width: p.size,
                height: p.size * 0.82,
                opacity: p.opacity,
                animationDuration: `${p.spinDuration}s`,
              }}
            >
              <svg viewBox="0 0 32 32" width="100%" height="100%">
                {p.round ? (
                  /* Soft rose-like bloom: layered petals */
                  <g fill={p.color}>
                    <ellipse cx="16" cy="9" rx="5" ry="7" />
                    <ellipse cx="16" cy="23" rx="5" ry="7" />
                    <ellipse cx="9" cy="16" rx="7" ry="5" />
                    <ellipse cx="23" cy="16" rx="7" ry="5" />
                    <circle cx="16" cy="16" r="4.5" fill="#F6E7C8" />
                  </g>
                ) : (
                  /* Simple falling petal shape */
                  <path
                    d="M16 2 C24 8 27 16 16 30 C5 16 8 8 16 2 Z"
                    fill={p.color}
                  />
                )}
              </svg>
            </span>
          </span>
        </span>
      ))}
    </div>
  );
}
