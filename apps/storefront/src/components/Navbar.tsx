import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Phone, ShoppingBag } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const { pathname, search } = useLocation();
  const { totalItems, openDrawer } = useCart();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, search]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
        mobileToggleRef.current?.focus();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-md border-b border-teal-deep/12">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-[92px]">
          {/* Left: Prominent Official Shop Logo + Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-3.5 group focus:outline-none"
            aria-label="Siddhivinayak Sports Home"
          >
            <img
              src="/images/siddhivinayak-logo.png"
              alt="Siddhivinayak Sports Logo"
              width={56}
              height={56}
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover ring-2 ring-teal-deep/15 ring-offset-2 ring-offset-cream transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col leading-none">
              <span className="inline-flex items-center gap-1.5 font-display text-2xl sm:text-[30px] font-bold tracking-tight text-teal-deep uppercase">
                <span>SIDDHIVINAYAK</span>
                <span className="w-2 h-2 rounded-sm bg-eyellow inline-block translate-y-[-2px] border border-teal-deep/25" />
              </span>
              <span className="text-[10px] font-bold tracking-[0.28em] text-teal-deep/70 uppercase mt-1">
                SPORTS · VELACHERY, CHENNAI
              </span>
            </div>
          </Link>

          {/* Center: Confident Editorial Navigation with Animated Hover & Active Indicators */}
          <nav className="hidden lg:flex items-center gap-11" aria-label="Primary Navigation">
            <Link
              to="/"
              className={`relative py-2 text-xs font-bold tracking-[0.18em] uppercase transition-colors after:content-[''] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[3px] after:rounded-full after:bg-eyellow after:transition-transform after:duration-200 ${
                pathname === '/'
                  ? 'text-teal-deep after:scale-x-100'
                  : 'text-teal-deep/75 hover:text-teal-deep after:scale-x-0 hover:after:scale-x-100'
              }`}
            >
              Home
            </Link>

            <Link
              to="/products/"
              className={`relative py-2 text-xs font-bold tracking-[0.18em] uppercase transition-colors after:content-[''] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[3px] after:rounded-full after:bg-eyellow after:transition-transform after:duration-200 ${
                pathname === '/products/'
                  ? 'text-teal-deep after:scale-x-100'
                  : 'text-teal-deep/75 hover:text-teal-deep after:scale-x-0 hover:after:scale-x-100'
              }`}
            >
              Products
            </Link>

            <Link
              to="/about-us/"
              className={`relative py-2 text-xs font-bold tracking-[0.18em] uppercase transition-colors after:content-[''] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[3px] after:rounded-full after:bg-eyellow after:transition-transform after:duration-200 ${
                pathname === '/about-us/'
                  ? 'text-teal-deep after:scale-x-100'
                  : 'text-teal-deep/75 hover:text-teal-deep after:scale-x-0 hover:after:scale-x-100'
              }`}
            >
              About Us
            </Link>

            <Link
              to="/contact-us/"
              className={`relative py-2 text-xs font-bold tracking-[0.18em] uppercase transition-colors after:content-[''] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[3px] after:rounded-full after:bg-eyellow after:transition-transform after:duration-200 ${
                pathname === '/contact-us/'
                  ? 'text-teal-deep after:scale-x-100'
                  : 'text-teal-deep/75 hover:text-teal-deep after:scale-x-0 hover:after:scale-x-100'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right: Cart Drawer Trigger + Quick Call + Prominent Deep Teal Store CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open shopping cart with ${totalItems} items`}
              className="relative w-11 h-11 rounded-full border border-teal-deep/20 hover:border-teal-deep text-teal-deep flex items-center justify-center transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-eyellow text-teal-deep text-[10px] font-bold flex items-center justify-center border border-teal-deep/20">
                  {totalItems}
                </span>
              )}
            </button>
            <a
              href={SITE_CONFIG.phoneHref}
              aria-label={`Call ${SITE_CONFIG.phoneDisplay}`}
              title={`Call ${SITE_CONFIG.phoneDisplay}`}
              className="w-11 h-11 rounded-full border border-teal-deep/20 hover:border-teal-deep text-teal-deep flex items-center justify-center transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>
            <Link
              to="/contact-us/"
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-teal-deep hover:bg-teal-dark text-cream text-xs font-bold tracking-[0.16em] uppercase transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>VISIT OUR STORE</span>
              <span className="w-5 h-5 rounded-full bg-eyellow text-teal-deep flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex lg:hidden items-center gap-2.5">
            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open shopping cart with ${totalItems} items`}
              className="relative w-10 h-10 rounded-full bg-cream-soft text-teal-deep flex items-center justify-center border border-teal-deep/10"
            >
              <ShoppingBag className="w-4 h-4" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-eyellow text-teal-deep text-[10px] font-bold flex items-center justify-center border border-teal-deep/20">
                  {totalItems}
                </span>
              )}
            </button>
            <a
              href={SITE_CONFIG.phoneHref}
              aria-label="Call Siddhivinayak Sports"
              className="w-10 h-10 rounded-full bg-teal-deep text-eyellow flex items-center justify-center"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              ref={mobileToggleRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="w-10 h-10 rounded-xl bg-cream-soft text-teal-deep flex items-center justify-center border border-teal-deep/10"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-cream border-t border-teal-deep/10 px-4 py-5 space-y-2">
          <Link
            to="/"
            className={`block px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-wider ${
              pathname === '/' ? 'bg-teal-deep text-cream' : 'text-teal-deep hover:bg-cream-soft'
            }`}
          >
            Home
          </Link>

          <Link
            to="/products/"
            className={`block px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-wider ${
              pathname === '/products/'
                ? 'bg-teal-deep text-cream'
                : 'text-teal-deep hover:bg-cream-soft'
            }`}
          >
            Products
          </Link>

          <Link
            to="/about-us/"
            className={`block px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-wider ${
              pathname === '/about-us/'
                ? 'bg-teal-deep text-cream'
                : 'text-teal-deep hover:bg-cream-soft'
            }`}
          >
            About Us
          </Link>

          <Link
            to="/contact-us/"
            className={`block px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-wider ${
              pathname === '/contact-us/'
                ? 'bg-teal-deep text-cream'
                : 'text-teal-deep hover:bg-cream-soft'
            }`}
          >
            Contact
          </Link>

          <div className="pt-3 border-t border-teal-deep/10 flex flex-col gap-2">
            <Link
              to="/contact-us/"
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-teal-deep text-cream text-xs font-bold uppercase tracking-widest"
            >
              <span>Visit Our Store</span>
              <ArrowUpRight className="w-4 h-4 text-eyellow" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
