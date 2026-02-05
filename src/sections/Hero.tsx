import { useEffect, useRef, useLayoutEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  // Entrance animation on load
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      // Cards slide in
      tl.fromTo(
        leftCardRef.current,
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, duration: 1.2 },
        0
      );

      tl.fromTo(
        rightCardRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, duration: 1.2 },
        0
      );

      // Headline reveal
      if (headlineRef.current) {
        const chars = headlineRef.current.querySelectorAll('.char');
        tl.fromTo(
          chars,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.03 },
          0.4
        );
      }

      // Subheadline + CTA
      tl.fromTo(
        [subheadlineRef.current, ctaRef.current],
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
        0.8
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven exit animation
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
          onLeaveBack: () => {
            // Reset all elements when scrolling back to top
            gsap.set([leftCardRef.current, rightCardRef.current], { x: 0, opacity: 1 });
            gsap.set(headlineRef.current, { y: 0, opacity: 1 });
            gsap.set([subheadlineRef.current, ctaRef.current], { y: 0, opacity: 1 });
          },
        },
      });

      // SETTLE (0% - 70%): Hold position
      // EXIT (70% - 100%): Elements exit
      scrollTl.fromTo(
        leftCardRef.current,
        { x: 0, opacity: 1 },
        { x: '-55vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        rightCardRef.current,
        { x: 0, opacity: 1 },
        { x: '55vw', opacity: 0, ease: 'power2.in' },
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

  const headlineText = 'HELLO';

  const scrollToShop = () => {
    const element = document.querySelector('#shop');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={sectionRef} className="section-pinned z-10">
      {/* Left Card - Portrait */}
      <div
        ref={leftCardRef}
        className="absolute card-frame"
        style={{
          left: '6vw',
          top: '14vh',
          width: '38vw',
          height: '72vh',
        }}
      >
        <img
          src="/hero_portrait.jpg"
          alt="Lifestyle portrait"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Card - Product Still */}
      <div
        ref={rightCardRef}
        className="absolute card-frame"
        style={{
          left: '52vw',
          top: '14vh',
          width: '42vw',
          height: '72vh',
        }}
      >
        <img
          src="/hero_product.jpg"
          alt="Product still life"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Headline */}
      <h1
        ref={headlineRef}
        className="absolute text-headline text-smartforge-text pointer-events-none"
        style={{
          left: '8vw',
          top: '5vh',
          fontSize: 'clamp(64px, 10vw, 140px)',
          zIndex: 20,
        }}
      >
        {headlineText.split('').map((char, i) => (
          <span key={i} className="char inline-block">
            {char}
          </span>
        ))}
      </h1>

      {/* Subheadline */}
      <p
        ref={subheadlineRef}
        className="absolute text-smartforge-text-secondary text-base lg:text-lg max-w-sm"
        style={{
          left: '6vw',
          bottom: '6vh',
        }}
      >
        A clean edit of essentials—made to mix, match, and live in.
      </p>

      {/* CTA Button */}
      <button
        ref={ctaRef}
        onClick={scrollToShop}
        className="absolute btn-pill"
        style={{
          right: '6vw',
          bottom: '6vh',
        }}
      >
        Shop the drop
        <ArrowRight className="w-4 h-4" />
      </button>
    </section>
  );
};

export default Hero;
