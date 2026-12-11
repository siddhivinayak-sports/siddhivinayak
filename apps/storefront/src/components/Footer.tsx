import { Link } from 'react-router-dom';
import { MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { NAV_SPORTS, SITE_CONFIG } from '@/data/site';
import HeroPixelOverlay from './HeroPixelOverlay';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-teal-deep text-cream">
      <HeroPixelOverlay mosaicPositionClass="right-8 bottom-8" />
      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-cream/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3.5">
              <img
                src="/images/siddhivinayak-logo.png"
                alt="Siddhivinayak Sports Logo"
                width={52}
                height={52}
                className="w-12 h-12 rounded-full object-cover border border-cream/25"
              />
              <div>
                <span className="inline-flex items-center gap-1.5 font-display text-3xl font-bold tracking-tight uppercase text-cream">
                  <span>SIDDHIVINAYAK</span>
                  <span className="w-2 h-2 rounded-sm bg-eyellow inline-block translate-y-[-2px]" />
                </span>
                <span className="block text-[11px] font-bold tracking-[0.26em] text-peach uppercase mt-1">
                  SPORTS RETAIL · VELACHERY, CHENNAI
                </span>
              </div>
            </Link>
            <p className="text-sm text-cream/80 leading-relaxed max-w-sm">
              {SITE_CONFIG.description}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-eyellow hover:bg-eyellow-hover text-teal-deep text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Store</span>
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-cream/25 hover:border-peach hover:text-peach text-cream text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <svg
                  className="w-4 h-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="ig-footer-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#FD5949" />
                      <stop offset="50%" stopColor="#D6249F" />
                      <stop offset="100%" stopColor="#285AEB" />
                    </linearGradient>
                  </defs>
                  <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#ig-footer-grad)" />
                  <circle cx="12" cy="12" r="4.2" stroke="#FFFFFF" strokeWidth="1.8" />
                  <circle cx="17.2" cy="6.8" r="1.2" fill="#FFFFFF" />
                </svg>
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Sports Categories */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold tracking-[0.18em] uppercase text-eyellow">
              Sports Categories
            </h3>
            <ul className="space-y-2.5">
              {NAV_SPORTS.map((sport) => (
                <li key={sport.slug}>
                  <Link
                    to={sport.href}
                    className="inline-flex items-center gap-1.5 text-sm text-cream/80 hover:text-cream transition-colors group"
                  >
                    <span>{sport.name} Equipment</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-eyellow" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-semibold tracking-[0.18em] uppercase text-eyellow">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link to="/" className="text-sm text-cream/80 hover:text-cream transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/products/"
                  className="text-sm text-cream/80 hover:text-cream transition-colors"
                >
                  Products Catalogue
                </Link>
              </li>
              <li>
                <Link
                  to="/about-us/"
                  className="text-sm text-cream/80 hover:text-cream transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact-us/"
                  className="text-sm text-cream/80 hover:text-cream transition-colors"
                >
                  Contact &amp; Directions
                </Link>
              </li>
            </ul>
          </div>

          {/* Visit Our Store */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold tracking-[0.18em] uppercase text-eyellow">
              Visit Our Store
            </h3>
            <div className="space-y-3 text-sm text-cream/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-peach shrink-0 mt-1" />
                <address className="not-italic leading-relaxed">
                  {SITE_CONFIG.address.line1}
                  <br />
                  {SITE_CONFIG.address.line2}
                  <br />
                  {SITE_CONFIG.address.line3}
                </address>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-peach shrink-0" />
                <a href={SITE_CONFIG.phoneHref} className="hover:text-cream transition-colors">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
              <div className="pt-1">
                <a
                  href={SITE_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-eyellow hover:text-cream transition-colors"
                >
                  <span>Get Google Maps Directions</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/65">
          <p>© 2026 Siddhivinayak Sports. All Rights Reserved.</p>
          <p>Velachery Bypass Road, Chennai, Tamil Nadu – 600042</p>
        </div>
      </div>
    </footer>
  );
}
