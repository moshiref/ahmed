import { useRef, useLayoutEffect } from 'react';
import { revealOnScroll, revealDivider } from '../../animations/scrollReveal';
import { TEXTS } from '../../constants/texts';

/**
 * Section2 — "حفل زفافنا": the wedding-details section. Title, a thin
 * shimmering gold divider, a short invitation paragraph, and a luxurious
 * glass card holding the date (day / month / year) plus a closing line.
 */
export default function Section2() {
  const titleRef = useRef(null);
  const dividerRef = useRef(null);
  const bodyRef = useRef(null);
  const cardRef = useRef(null);

  useLayoutEffect(() => {
    const animations = [
      revealOnScroll(titleRef.current, { y: 30, blur: 8 }),
      revealDivider(dividerRef.current, { trigger: dividerRef.current }),
      revealOnScroll(bodyRef.current, { y: 30, blur: 8, start: 'top 85%' }),
      revealOnScroll(cardRef.current, {
        y: 60,
        blur: 14,
        scale: 0.94,
        duration: 1.8,
        start: 'top 88%',
      }),
    ];

    return () => animations.forEach((a) => a.scrollTrigger?.kill());
  }, []);

  const dateColumns = [
    { value: TEXTS.date.day, label: TEXTS.date.dayLabel },
    { value: TEXTS.date.month, label: TEXTS.date.monthLabel },
    { value: TEXTS.date.year, label: TEXTS.date.yearLabel },
  ];

  return (
    <section
      id="section2"
      className="relative flex min-h-screen w-full flex-col items-center justify-center gap-14 overflow-hidden bg-cream px-6 py-28"
    >
      {/* Ambient background photo for this section, very subtle. */}
      <img
        src="/assets/images/backgrounds/section2.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.05]"
      />

      {/* Decorative floral accents, tucked in the corners, lazy-loaded. */}
      <img
        src="/assets/images/decorations/flowers.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 opacity-40 md:h-80 md:w-80"
      />
      <img
        src="/assets/images/decorations/flowers.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rotate-180 opacity-40 md:h-80 md:w-80"
      />

      {/* Title + shimmering divider + intro paragraph */}
      <div className="relative z-10 flex max-w-2xl flex-col items-center text-center">
        <h2 ref={titleRef} className="font-arabic text-4xl text-ink md:text-6xl">
          {TEXTS.section2Title}
        </h2>

        <div ref={dividerRef} className="gold-divider mt-7" />

        <p
          ref={bodyRef}
          className="mt-9 font-arabic text-lg leading-loose text-ink/80 md:text-2xl"
        >
          {TEXTS.section2Body}
        </p>
      </div>

      {/* Wedding-date glass card — the section's signature element. */}
      <div
        ref={cardRef}
        className="glass-card golden-glow relative z-10 w-full max-w-xl rounded-[2rem] px-8 py-12 md:px-16 md:py-16"
      >
        <h3 className="mb-10 text-center font-arabic text-2xl text-gold md:text-3xl">
          {TEXTS.cardTitle}
        </h3>

        <div className="flex items-center justify-center gap-8 md:gap-16">
          {dateColumns.map((col, i) => (
            <div key={col.label} className="flex items-center gap-8 md:gap-16">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="h-14 w-px bg-gradient-to-b from-transparent via-gold to-transparent opacity-60 md:h-16"
                />
              )}
              <div className="flex flex-col items-center">
                {/* Numerals set in Cormorant Garamond italic for an elegant,
                    engraved-invitation feel. */}
                <span className="font-body text-4xl italic text-ink md:text-6xl">
                  {col.value}
                </span>
                {/* English labels set in Cinzel with wide tracking, matching
                    the formal, engraved display type used across the site. */}
                <span className="mt-2 font-display text-xs tracking-[0.3em] text-gold md:text-sm">
                  {col.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center font-arabic text-base text-ink/70 md:text-lg">
          {TEXTS.cardFooter}
        </p>
      </div>
    </section>
  );
}
