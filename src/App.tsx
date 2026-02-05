import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CartProvider } from './context/CartContext';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Story from './sections/Story';
import Lookbook from './sections/Lookbook';
import Shop from './sections/Shop';
import LifestyleSection from './sections/LifestyleSection';
import Newsletter from './sections/Newsletter';
import CartSidebar from './components/CartSidebar';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

// Lifestyle section data
const lifestyleSections = [
  {
    headline: 'STYLED FOR YOU',
    subheadline: 'Easy outfits that feel considered—without the effort.',
    ctaText: 'Get the look',
    topImage: '/lifestyle_01.jpg',
    bottomImage: '/lifestyle_02.jpg',
    zIndex: 50,
  },
  {
    headline: 'MADE FOR YOU',
    subheadline: 'Quality you can see. Comfort you can feel.',
    ctaText: 'Shop essentials',
    topImage: '/lifestyle_03.jpg',
    bottomImage: '/lifestyle_04.jpg',
    zIndex: 60,
  },
  {
    headline: 'CREATED FOR YOU',
    subheadline: 'Details that elevate the everyday.',
    ctaText: 'See the details',
    topImage: '/lifestyle_05.jpg',
    bottomImage: '/lifestyle_06.jpg',
    zIndex: 70,
  },
  {
    headline: 'CRAFTED FOR YOU',
    subheadline: 'Materials chosen to last. Shapes made to fit.',
    ctaText: 'Shop quality',
    topImage: '/lifestyle_07.jpg',
    bottomImage: '/lifestyle_08.jpg',
    zIndex: 80,
  },
  {
    headline: 'BUILT FOR YOU',
    subheadline: 'From weekday routines to weekend escapes.',
    ctaText: 'Shop now',
    topImage: '/lifestyle_09.jpg',
    bottomImage: '/lifestyle_10.jpg',
    zIndex: 90,
  },
];

function App() {
  useEffect(() => {
    // Wait for all ScrollTriggers to be created
    const timeout = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter((st) => st.vars.pin)
        .sort((a, b) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      
      if (!maxScroll || pinned.length === 0) return;

      // Build ranges and snap targets from pinned sections
      const pinnedRanges = pinned.map((st) => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      // Create global snap
      ScrollTrigger.create({
        snap: {
          snapTo: (value) => {
            // Check if within any pinned range (with buffer)
            const inPinned = pinnedRanges.some(
              (r) => value >= r.start - 0.02 && value <= r.end + 0.02
            );
            
            if (!inPinned) return value; // Flowing section: free scroll

            // Find nearest pinned center
            const target = pinnedRanges.reduce(
              (closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value)
                  ? r.center
                  : closest,
              pinnedRanges[0]?.center ?? 0
            );

            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        },
      });
    }, 100);

    return () => {
      clearTimeout(timeout);
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <CartProvider>
      <div className="relative">
        {/* Grain Overlay */}
        <div className="grain-overlay" />

        {/* Navigation */}
        <Navigation />

        {/* Main Content */}
        <main className="relative">
          {/* Section 1: Hero */}
          <Hero />

          {/* Section 2: Story */}
          <Story />

          {/* Section 3: Lookbook */}
          <Lookbook />

          {/* Section 4: Shop */}
          <Shop />

          {/* Sections 5-9: Lifestyle Sections */}
          {lifestyleSections.map((section, index) => (
            <LifestyleSection
              key={index}
              {...section}
            />
          ))}

          {/* Section 10: Newsletter + Footer */}
          <Newsletter />
        </main>

        {/* Cart Sidebar */}
        <CartSidebar />
      </div>
    </CartProvider>
  );
}

export default App;
