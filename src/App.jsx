import { useState, useEffect } from 'react';
import Gate from './components/Gate/Gate';
import Section1 from './components/Section1/Section1';
import Section2 from './components/Section2/Section2';
import Section3 from './components/Section3/Section3';
import Section4 from './components/Section4/Section4';
import Section5 from './components/Section5/Section5';
import PetalField from './components/shared/PetalField';
import { ScrollTrigger } from './animations/gsapSetup';

/**
 * App
 * ---------------------------------------------------------------------------
 * Orchestrates the overall experience:
 *   1. While the Gate cinematic plays, the page scroll is locked so the
 *      visitor can't accidentally scroll past the opening sequence.
 *   2. Once the Gate reports it's finished, scrolling unlocks, Section 1's
 *      entrance animation + auto-scroll begin, and the mute toggle appears.
 * ---------------------------------------------------------------------------
 */
function App() {
  const [gateFinished, setGateFinished] = useState(false);

  // Lock/unlock page scroll while the gate cinematic is playing.
  useEffect(() => {
    document.body.style.overflow = gateFinished ? 'auto' : 'hidden';

    // Section 2's scroll-triggered reveals were measured while the body was
    // still locked/hidden behind the gate; refresh ScrollTrigger once the
    // real page becomes visible so trigger positions are accurate.
    if (gateFinished) {
      const id = requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => cancelAnimationFrame(id);
    }
  }, [gateFinished]);

  return (
    <>
      {!gateFinished && <Gate onFinished={() => setGateFinished(true)} />}

      {/* Dense ambient flowers & stars layer covering the whole site, sitting
          behind the content but above the cream page background. */}
      <div className="pointer-events-none fixed inset-0 z-[5]">
        <PetalField variant="light" density={48} />
      </div>

      <main className="relative z-10">
        <Section1 active={gateFinished} />
        <Section3 />
        <Section2 />
        <Section4 />
        <Section5 />
      </main>
    </>
  );
}

export default App;
