import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import heroBg from '../assets/hero-bg.png';
import heroShoe from '../assets/hero-shoe.png';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero() {
  const [activeThumb, setActiveThumb] = useState(1);
  const heroRef = useRef(null);
  const bgRef = useRef(null);

  useGSAP(() => {
  gsap.to(bgRef.current, {
    backgroundPosition: '50% 70%',
    ease: 'none',
    scrollTrigger: {
      trigger: heroRef.current,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });
  }, { scope: heroRef });

  return (
    <section ref={heroRef} className="bg-[var(--kd-bg)] px-6 py-12">
      <div className="max-w-6xl mx-auto">

        {/* MAIN HERO GRID */}
        <div className="grid md:grid-cols-2 gap-10 items-start">

          {/* ================= LEFT COLUMN ================= */}
          <div className="flex flex-col">

            {/* LEFT PICTURE */}
            <div
              ref={bgRef}
              className="relative rounded-2xl overflow-hidden h-[500px] flex items-end"
              style={{
                backgroundImage: `url(${heroBg})`,
                backgroundSize: 'cover',
                backgroundPosition: '50% 30%',
              }}
            >
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/50"></div>

              {/* Text on image */}
              <div className="relative z-10 p-8">
                <h1
                  className="text-white text-5xl md:text-6xl font-black leading-[0.95] uppercase drop-shadow-lg"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  WHERE STYLE
                  <br />
                  <span className="text-gray-200 drop-shadow-lg">
                    MEETS AURA.
                  </span>

                  <span className="text-gray-200 drop-shadow-lg text-2xl md:text-3xl block mt-2 normal-case font-semibold">
                    Enabling you to browse and order any shoe in one platform.
                  </span>
                </h1>
              </div>
            </div>

            {/* LEFT SIDE INFORMATION */}
            <div className="mt-10 flex flex-col">

              <div>
                <p
                  className="text-[var(--kd-accent)] font-bold tracking-widest text-sm mb-1"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  KLADORA
                </p>

                <p className="text-[var(--kd-muted)] max-w-md">
                  Discover next-gen sneakers crafted for comfort, performance,
                  and street-ready style.
                </p>

                <Link
                  to="/shop"
                  className="inline-block mt-5 bg-[var(--kd-accent)] text-[var(--kd-accent-text)] px-6 py-3 rounded-full font-semibold text-sm hover:bg-[var(--kd-accent-hover)] transition-colors"
                >
                  Shop Now
                </Link>
              </div>

              {/* NAVIGATION BOXES */}
              <div className="flex gap-3 mt-8">

                {[0, 1, 2].map((i) => (
                  <button
                    key={i}
                    onClick={() => setActiveThumb(i)}
                    className={`w-14 h-14 rounded-lg border-2 transition-colors ${
                      activeThumb === i
                        ? 'border-[var(--kd-accent)] bg-[var(--kd-surface)]'
                        : 'border-[var(--kd-border)] bg-[var(--kd-surface)]'
                    }`}
                    aria-label={`View slide ${i + 1}`}
                  >
                    <span className="sr-only">
                      Slide {i + 1}
                    </span>
                  </button>
                ))}

              </div>
            </div>
          </div>

          {/* ================= RIGHT COLUMN ================= */}
          <div className="relative">

            {/* TALL RIGHT PICTURE */}
            <div className="relative rounded-2xl overflow-hidden h-[900px]">

              <img
                src={heroShoe}
                alt="Featured shoe"
                className="absolute inset-0 w-full h-full object-fill"
              />

              {/* FEATURE LABELS */}

              <span className="absolute top-[42%] left-[6%] bg-[var(--kd-bg)] border border-[var(--kd-accent)] text-[var(--kd-text)] text-xs px-3 py-1 rounded-full shadow-sm">
                Lightweight Build
              </span>

              <span className="absolute top-[53%] right-[8%] bg-[var(--kd-bg)] border border-[var(--kd-accent)] text-[var(--kd-text)] text-xs px-3 py-1 rounded-full shadow-sm">
                100% Comfort
              </span>

              <span className="absolute top-[70%] right-[4%] bg-[var(--kd-bg)] border border-[var(--kd-accent)] text-[var(--kd-text)] text-xs px-3 py-1 rounded-full shadow-sm">
                Shock Absorption
              </span>

              <span className="absolute top-[63%] left-[4%] bg-[var(--kd-bg)] border border-[var(--kd-accent)] text-[var(--kd-text)] text-xs px-3 py-1 rounded-full shadow-sm">
                Breathable Fabric
              </span>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}