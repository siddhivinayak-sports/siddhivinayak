import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Phone, Instagram } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { SPORT_CARDS } from '@/data/sports';
import { sportHref } from '@sv/types';
import Breadcrumbs from '@/components/Breadcrumbs';
import VisitStoreSection from '@/components/VisitStoreSection';
import HeroPixelOverlay from '@/components/HeroPixelOverlay';
import SeoHead from '@/components/SeoHead';

export default function AboutUsPage() {
  return (
    <div className="bg-cream">
      <SeoHead
        title="About Us | Siddhivinayak Sports — Velachery, Chennai"
        description="Discover Siddhivinayak Sports on Velachery Bypass Road, Chennai — a multi-sport retail store offering cricket, football, badminton, tennis, table tennis, volleyball, basketball, carrom, and chess gear."
        canonicalPath="/about-us/"
        ogImage="/images/about-store-display.jpg"
        ogImageAlt="Organized sports equipment inside Siddhivinayak Sports in Velachery, Chennai"
        keywords={[
          'Siddhivinayak Sports Velachery',
          'Sports store Velachery Bypass Road',
          'Sports retail shop Chennai',
        ]}
      />

      {/* Hero */}
      <section className="pt-5 pb-12">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="relative bg-teal-deep rounded-4xl overflow-hidden px-6 py-10 sm:p-12 lg:p-16 text-cream">
            <HeroPixelOverlay mosaicPositionClass="right-8 bottom-6" />
            <div className="relative z-10">
              <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'About Us', href: '/about-us/' },
              ]}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <span className="inline-block px-3.5 py-1.5 rounded-full bg-cream/10 text-eyellow text-[11px] font-bold tracking-[0.2em] uppercase">
                  ABOUT SIDDHIVINAYAK SPORTS
                </span>
                <h1 className="font-display text-5xl sm:text-6xl lg:text-[68px] font-bold uppercase tracking-tight leading-[0.95]">
                  PASSION FOR SPORTS.
                  <br />
                  <span className="text-eyellow">EQUIPPED FOR EVERY GAME.</span>
                </h1>
                <p className="text-base sm:text-lg text-cream/85 max-w-2xl leading-relaxed">
                  Siddhivinayak Sports is a sports retail store in Velachery, Chennai, offering
                  sporting goods, equipment, accessories, and essential sporting products across
                  multiple sports.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-cream hover:bg-eyellow text-teal-deep text-xs font-bold uppercase tracking-[0.16em] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call {SITE_CONFIG.phoneDisplay}</span>
                  </a>
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-cream/35 hover:border-eyellow text-cream hover:text-eyellow text-xs font-bold uppercase tracking-[0.16em] transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>Follow on Instagram</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl overflow-hidden bg-teal-dark border border-cream/15 aspect-[4/3]">
                  <img
                    src="/images/about-hero.jpg"
                    alt="Multi-sport equipment flatlay featuring football, cricket ball, tennis racket, badminton racket, basketball, volleyball, table tennis paddles, and sports shoes at Siddhivinayak Sports"
                    width={800}
                    height={600}
                    {...({ fetchpriority: 'high' } as Record<string, string>)}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Introduction */}
      <section className="py-14 bg-cream">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-teal-deep/70">
                WHO WE ARE
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-teal-deep mt-2 leading-[1.02]">
                A DEDICATED SPORTS RETAIL DESTINATION IN VELACHERY
              </h2>
              <div className="mt-6 rounded-3xl overflow-hidden border border-teal-deep/10 aspect-[16/10] max-w-md bg-cream-soft">
                <img
                  src="/images/about-store-display.jpg"
                  alt="Organized cricket bats, helmets, and athletic footwear inside Siddhivinayak Sports in Velachery, Chennai"
                  width={800}
                  height={500}
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base text-teal-deep/80 leading-relaxed">
              <p>
                Whether you play weekend cricket in Chennai, book evening turf football matches,
                practice badminton at an indoor court, or enjoy tennis, table tennis, volleyball,
                basketball, carrom, or chess, having reliable equipment makes every session more
                enjoyable.
              </p>
              <p>
                Located at Door No. 109, 1st Floor on Velachery Bypass Road (Above Punjab Handloom),
                Siddhivinayak Sports provides a welcoming retail space where players, students,
                parents, and sports enthusiasts can explore equipment categories in person and
                speak directly with our store team.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="rounded-2xl bg-cream-soft p-5 border border-teal-deep/10">
                  <MapPin className="w-5 h-5 text-teal-deep mb-2" />
                  <h3 className="font-display text-lg font-bold uppercase text-teal-deep">
                    Store Location
                  </h3>
                  <p className="text-sm text-teal-deep/80 mt-1">{SITE_CONFIG.address.full}</p>
                </div>
                <div className="rounded-2xl bg-cream-soft p-5 border border-teal-deep/10">
                  <Phone className="w-5 h-5 text-teal-deep mb-2" />
                  <h3 className="font-display text-lg font-bold uppercase text-teal-deep">
                    Direct Enquiry
                  </h3>
                  <p className="text-sm text-teal-deep/80 mt-1">
                    Call us on{' '}
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="font-bold text-teal-deep underline"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>{' '}
                    or connect via Instagram.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sports Range Overview */}
      <section className="py-14 bg-cream-soft">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-10">
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-teal-deep/70">
              OUR SPORTS RANGE
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-teal-deep mt-2">
              SPORTS CATEGORIES WE SERVE
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SPORT_CARDS.map((sport) => (
              <Link
                key={sport.slug}
                to={sportHref(sport.name)}
                className="group bg-cream rounded-3xl p-7 border border-teal-deep/10 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-teal-deep">
                      {sport.name}
                    </h3>
                    <span className="w-9 h-9 rounded-full bg-cream-soft group-hover:bg-teal-deep group-hover:text-eyellow flex items-center justify-center transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                  <p className="text-sm text-teal-deep/80 leading-relaxed">
                    {sport.description}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-teal-deep/10 text-xs font-bold uppercase tracking-wider text-teal-deep">
                  {sport.ctaLabel}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <VisitStoreSection />
    </div>
  );
}
