import { MapPin, Phone, Instagram, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import Breadcrumbs from '@/components/Breadcrumbs';
import ContactEnquiryForm from '@/components/ContactEnquiryForm';
import HeroPixelOverlay from '@/components/HeroPixelOverlay';
import SeoHead from '@/components/SeoHead';

export default function ContactPage() {
  return (
    <div className="bg-cream">
      <SeoHead
        title="Contact Us | Siddhivinayak Sports — Velachery, Chennai"
        description="Visit Siddhivinayak Sports at Door No. 109, 1st Floor, Velachery Bypass Road, Above Punjab Handloom, Velachery, Chennai – 600042 or call +91 99623 76547."
        canonicalPath="/contact-us/"
        ogImage="/images/cricket-collection.jpg"
        ogImageAlt="Siddhivinayak Sports Velachery store contact and directions"
        keywords={[
          'Siddhivinayak Sports contact',
          'Sports shop Velachery Bypass Road address',
          'Sports store near Punjab Handloom Velachery',
        ]}
      />

      {/* Hero with Subtle Ambient Visual Effects */}
      <section className="pt-5 pb-12">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="relative bg-gradient-to-br from-teal-deep via-teal-deep to-teal-950 rounded-4xl overflow-hidden px-6 py-10 sm:p-12 lg:p-16 text-cream shadow-xl">
            {/* Soft Ambient Glowing Effects */}
            <HeroPixelOverlay mosaicPositionClass="right-8 bottom-6" />
            <div
              className="pointer-events-none absolute -top-24 -left-24 w-[380px] h-[380px] rounded-full bg-eyellow/12 blur-[120px]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 right-[10%] w-[400px] h-[400px] rounded-full bg-peach/15 blur-[130px]"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <Breadcrumbs
                items={[
                  { label: 'Home', href: '/' },
                  { label: 'Contact Us', href: '/contact-us/' },
                ]}
              />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-5 animate-fade-up">
                  <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-cream/10 border border-cream/15">
                    <span className="w-2 h-2 rounded-full bg-eyellow" />
                    <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-eyellow">
                      GET IN TOUCH · VELACHERY, CHENNAI
                    </span>
                  </div>
                  <h1 className="font-display text-5xl sm:text-6xl lg:text-[68px] font-bold uppercase tracking-tight leading-[0.95]">
                    VISIT OR CONTACT
                    <br />
                    <span className="text-eyellow">SIDDHIVINAYAK SPORTS.</span>
                  </h1>
                  <p className="text-base sm:text-lg text-cream/85 max-w-2xl leading-relaxed">
                    Drop by our sports store on Velachery Bypass Road, Chennai (above Punjab
                    Handloom), call us directly, or connect on Instagram for equipment enquiries.
                  </p>
                </div>

                <div className="lg:col-span-5 animate-fade-up-delay-1">
                  <div className="relative group">
                    <div
                      className="hidden sm:block absolute -top-3 -left-3 w-14 h-14 border-t-[3px] border-l-[3px] border-eyellow rounded-tl-3xl pointer-events-none transition-transform duration-500 group-hover:-translate-x-1 group-hover:-translate-y-1"
                      aria-hidden="true"
                    />
                    <div
                      className="hidden sm:block absolute -bottom-3 -right-3 inset-0 rounded-3xl border border-peach/45 pointer-events-none transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1"
                      aria-hidden="true"
                    />
                    <div className="relative rounded-3xl overflow-hidden bg-teal-dark border border-cream/20 aspect-[4/3] shadow-2xl">
                      <img
                        src="/images/contact-hero.jpg"
                        alt="Siddhivinayak Sports customer enquiry counter with cricket ball and shuttlecock"
                        width={800}
                        height={600}
                        {...({ fetchpriority: 'high' } as Record<string, string>)}
                        className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Details + Enquiry Form */}
      <section className="py-10 bg-cream">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Store Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-cream-soft p-8 border border-teal-deep/10 space-y-6">
                <div>
                  <span className="text-xs font-bold tracking-[0.18em] uppercase text-teal-deep/70">
                    STORE ADDRESS
                  </span>
                  <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-teal-deep mt-1">
                    {SITE_CONFIG.name}
                  </h2>
                  <address className="not-italic text-base text-teal-deep/85 leading-relaxed mt-3 flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-teal-deep shrink-0 mt-1" />
                    <span>
                      {SITE_CONFIG.address.line1}
                      <br />
                      {SITE_CONFIG.address.line2}
                      <br />
                      {SITE_CONFIG.address.line3}
                    </span>
                  </address>
                  <p className="text-xs text-teal-deep/80 leading-relaxed mt-3 pl-8">
                    Conveniently accessible from Velachery, Guindy, Adyar, Taramani, and
                    Pallikaranai in South Chennai.
                  </p>
                </div>

                <div className="pt-5 border-t border-teal-deep/10 space-y-4">
                  <div>
                    <span className="block text-xs font-bold tracking-[0.18em] uppercase text-teal-deep/60 mb-1">
                      Phone
                    </span>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="inline-flex items-center gap-2.5 text-xl font-bold text-teal-deep hover:underline"
                    >
                      <Phone className="w-5 h-5 text-teal-deep" />
                      <span>{SITE_CONFIG.phoneDisplay}</span>
                    </a>
                  </div>

                  <div>
                    <span className="block text-xs font-bold tracking-[0.18em] uppercase text-teal-deep/60 mb-1">
                      Instagram
                    </span>
                    <a
                      href={SITE_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-base font-bold text-teal-deep hover:underline"
                    >
                      <Instagram className="w-5 h-5 text-teal-deep" />
                      <span>{SITE_CONFIG.instagramHandle}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap gap-3">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-teal-deep hover:bg-eyellow text-cream hover:text-teal-deep text-xs font-bold uppercase tracking-[0.15em] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={SITE_CONFIG.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-cream border border-teal-deep/25 hover:border-teal-deep text-teal-deep text-xs font-bold uppercase tracking-[0.15em] transition-colors"
                  >
                    <span>Google Maps Directions</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-cream-card p-8 sm:p-10 border border-teal-deep/10">
                <span className="text-xs font-bold tracking-[0.18em] uppercase text-teal-deep/70">
                  EQUIPMENT ENQUIRY
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-teal-deep mt-1 mb-2">
                  SEND AN ENQUIRY
                </h2>
                <p className="text-sm text-teal-deep/75 mb-7">
                  Looking for specific sports equipment categories? For immediate assistance, call{' '}
                  <a href={SITE_CONFIG.phoneHref} className="font-bold text-teal-deep underline">
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  .
                </p>

                <ContactEnquiryForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Google Map */}
      <section className="py-12 bg-cream">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="rounded-4xl overflow-hidden border border-teal-deep/15 h-[420px] bg-cream-soft">
            <iframe
              title="Siddhivinayak Sports Velachery Bypass Road Chennai Map"
              src={SITE_CONFIG.mapsEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
}
