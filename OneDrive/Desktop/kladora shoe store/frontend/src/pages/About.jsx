import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function About() {
    const pinSectionRef = useRef(null);
    const pinTargetRef = useRef(null);

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: pinSectionRef.current,
      start: 'top top+=90',
      end: 'bottom bottom',
      pin: pinTargetRef.current,
      pinSpacing: false,
    });
  }, { scope: pinSectionRef });

  return (
    <div className="bg-[var(--kd-bg)] min-h-screen">
    <SEO
      title="Our Story | About Kladora"
      description="Kladora is one platform to browse, order, and buy any shoe brand — no hunting across a dozen stores. Learn how it started and what we're building."
    />
      <Header />

      {/* About's own landing hero */}
      <section className="h-[70vh] flex flex-col items-center justify-center text-center px-6 border-b border-[var(--kd-border)]">
        <h1
          className="text-[var(--kd-text)] text-4xl md:text-6xl font-bold uppercase"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Our Story
        </h1>
        <p className="text-[var(--kd-accent)] italic mt-4 text-lg">Where style meets aura</p>
      </section>

<section ref={pinSectionRef} className="max-w-6xl mx-auto px-6 py-20">
  <div className="grid md:grid-cols-2 gap-10 items-start">
    <div ref={pinTargetRef} className="md:pt-4">
      <h2 className="text-[var(--kd-text)] text-3xl font-bold mb-2">
        Our Mission
      </h2>
      <p className="text-[var(--kd-accent)] italic text-lg">
        One platform. Every shoe. No hunting around.
      </p>
    </div>

    <div className="flex flex-col gap-16">
      <div>
        <p className="text-[var(--kd-muted)] leading-relaxed">
          Kladora exists to give people one platform to access any shoe brand,
          make an order, and buy the exact pair they want — without needing
          to hunt across a dozen different stores.
        </p>
      </div>

      <div>
        <h2 className="text-[var(--kd-text)] text-2xl font-bold mb-4">How It Started</h2>
        {/*
          PLACEHOLDER — replace this paragraph with the real story of how
          you and Morgan founded Kladora. Keep it in first person / your
          own voice; this is scaffolding, not a real account of events.
        */}
        <p className="text-[var(--kd-muted)] leading-relaxed italic border border-dashed border-[var(--kd-border)] rounded-lg p-6">
          [Replace this with the real founding story — how you and Morgan
          started Kladora, what problem you were solving, and what led to
          building this platform.]
        </p>
      </div>
    </div>
  </div>
</section>

      <Footer />
    </div>
  );
}