import { useRef, useLayoutEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Lookbook = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0% - 30%)
      scrollTl.fromTo(
        leftCardRef.current,
        { x: '-70vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        rightCardRef.current,
        { x: '70vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      if (headlineRef.current) {
        const chars = headlineRef.current.querySelectorAll('.char');
        scrollTl.fromTo(
          chars,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.01, ease: 'none' },
          0.05
        );
      }

      scrollTl.fromTo(
        [subheadlineRef.current, ctaRef.current],
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.02, ease: 'none' },
        0.1
      );

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        leftCardRef.current,
        { x: 0, opacity: 1 },
        { x: '-60vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        rightCardRef.current,
        { x: 0, opacity: 1 },
        { x: '60vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        headlineRef.current,
        { y: 0, opacity: 1 },
        { y: '-18vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [subheadlineRef.current, ctaRef.current],
        { y: 0, opacity: 1 },
        { y: '10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const headlineText = 'NEW COLLECTION';

  return (
    <section ref={sectionRef} id="lookbook" className="section-pinned z-30">
      {/* Left Wide Card */}
      <div
        ref={leftCardRef}
        className="absolute card-frame overflow-hidden"
        style={{
          left: '6vw',
          top: '14vh',
          width: '56vw',
          height: '72vh',
        }}
      >
        <img
          src="/lookbook_wide.jpg"
          alt="Lookbook wide shot"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Portrait Card */}
      <div
        ref={rightCardRef}
        className="absolute card-frame overflow-hidden"
        style={{
          left: '64vw',
          top: '14vh',
          width: '30vw',
          height: '72vh',
        }}
      >
        <img
          src="/lookbook_portrait.jpg"
          alt="Lookbook portrait"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Headline */}
      <h2
        ref={headlineRef}
        className="absolute text-headline text-smartforge-text pointer-events-none"
        style={{
          left: '8vw',
          top: '5vh',
          fontSize: 'clamp(48px, 8vw, 120px)',
          zIndex: 20,
        }}
      >
        {headlineText.split('').map((char, i) => (
          <span key={i} className="char inline-block">
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </h2>

      {/* Subheadline */}
      <p
        ref={subheadlineRef}
        className="absolute text-smartforge-text-secondary text-base lg:text-lg max-w-md"
        style={{
          left: '6vw',
          bottom: '6vh',
        }}
      >
        Soft palettes, clean lines, and pieces that move with you.
      </p>

      {/* CTA Button */}
      <button
        ref={ctaRef}
        className="absolute btn-pill-outline"
        style={{
          right: '6vw',
          bottom: '6vh',
        }}
      >
        View the lookbook
        <ArrowRight className="w-4 h-4" />
      </button>
    </section>
  );
};

export default Lookbook;
