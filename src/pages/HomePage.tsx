import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  MapPin,
  Layers,
  Award,
  Users,
  ChevronRight,
} from 'lucide-react';
import { SPORTS_DATA } from '@/data/sports';
import SportCategoryCard from '@/components/SportCategoryCard';
import VisitStoreSection from '@/components/VisitStoreSection';
import BrandShowcaseSection from '@/components/BrandShowcaseSection';
import CustomerStoriesSection from '@/components/CustomerStoriesSection';
import HeroPixelOverlay from '@/components/HeroPixelOverlay';
import SeoHead from '@/components/SeoHead';
import { getFeaturedHomepageBrands } from '@/data/brands';

const CRICKET_HIGHLIGHTS = [
  'Cricket Bats',
  'Cricket Balls',
  'Cricket Stumps',
  'Cricket Shoes',
  'Cricket Kit Bags',
  'Batting Pads',
  'Batting Gloves',
  'Wicket Keeping Gloves',
  'Helmets',
  'Thigh Guards',
  'Cricket Accessories',
];

const WHY_CHOOSE_FEATURES = [
  {
    title: 'MULTIPLE SPORTS',
    description:
      'Sporting equipment and accessories across multiple sports categories under one roof in Velachery.',
    icon: Layers,
    accent: 'text-eyellow',
  },
  {
    title: 'VARIETY OF EQUIPMENT',
    description:
      'Discover essential sporting gear for different playing needs, from practice sessions to match play.',
    icon: Award,
    accent: 'text-peach',
  },
  {
    title: 'CONVENIENT LOCATION',
    description:
      'Find us easily on Velachery Bypass Road, Above Punjab Handloom, Chennai – 600042.',
    icon: MapPin,
    accent: 'text-eyellow',
  },
  {
    title: 'PERSONAL ASSISTANCE',
    description:
      'Visit our store and speak directly with our team about your sporting equipment needs.',
    icon: Users,
    accent: 'text-peach',
  },
];

export default function HomePage() {
  return (
    <div className="bg-cream">
      <SeoHead
        title="Siddhivinayak Sports | Sports Shop in Velachery, Chennai"
        description="Visit Siddhivinayak Sports, a multi-sport equipment shop on Velachery Bypass Road, Chennai for cricket bats, football, badminton, tennis, table tennis, volleyball, basketball, carrom, and chess gear."
        canonicalPath="/"
        ogImage="/images/hero-sports-shop.jpg"
        ogImageAlt="Cricket bats, helmet, gloves, and sporting goods at Siddhivinayak Sports in Velachery, Chennai"
        keywords={[
          'Sports shop in Velachery',
          'Sports equipment shop in Chennai',
          'Cricket shop in Velachery',
          'Sports accessories in Chennai',
          'Siddhivinayak Sports Velachery',
        ]}
      />

      {/* Split-Screen Deep Teal Hero Section */}
      <section className="relative bg-teal-deep text-cream overflow-hidden">
        <div className="w-full grid grid-cols-1 md:grid-cols-12 md:min-h-[560px] lg:min-h-[640px]">
          {/* Left Column: Brand Typography & CTAs */}
          <div className="md:col-span-7 lg:col-span-6 relative overflow-hidden flex items-center px-6 py-12 sm:px-10 sm:py-16 md:pr-10 lg:py-20 lg:pr-14 lg:pl-[max(2.5rem,calc((100vw-1380px)/2+2.5rem))]">
            <HeroPixelOverlay mosaicPositionClass="right-6 bottom-6" />
            <div
              className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-eyellow/10 blur-[130px]"
              aria-hidden="true"
            />
            <div className="relative z-10 max-w-xl space-y-6 lg:space-y-7 animate-fade-up">
              <div className="inline-flex items-center gap-3">
                <span className="w-7 h-[3px] bg-eyellow rounded-full" />
                <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-cream/90">
                  SIDDHIVINAYAK SPORTS · VELACHERY, CHENNAI
                </span>
              </div>

              <h1 className="font-display text-[52px] sm:text-[64px] lg:text-[78px] xl:text-[88px] font-bold uppercase tracking-tight leading-[0.88]">
                <span className="block">GEAR UP.</span>
                <span className="block">PLAY BIG.</span>
                <span className="block text-eyellow mt-1.5">OWN THE GAME.</span>
              </h1>

              <p className="text-base sm:text-lg text-cream/85 max-w-lg leading-relaxed">
                From cricket essentials to football, badminton and more — discover sporting
                equipment and accessories for every game at Siddhivinayak Sports, Velachery.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#explore-sports"
                  className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-cream hover:bg-eyellow text-teal-deep text-xs font-bold uppercase tracking-[0.16em] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-6px_rgba(245,229,0,0.45)]"
                >
                  <span>EXPLORE SPORTS</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <Link
                  to="/contact-us/"
                  className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-transparent border border-cream/45 hover:border-eyellow text-cream hover:text-eyellow text-xs font-bold uppercase tracking-[0.16em] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>VISIT OUR STORE</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Full-Bleed Rectangular Sports Shop Photograph */}
          <div className="md:col-span-5 lg:col-span-6 relative h-[340px] sm:h-[420px] md:h-auto">
            <img
              src="/images/hero-sports-shop.jpg"
              alt="Cricket bats, helmet, batting gloves, pads, and cricket balls displayed at Siddhivinayak Sports in Velachery, Chennai"
              width={1200}
              height={750}
              {...({ fetchpriority: 'high' } as Record<string, string>)}
              className="w-full h-full object-cover object-center md:absolute md:inset-0"
            />
          </div>
        </div>
      </section>

      {/* Section 3: Explore Sports Categories */}
      <section id="explore-sports" className="py-16 bg-cream">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-teal-deep/70">
                SPORTS CATEGORIES
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold uppercase tracking-tight text-teal-deep mt-2 leading-[0.96]">
                FIND YOUR GAME.
                <br />
                WE HAVE YOUR GEAR.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-3">
              <p className="text-base text-teal-deep/80 leading-relaxed">
                Explore sports equipment and accessories across different sporting categories at
                Siddhivinayak Sports.
              </p>
              <div className="flex flex-wrap items-center gap-5">
                <Link
                  to="/products/"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-teal-deep hover:underline underline-offset-4"
                >
                  <span>Browse Products Catalogue</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact-us/"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-teal-deep/80 hover:text-teal-deep hover:underline underline-offset-4"
                >
                  <span>Visit Our Velachery Store</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SPORTS_DATA.map((sport, index) => (
              <SportCategoryCard key={sport.slug} sport={sport} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Featured Sports — Cricket */}
      <section className="py-16 bg-cream-soft">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="bg-teal-deep rounded-4xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Large Cricket Photography */}
            <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-[540px]">
              <img
                src="/images/cricket-collection.jpg"
                alt="Cricket bat, leather ball, wooden stumps, batting gloves, and helmet at Siddhivinayak Sports"
                width={1200}
                height={800}
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Editorial Cricket Content & Product Highlights */}
            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 text-cream flex flex-col justify-between">
              <div>
                <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-eyellow mb-3">
                  FEATURED SPORT · CRICKET
                </span>
                <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight leading-[0.98]">
                  EVERYTHING CRICKET.
                  <br />
                  ONE DESTINATION.
                </h2>
                <p className="text-sm sm:text-base text-cream/80 mt-4 leading-relaxed">
                  Explore essential cricket categories for net practice, academy training, and
                  weekend matches at our Velachery, Chennai store.
                </p>

                <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {CRICKET_HIGHLIGHTS.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 rounded-xl bg-cream/8 border border-cream/12 px-3 py-2.5 text-xs font-semibold text-cream/90"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-peach shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-cream/15">
                <Link
                  to="/products/?sport=Cricket"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-cream hover:bg-eyellow text-teal-deep text-xs font-bold uppercase tracking-[0.16em] transition-colors"
                >
                  <span>EXPLORE CRICKET COLLECTION</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Sports Brands Showcase */}
      <BrandShowcaseSection
        eyebrow="SPORTS BRANDS"
        heading="TRUSTED NAMES IN SPORT."
        description="Explore sporting equipment from some of the most recognized names in the sports industry."
        brands={getFeaturedHomepageBrands()}
        variant="cream"
      />

      {/* Section 6: Why Choose Siddhivinayak Sports */}
      <section className="py-16 bg-cream-soft">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-teal-deep/70">
              WHY SIDDHIVINAYAK SPORTS
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-teal-deep mt-2 leading-[0.98]">
              GEAR UP WITH CONFIDENCE.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_FEATURES.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="bg-cream rounded-3xl p-7 border border-teal-deep/10 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="w-12 h-12 rounded-2xl bg-teal-deep text-cream flex items-center justify-center">
                        <Icon className={`w-5 h-5 ${feature.accent}`} />
                      </span>
                      <span className="font-display text-2xl font-bold text-teal-deep/20">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-teal-deep mb-2.5">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-teal-deep/80 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Customer Stories Editorial Review Section */}
      <CustomerStoriesSection />

      {/* Section 7: Visit Our Store */}
      <VisitStoreSection />
    </div>
  );
}
