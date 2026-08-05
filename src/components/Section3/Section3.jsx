import { TEXTS } from '../../constants/texts';

/**
 * Section3 — The Groom
 * ---------------------------------------------------------------------------
 * A page from a luxury wedding album: the groom's portrait sits at the
 * center of the screen inside a quiet, palace-inspired golden frame —
 * layered 3D metal, minimal corner ornaments, a soft halo, and a faint
 * glass layer over the photo.
 *
 * All JS/GSAP animations were removed for performance — the frame and the
 * dedication line are simply visible, and the only remaining motion is a
 * couple of cheap, pure-CSS ambient effects (halo breathing + sheen).
 * ---------------------------------------------------------------------------
 */
export default function Section3() {
  return (
    <section
      id="section3"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6 py-24"
    >
      {/* Portrait in its luxury frame — the single focal point of the page. */}
      <div className="relative">
        {/* Soft golden halo breathing behind the frame. */}
        <div className="lux-halo" aria-hidden="true" />

        <div className="lux-frame">
          {/* Minimal classical ornaments — four corners only. */}
          <span className="lux-corner lux-corner-tl" aria-hidden="true" />
          <span className="lux-corner lux-corner-tr" aria-hidden="true" />
          <span className="lux-corner lux-corner-bl" aria-hidden="true" />
          <span className="lux-corner lux-corner-br" aria-hidden="true" />

          {/* The photo itself: full image, no cropping, no distortion. */}
          <div className="relative overflow-hidden rounded-[10px]">
            <img
              src="/assets/images/people/groom.jpg"
              alt={TEXTS.groomName}
              loading="lazy"
              className="block h-auto w-[min(78vw,420px)] object-contain"
            />
            {/* Faint luxury glass layer over the photo. */}
            <div className="lux-glass" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Dedication line directly beneath the portrait. */}
      <p className="relative z-10 mt-12 max-w-xl text-center font-arabic text-lg leading-loose text-ink/85 md:text-2xl">
        {TEXTS.groomSectionText}
      </p>
    </section>
  );
}
