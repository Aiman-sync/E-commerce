import { useRef, useLayoutEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Story = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightTopCardRef = useRef<HTMLDivElement>(null);
  const rightBottomCardRef = useRef<HTMLDivElement>(null);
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
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        rightTopCardRef.current,
        { x: '60vw', y: '-20vh', opacity: 0 },
        { x: 0, y: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        rightBottomCardRef.current,
        { x: '60vw', y: '20vh', opacity: 0 },
        { x: 0, y: 0, opacity: 1, ease: 'none' },
        0.05
      );

      if (headlineRef.current) {
        const chars = headlineRef.current.querySelectorAll('.char');
        scrollTl.fromTo(
          chars,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.01, ease: 'none' },
          0.1
        );
      }

      scrollTl.fromTo(
        [subheadlineRef.current, ctaRef.current],
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.02, ease: 'none' },
        0.15
      );

      // SETTLE (30% - 70%): Hold

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        leftCardRef.current,
        { x: 0, opacity: 1 },
        { x: '-55vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        rightTopCardRef.current,
        { x: 0, opacity: 1 },
        { x: '55vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        rightBottomCardRef.current,
        { x: 0, opacity: 1 },
        { x: '55vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        headlineRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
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

  const headlineText = 'DESIGNED FOR YOU';

  const scrollToShop = () => {
    const element = document.querySelector('#shop');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={sectionRef} id="about" className="section-pinned z-20">
      {/* Left Headline Card */}
      <div
        ref={leftCardRef}
        className="absolute card-frame flex items-center justify-center p-8"
        style={{
          left: '6vw',
          top: '14vh',
          width: '40vw',
          height: '72vh',
        }}
      >
        <h2
          ref={headlineRef}
          className="text-headline text-smartforge-text text-center"
          style={{ fontSize: 'clamp(32px, 5vw, 64px)' }}
        >
          {headlineText.split('').map((char, i) => (
            <span key={i} className="char inline-block">
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h2>
      </div>

      {/* Right Top Card */}
      <div
        ref={rightTopCardRef}
        className="absolute card-frame overflow-hidden"
        style={{
          left: '50vw',
          top: '14vh',
          width: '44vw',
          height: '34vh',
        }}
      >
        <img
          src="/story_top.jpg"
          alt="Lifestyle detail"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Bottom Card */}
      <div
        ref={rightBottomCardRef}
        className="absolute card-frame overflow-hidden"
        style={{
          left: '50vw',
          top: '52vh',
          width: '44vw',
          height: '34vh',
        }}
      >
        <img
          src="/story_bottom.jpg"
          alt="Product flat lay"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Subheadline */}
      <p
        ref={subheadlineRef}
        className="absolute text-smartforge-text-secondary text-base lg:text-lg max-w-sm"
        style={{
          left: '6vw',
          bottom: '6vh',
        }}
      >
        Minimal form. Maximum function. Built for real life.
      </p>

      {/* CTA Button */}
      <button
        ref={ctaRef}
        onClick={scrollToShop}
        className="absolute btn-pill-outline"
        style={{
          right: '6vw',
          bottom: '6vh',
        }}
      >
        Explore the collection
        <ArrowRight className="w-4 h-4" />
      </button>
    </section>
  );
};

export default Story;
