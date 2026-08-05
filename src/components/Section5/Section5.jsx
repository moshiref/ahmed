import { useRef, useLayoutEffect } from 'react';
import { revealOnScroll, revealDivider } from '../../animations/scrollReveal';
import { TEXTS } from '../../constants/texts';

/**
 * Section5 — "شاركنا أمنياتك": the closing congratulations section.
 * ---------------------------------------------------------------------------
 * The warm, elegant finale of the experience: a title with its shimmering
 * gold divider, a short invitation to send wishes, a large Glassmorphism
 * WhatsApp button with a thin gold frame, and a closing thank-you line.
 *
 * Entrance choreography (all scroll-triggered, cinematic easing):
 *   1. Title fades up.
 *   2. Gold divider sweeps in.
 *   3. Body text fades up.
 *   4. The button resolves with Fade + Scale.
 *   5. Closing line fades in last.
 * ---------------------------------------------------------------------------
 */
export default function Section5() {
  const titleRef = useRef(null);
  const dividerRef = useRef(null);
  const bodyRef = useRef(null);
  const buttonRef = useRef(null);
  const footerRef = useRef(null);

  useLayoutEffect(() => {
    const animations = [
      // 1. Title — Fade Up
      revealOnScroll(titleRef.current, { y: 30, blur: 8 }),

      // 2. Shimmering gold divider
      revealDivider(dividerRef.current, { trigger: dividerRef.current }),

      // 3. Body text
      revealOnScroll(bodyRef.current, { y: 30, blur: 8, start: 'top 85%' }),

      // 4. The WhatsApp button — Fade + Scale
      revealOnScroll(buttonRef.current, {
        y: 40,
        blur: 10,
        scale: 0.92,
        duration: 1.6,
        start: 'top 88%',
      }),

      // 5. Closing line
      revealOnScroll(footerRef.current, {
        y: 20,
        blur: 6,
        duration: 1.3,
        start: 'top 92%',
      }),
    ];

    return () => animations.forEach((a) => a.scrollTrigger?.kill());
  }, []);

  const handleWhatsAppClick = () => {
    // TODO: replace with the couple's actual WhatsApp number.
    const phoneNumber = TEXTS.whatsappNumber;
    const message = encodeURIComponent(TEXTS.whatsappMessage);
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="section5"
      className="section5-lux relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6 py-28"
    >
      {/* Warm, calm luxury background — same language as Section 4. */}
      <div className="section5-bg" aria-hidden="true" />

      {/* Title + shimmering gold divider */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <h2 ref={titleRef} className="font-arabic text-4xl text-ink md:text-6xl">
          {TEXTS.section5Title}
        </h2>

        <div ref={dividerRef} className="gold-divider mt-7" />
      </div>

      {/* Invitation text */}
      <p
        ref={bodyRef}
        className="relative z-10 mt-10 max-w-2xl text-center font-arabic text-lg leading-loose text-ink/80 md:text-2xl"
      >
        {TEXTS.section5Body}
      </p>

      {/* The WhatsApp button — the section's centerpiece. */}
      <button
        ref={buttonRef}
        type="button"
        onClick={handleWhatsAppClick}
        className="whatsapp-btn relative z-10 mt-14 flex items-center gap-4 rounded-full px-10 py-5 md:px-14 md:py-6"
        aria-label={TEXTS.whatsappButtonLabel}
      >
        {/* WhatsApp icon */}
        <svg
          className="whatsapp-icon"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>

        <span className="font-arabic text-xl text-ink md:text-2xl">
          {TEXTS.whatsappButtonLabel}
        </span>
      </button>

      {/* Closing thank-you line */}
      <p
        ref={footerRef}
        className="relative z-10 mt-12 max-w-xl text-center font-arabic text-base leading-loose text-ink/70 md:text-lg"
      >
        {TEXTS.section5Footer}
      </p>
    </section>
  );
}
