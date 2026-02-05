import { useRef, useLayoutEffect, useState } from 'react';
import { Send, Check, Instagram, Twitter, Facebook } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const footerLinks = {
  shop: ['New Arrivals', 'Best Sellers', 'Accessories', 'Sale'],
  company: ['About Us', 'Careers', 'Press', 'Sustainability'],
  support: ['Contact', 'FAQs', 'Shipping', 'Returns'],
};

const Newsletter = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Newsletter card animation
      gsap.fromTo(
        cardRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Footer animation
      gsap.fromTo(
        footerRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 3000);
    }
  };

  return (
    <section ref={sectionRef} id="contact" className="relative bg-smartforge-bg">
      {/* Newsletter Block */}
      <div className="py-20 lg:py-32 px-6 lg:px-12">
        <div
          ref={cardRef}
          className="max-w-3xl mx-auto card-frame p-8 lg:p-12 text-center"
        >
          <h2
            className="text-headline text-smartforge-text mb-4"
            style={{ fontSize: 'clamp(32px, 5vw, 56px)' }}
          >
            STAY IN THE LOOP
          </h2>
          <p className="text-smartforge-text-secondary mb-8 max-w-md mx-auto">
            New drops, styling notes, and early access—delivered to your inbox.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="flex-1 px-5 py-3 rounded-full border border-gray-200 focus:outline-none focus:border-smartforge-accent transition-colors"
              disabled={subscribed}
            />
            <button
              type="submit"
              disabled={subscribed}
              className={`btn-pill ${subscribed ? 'bg-green-500' : ''}`}
            >
              {subscribed ? (
                <>
                  <Check className="w-4 h-4" />
                  Subscribed
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Subscribe
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Footer Band */}
      <footer
        ref={footerRef}
        className="bg-smartforge-dark text-white py-16 lg:py-20 px-6 lg:px-12 relative overflow-hidden"
      >
        {/* Background Wordmark */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
          style={{ opacity: 0.08 }}
        >
          <span
            className="font-display font-black text-white/20 whitespace-nowrap"
            style={{ fontSize: 'clamp(150px, 40vw, 400px)' }}
          >
            SMARTFORGE
          </span>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <h3 className="font-display font-bold text-xl mb-4">SMARTFORGE</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Designed for everyday elegance. Minimal form, maximum function.
              </p>
            </div>

            {/* Shop Links */}
            <div>
              <h4 className="font-semibold text-sm uppercase tracking-wider mb-4">Shop</h4>
              <ul className="space-y-2">
                {footerLinks.shop.map((link, i) => (
                  <li key={i}>
                    <a href="#" className="text-white/60 hover:text-white text-sm transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="font-semibold text-sm uppercase tracking-wider mb-4">Company</h4>
              <ul className="space-y-2">
                {footerLinks.company.map((link, i) => (
                  <li key={i}>
                    <a href="#" className="text-white/60 hover:text-white text-sm transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support Links */}
            <div>
              <h4 className="font-semibold text-sm uppercase tracking-wider mb-4">Support</h4>
              <ul className="space-y-2">
                {footerLinks.support.map((link, i) => (
                  <li key={i}>
                    <a href="#" className="text-white/60 hover:text-white text-sm transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">
              © {new Date().getFullYear()} SMARTFORGE. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>

            {/* Legal Links */}
            <div className="flex items-center gap-6">
              <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">
                Privacy
              </a>
              <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">
                Terms
              </a>
              <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">
                Shipping
              </a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default Newsletter;
