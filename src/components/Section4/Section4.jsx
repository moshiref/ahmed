import { useRef, useLayoutEffect } from 'react';
import { revealOnScroll, revealDivider } from '../../animations/scrollReveal';
import { TEXTS } from '../../constants/texts';

/**
 * Section4 — "موعد ومكان الحفل": the venue & time section.
 * ---------------------------------------------------------------------------
 * The most luxurious section of the site: a warm, calm ambient background,
 * a shimmering gold divider, and a Glassmorphism card with a thin golden
 * frame holding every wedding detail (hall, address, day, date, time).
 *
 * Entrance choreography (all scroll-triggered, cinematic easing):
 *   1. Title fades up.
 *   2. Gold divider sweeps in with its continuous shimmer.
 *   3. The glass card resolves with Fade + Blur + Scale.
 *   4. Card rows stagger in one by one.
 *   5. A whisper-soft golden glow appears on card hover (pure CSS).
 * ---------------------------------------------------------------------------
 */
export default function Section4() {
  const titleRef = useRef(null);
  const dividerRef = useRef(null);
  const cardRef = useRef(null);
  const rowsRef = useRef(null);
  const footerRef = useRef(null);

  useLayoutEffect(() => {
    const rows = rowsRef.current ? Array.from(rowsRef.current.children) : [];

    const animations = [
      // 1. Title — Fade Up
      revealOnScroll(titleRef.current, { y: 30, blur: 8 }),

      // 2. Shimmering gold divider
      revealDivider(dividerRef.current, { trigger: dividerRef.current }),

      // 3. The glass card — Fade + Blur + Scale
      revealOnScroll(cardRef.current, {
        y: 60,
        blur: 16,
        scale: 0.93,
        duration: 1.9,
        start: 'top 85%',
      }),

      // 4. Card rows stagger in sequence (hall, address, day, date, time)
      revealOnScroll(rows, {
        y: 26,
        blur: 8,
        scale: 0.98,
        duration: 1.2,
        stagger: 0.18,
        trigger: cardRef.current,
        start: 'top 78%',
      }),

      // 5. Closing line beneath the card content
      revealOnScroll(footerRef.current, {
        y: 20,
        blur: 6,
        duration: 1.3,
        trigger: cardRef.current,
        start: 'top 70%',
      }),
    ];

    return () => animations.forEach((a) => a.scrollTrigger?.kill());
  }, []);

  const v = TEXTS.venue;

  const rows = [
    { icon: '📍', label: v.hallLabel, value: v.hallName },
    { icon: '📌', label: v.addressLabel, value: v.address },
    { icon: '📅', label: v.dayLabel, value: v.dayName },
    { icon: '🗓', label: v.dateLabel, value: v.dateValue },
    { icon: '🕗', label: v.timeLabel, value: v.timeValue },
  ];

  return (
    <section
      id="section4"
      className="section4-lux relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6 py-28"
    >
      {/* Warm, calm luxury background: soft radial golden light over cream. */}
      <div className="section4-bg" aria-hidden="true" />

      {/* Title + shimmering gold divider */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <h2 ref={titleRef} className="font-arabic text-4xl text-ink md:text-6xl">
          {TEXTS.section4Title}
        </h2>

        <div ref={dividerRef} className="gold-divider mt-7" />
      </div>

      {/* The luxury glass card — the section's centerpiece. */}
      <div
        ref={cardRef}
        className="glass-card venue-card relative z-10 mt-16 w-full max-w-xl rounded-[2rem] px-8 py-12 md:px-14 md:py-14"
      >
        {/* Faint golden inner light at the top of the card. */}
        <div className="venue-card-light" aria-hidden="true" />

        <div ref={rowsRef} className="relative flex flex-col">
          {rows.map((row, i) => (
            <div key={row.label}>
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="mx-auto my-6 block h-px w-3/4 bg-gradient-to-r from-transparent via-gold/40 to-transparent"
                />
              )}

              <div className="flex flex-col items-center gap-2 text-center">
                {/* Golden icon in a soft glowing circle */}
                <span className="venue-icon" aria-hidden="true">
                  {row.icon}
                </span>

                <span className="font-display text-xs tracking-[0.35em] text-gold md:text-sm">
                  {row.label}
                </span>

                <span className="font-arabic text-2xl leading-relaxed text-ink md:text-3xl">
                  {row.value}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Closing line at the bottom of the card */}
        <p
          ref={footerRef}
          className="relative mt-10 border-t border-gold/25 pt-8 text-center font-arabic text-base leading-loose text-ink/75 md:text-lg"
        >
          {v.footer}
        </p>
      </div>
    </section>
  );
}
