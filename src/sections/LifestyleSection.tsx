import { useRef, useLayoutEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface LifestyleSectionProps {
  headline: string;
  subheadline: string;
  ctaText: string;
  topImage: string;
  bottomImage: string;
  zIndex: number;
  id?: string;
}

const LifestyleSection = ({
  headline,
  subheadline,
  ctaText,
  topImage,
  bottomImage,
  zIndex,
  id,
}: LifestyleSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightTopCardRef = useRef<HTMLDivElement>(null);
  const rightBottomCardRef = useRef<HTMLDivElement>(null);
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

      scrollTl.fromTo(
        [subheadlineRef.current, ctaRef.current],
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.02, ease: 'none' },
        0.15
      );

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
        [subheadlineRef.current, ctaRef.current],
        { y: 0, opacity: 1 },
        { y: '10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id={id} className="section-pinned" style={{ zIndex }}>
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
          className="text-headline text-smartforge-text text-center"
          style={{ fontSize: 'clamp(28px, 4.5vw, 60px)' }}
        >
          {headline}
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
          src={topImage}
          alt="Lifestyle"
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
          src={bottomImage}
          alt="Lifestyle"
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
        {subheadline}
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
        {ctaText}
        <ArrowRight className="w-4 h-4" />
      </button>
    </section>
  );
};

export default LifestyleSection;
