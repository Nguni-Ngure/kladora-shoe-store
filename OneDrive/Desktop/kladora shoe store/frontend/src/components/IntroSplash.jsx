import { useEffect, useState } from 'react';

const WORD = 'KLADORA';

// Letter reveal timing (seconds, matches the inline animation delays below)
const LETTER_START = 0.4;
const LETTER_STEP = 0.12;
const LETTER_DURATION = 0.5;
const lastLetterEndMs = (LETTER_START + (WORD.length - 1) * LETTER_STEP + LETTER_DURATION) * 1000;

const TAGLINE_DELAY_MS = lastLetterEndMs + 300; // small buffer after last letter lands
const TAGLINE_FADE_MS = 800;
const TAGLINE_HOLD_MS = 1400; // fully visible, readable, before anything starts exiting
const TRANSITION_START_MS = TAGLINE_DELAY_MS + TAGLINE_FADE_MS + TAGLINE_HOLD_MS;
const TRANSITION_DURATION_MS = 800;
const DONE_MS = TRANSITION_START_MS + TRANSITION_DURATION_MS;

export default function IntroSplash({ children }) {
  const [phase, setPhase] = useState(() =>
    sessionStorage.getItem('kladora-intro-seen') ? 'done' : 'letters'
  );

  useEffect(() => {
    // Runs exactly once, on mount — NOT on every phase change. Scheduling
    // all four timers here (instead of re-scheduling from a [phase]
    // dependency) is what fixes the "keeps appearing and fading" glitch:
    // previously every phase change re-based new delays from that
    // moment, compounding into unpredictable repeats.
    if (sessionStorage.getItem('kladora-intro-seen')) return;

    const timers = [
      setTimeout(() => setPhase('tagline'), TAGLINE_DELAY_MS),
      setTimeout(() => setPhase('transition'), TRANSITION_START_MS),
      setTimeout(() => {
        setPhase('done');
        sessionStorage.setItem('kladora-intro-seen', '1');
      }, DONE_MS),
    ];

    return () => timers.forEach(clearTimeout);
  }, []); // <-- empty array: schedule once, never re-run

  const transitioning = phase === 'transition';

  return (
    <>
      {phase !== 'done' && (
        <div
          className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden"
          style={{
            transition: `transform ${TRANSITION_DURATION_MS}ms cubic-bezier(0.76, 0, 0.24, 1), opacity ${TRANSITION_DURATION_MS}ms ease`,
            transform: transitioning ? 'scale(1.15)' : 'scale(1)',
            opacity: transitioning ? 0 : 1,
            pointerEvents: transitioning ? 'none' : 'auto',
          }}
        >
          <div className="text-center px-6">
            <p
              className="text-gray-400 text-xs md:text-sm tracking-[0.3em] uppercase mb-3 opacity-0"
              style={{ animation: 'fadeIn 0.6s ease-out 0.1s forwards' }}
            >
              Welcome to
            </p>

            <h1
              className="text-white font-bold tracking-[0.25em] text-5xl md:text-7xl"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {WORD.split('').map((letter, i) => (
                <span
                  key={i}
                  className="inline-block opacity-0"
                  style={{
                    animation: `letterIn ${LETTER_DURATION}s ease-out ${LETTER_START + i * LETTER_STEP}s forwards`,
                  }}
                >
                  {letter}
                </span>
              ))}
            </h1>

            <p
              className="text-gray-400 italic mt-4 text-sm md:text-base tracking-widest opacity-0"
              style={{
                animation: `fadeIn ${TAGLINE_FADE_MS}ms ease-out ${TAGLINE_DELAY_MS}ms forwards`,
              }}
            >
              Where style meets aura
            </p>
          </div>

          <style>{`
            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(8px); }
              to { opacity: 1; transform: translateY(0); }
            }
            @keyframes letterIn {
              from { opacity: 0; transform: translateY(24px) scale(0.85); }
              to { opacity: 1; transform: translateY(0) scale(1); }
            }
          `}</style>
        </div>
      )}
      {children}
    </>
  );
}