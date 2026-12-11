import { Link } from 'react-router-dom';
import { MapPin, Phone, Instagram, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';

interface VisitStoreSectionProps {
  compact?: boolean;
}

export default function VisitStoreSection({ compact = false }: VisitStoreSectionProps) {
  return (
    <section
      id="visit-store"
      className={compact ? 'py-14 bg-cream' : 'py-20 bg-cream'}
      aria-labelledby="visit-store-heading"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="bg-teal-deep rounded-4xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Store Information */}
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-between text-cream">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-eyellow mb-4">
                <MapPin className="w-4 h-4 text-peach" />
                VISIT OUR VELACHERY STORE
              </span>
              <h2
                id="visit-store-heading"
                className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold uppercase tracking-tight leading-[0.98]"
              >
                YOUR NEXT GAME
                <br />
                STARTS HERE.
              </h2>

              <div className="mt-8 space-y-5 border-t border-cream/15 pt-7">
                <div>
                  <p className="text-xs font-bold tracking-[0.18em] uppercase text-cream/60 mb-1.5">
                    Store Address
                  </p>
                  <address className="not-italic text-base sm:text-lg text-cream/90 leading-relaxed">
                    <strong className="font-semibold text-cream">{SITE_CONFIG.name}</strong>
                    <br />
                    {SITE_CONFIG.address.line1}
                    <br />
                    {SITE_CONFIG.address.line2}
                    <br />
                    {SITE_CONFIG.address.line3}
                  </address>
                </div>

                <div>
                  <p className="text-xs font-bold tracking-[0.18em] uppercase text-cream/60 mb-1">
                    Phone Enquiry
                  </p>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex items-center gap-2 text-xl font-bold text-eyellow hover:text-cream transition-colors"
                  >
                    <Phone className="w-5 h-5 text-peach" />
                    <span>{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-eyellow hover:bg-eyellow-hover text-teal-deep text-xs font-bold uppercase tracking-[0.15em] transition-colors"
              >
                <span>Get Directions</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-cream text-teal-deep hover:bg-peach text-xs font-bold uppercase tracking-[0.15em] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Now</span>
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-cream/30 hover:border-eyellow text-cream hover:text-eyellow text-xs font-bold uppercase tracking-[0.15em] transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>Follow on Instagram</span>
              </a>
            </div>
          </div>

          {/* Right: Embedded Google Maps */}
          <div className="lg:col-span-6 min-h-[340px] lg:min-h-full bg-teal-dark relative">
            <iframe
              title="Siddhivinayak Sports Velachery Chennai Location Map"
              src={SITE_CONFIG.mapsEmbedUrl}
              className="w-full h-full min-h-[360px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <Link
              to="/contact-us/"
              className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 bg-teal-deep/95 text-cream px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-eyellow hover:text-teal-deep transition-colors"
            >
              <span>Contact Page</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
