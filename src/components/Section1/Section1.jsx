import { useRef, useLayoutEffect } from 'react';
import { gsap } from '../../animations/gsapSetup';
import { EASE, DURATION, DELAY } from '../../constants/animationConfig';
import { TEXTS } from '../../constants/texts';

/**
 * Section1 — the very first page the visitor lands on right after the gate
 * opens: the Quranic verse, the couple's names either side of a small gold
 * mark, and a short invitation line. After everything has gently settled,
 * the page begins a slow, cinematic auto-scroll down into Section 2.
 *
 * @param {Object} props
 * @param {boolean} props.active - true once the Gate sequence has finished;
 *        this is what triggers the entrance timeline + auto-scroll.
 */
export default function Section1({ active }) {
  const verseRef = useRef(null);
  const groomRef = useRef(null);
  const dividerRef = useRef(null);
  const brideRef = useRef(null);
  const invitationRef = useRef(null);

  useLayoutEffect(() => {
    if (!active) return;

    // Entrance timeline: verse -> names (one after another) -> invitation line.
    // Every element fades up from a soft blur — the same cinematic language
    // used throughout the site (see animations/scrollReveal.js for the
    // scroll-triggered equivalent used further down the page).
    // Entrance timeline only — auto-scroll removed for better performance;
    // the visitor scrolls freely at their own pace.
    const tl = gsap.timeline({
      defaults: { ease: EASE.cinematic },
    });

    tl.to(verseRef.current, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: DURATION.pageReveal,
    })
      .to(
        groomRef.current,
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: DURATION.pageReveal },
        '+=0.2'
      )
      .to(
        dividerRef.current,
        { opacity: 1, scale: 1, duration: 0.8 },
        DELAY.betweenNameLines
      )
      .to(
        brideRef.current,
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: DURATION.pageReveal },
        `+=${DELAY.betweenNameLines}`
      )
      .to(invitationRef.current, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: DURATION.pageReveal,
      });

    return () => tl.kill();
  }, [active]);

  return (
    <section
      id="section1"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-cream px-6 py-24"
    >
      {/* Hero background photo — the couple's chosen image fills the whole
          hero section, softly veiled so the text stays perfectly readable. */}
      <img
        src="/assets/images/backgrounds/875df307df0f2d0ff4a398afb984b2d6.jpg"
        alt=""
        aria-hidden="true"
        loading="eager"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Soft cream veil over the photo so the gold typography stays legible
          and the section keeps its calm, luxurious feel. */}
      <div className="absolute inset-0 bg-cream/70" />

      {/* Decorative sparkle texture, purely atmospheric, lazy-loaded since
          it never blocks the critical opening frame. */}
      <img
        src="/assets/images/decorations/sparkles.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-screen"
      />

      {/* Qur'anic verse — the only text at the very top of the page. */}
      <p
        ref={verseRef}
        className="relative z-10 max-w-3xl text-center font-arabic text-lg leading-loose text-ink/90 opacity-0 md:text-2xl"
        style={{ transform: 'translateY(24px)', filter: 'blur(8px)' }}
      >
        {TEXTS.quranVerse}
      </p>

      {/* Couple's names, centered, with the small gold mark between them. */}
      <div className="relative z-10 mt-14 flex flex-col items-center gap-5 md:mt-20">
        <h1
          ref={groomRef}
          className="font-arabic text-5xl text-gold text-glow opacity-0 md:text-7xl"
          style={{ transform: 'translateY(24px)', filter: 'blur(8px)' }}
        >
          {TEXTS.groomName}
        </h1>

        <span
          ref={dividerRef}
          className="font-display text-2xl text-gold-light opacity-0 md:text-3xl"
          style={{ transform: 'scale(0.6)' }}
        >
          {TEXTS.namesDivider}
        </span>

        <h1
          ref={brideRef}
          className="font-arabic text-5xl text-gold text-glow opacity-0 md:text-7xl"
          style={{ transform: 'translateY(24px)', filter: 'blur(8px)' }}
        >
          {TEXTS.brideName}
        </h1>

        <p
          ref={invitationRef}
          className="mt-6 max-w-lg text-center font-arabic text-base text-ink/80 opacity-0 md:text-xl"
          style={{ transform: 'translateY(24px)', filter: 'blur(8px)' }}
        >
          {TEXTS.heroInvitation}
        </p>
      </div>
    </section>
  );
}
