import { useRef, useLayoutEffect } from 'react';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCart } from '../context/CartContext';

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    id: 'prod-1',
    name: 'Leather Handbag',
    price: 289,
    image: '/product_01.jpg',
  },
  {
    id: 'prod-2',
    name: 'Classic Sunglasses',
    price: 149,
    image: '/product_02.jpg',
  },
  {
    id: 'prod-3',
    name: 'Oxford Shoes',
    price: 349,
    image: '/product_03.jpg',
  },
];

const Shop = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const productCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const { addItem, setIsCartOpen } = useCart();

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

      productCardsRef.current.forEach((card, i) => {
        if (card) {
          scrollTl.fromTo(
            card,
            { x: '60vw', y: i < 2 ? '-10vh' : '10vh', opacity: 0 },
            { x: 0, y: 0, opacity: 1, ease: 'none' },
            i * 0.05
          );
        }
      });

      scrollTl.fromTo(
        ctaRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.15
      );

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        leftCardRef.current,
        { x: 0, opacity: 1 },
        { x: '-55vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      productCardsRef.current.forEach((card) => {
        if (card) {
          scrollTl.fromTo(
            card,
            { x: 0, opacity: 1 },
            { x: '55vw', opacity: 0, ease: 'power2.in' },
            0.7
          );
        }
      });

      scrollTl.fromTo(
        ctaRef.current,
        { y: 0, opacity: 1 },
        { y: '10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleAddToCart = (product: typeof products[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    setIsCartOpen(true);
  };

  return (
    <section ref={sectionRef} id="shop" className="section-pinned z-40">
      {/* Left Headline Card */}
      <div
        ref={leftCardRef}
        className="absolute card-frame flex items-center justify-center p-8"
        style={{
          left: '6vw',
          top: '14vh',
          width: '30vw',
          height: '72vh',
        }}
      >
        <h2
          className="text-headline text-smartforge-text text-center"
          style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}
        >
          SHOP THE LATEST
        </h2>
      </div>

      {/* Product Cards Grid */}
      {/* Top Left Product */}
      <div
        ref={(el) => { productCardsRef.current[0] = el; }}
        className="absolute card-frame overflow-hidden group"
        style={{
          left: '38vw',
          top: '14vh',
          width: '28vw',
          height: '34vh',
        }}
      >
        <img
          src={products[0].image}
          alt={products[0].name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-4 left-4 right-4">
            <p className="text-white font-medium">{products[0].name}</p>
            <p className="text-white/80 text-sm">${products[0].price}</p>
            <button
              onClick={() => handleAddToCart(products[0])}
              className="mt-2 flex items-center gap-2 px-4 py-2 bg-white text-smartforge-text text-sm font-medium rounded-full hover:bg-smartforge-accent hover:text-white transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Top Right Product */}
      <div
        ref={(el) => { productCardsRef.current[1] = el; }}
        className="absolute card-frame overflow-hidden group"
        style={{
          left: '68vw',
          top: '14vh',
          width: '26vw',
          height: '34vh',
        }}
      >
        <img
          src={products[1].image}
          alt={products[1].name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-4 left-4 right-4">
            <p className="text-white font-medium">{products[1].name}</p>
            <p className="text-white/80 text-sm">${products[1].price}</p>
            <button
              onClick={() => handleAddToCart(products[1])}
              className="mt-2 flex items-center gap-2 px-4 py-2 bg-white text-smartforge-text text-sm font-medium rounded-full hover:bg-smartforge-accent hover:text-white transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Product (Wide) */}
      <div
        ref={(el) => { productCardsRef.current[2] = el; }}
        className="absolute card-frame overflow-hidden group"
        style={{
          left: '38vw',
          top: '52vh',
          width: '56vw',
          height: '34vh',
        }}
      >
        <img
          src={products[2].image}
          alt={products[2].name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-4 left-4 right-4">
            <p className="text-white font-medium">{products[2].name}</p>
            <p className="text-white/80 text-sm">${products[2].price}</p>
            <button
              onClick={() => handleAddToCart(products[2])}
              className="mt-2 flex items-center gap-2 px-4 py-2 bg-white text-smartforge-text text-sm font-medium rounded-full hover:bg-smartforge-accent hover:text-white transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <button
        ref={ctaRef}
        className="absolute btn-pill-outline"
        style={{
          right: '6vw',
          bottom: '6vh',
        }}
      >
        Browse all new arrivals
        <ArrowRight className="w-4 h-4" />
      </button>
    </section>
  );
};

export default Shop;
