import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';

export default function CustomerStoriesSection() {
  return (
    <section
      id="customer-stories"
      className="py-20 bg-cream"
      aria-labelledby="customer-stories-heading"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-6 h-[3px] bg-eyellow rounded-full" />
              <span className="text-xs font-bold tracking-[0.22em] uppercase text-teal-deep/80">
                CUSTOMER STORIES
              </span>
            </div>
            <h2
              id="customer-stories-heading"
              className="font-display text-4xl sm:text-5xl lg:text-[62px] font-bold uppercase tracking-tight text-teal-deep leading-[0.92]"
            >
              TRUSTED BY THE ONES
              <br />
              WHO PLAY.
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-4">
            <div className="lg:text-right max-w-md">
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-teal-deep/80 mb-1">
                THE GAME. THE PEOPLE. THE TRUST.
              </p>
              <p className="text-sm sm:text-base text-teal-deep/80 leading-relaxed">
                Player stories from cricketers, court regulars, and turf teams visiting
                Siddhivinayak Sports in Velachery.
              </p>
            </div>
            <a
              href={SITE_CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-teal-deep hover:bg-eyellow text-cream hover:text-teal-deep text-xs font-bold uppercase tracking-[0.15em] transition-colors"
            >
              <span>Read More Reviews</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
          {/* Large Featured Story (Deep Teal) */}
          <article className="md:col-span-2 lg:col-span-7 bg-teal-deep text-cream rounded-4xl p-8 sm:p-11 lg:p-12 flex flex-col justify-between relative overflow-hidden transition-transform duration-300 hover:-translate-y-1">
            {/* Electric Yellow Top Accent Line */}
            <div className="absolute top-0 left-10 right-10 h-1 bg-eyellow rounded-b-full" />

            {/* Oversized Quotation Watermark */}
            <span
              className="pointer-events-none select-none font-display text-[150px] sm:text-[180px] leading-none text-cream/[0.08] absolute -top-2 right-7"
              aria-hidden="true"
            >
              &ldquo;
            </span>

            <div className="relative z-10 space-y-6 pt-2">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-block px-3.5 py-1 rounded-full bg-eyellow text-teal-deep text-[10px] font-bold tracking-[0.2em] uppercase">
                  Cricket Gear · Featured
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-cream/75">
                  Velachery, Chennai
                </span>
              </div>

              <blockquote className="font-display text-2xl sm:text-3xl lg:text-[36px] font-medium uppercase tracking-tight leading-[1.12] text-cream max-w-2xl">
                &ldquo;Walked into Siddhivinayak Sports on Velachery Bypass Road to pick up a
                cricket bat and batting gloves for weekend matches. Checking the bat pickup and
                fit in person made all the difference.&rdquo;
              </blockquote>
            </div>

            <div className="relative z-10 mt-10 pt-6 border-t border-cream/15 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span className="w-11 h-11 rounded-full bg-peach text-teal-deep font-display text-base font-bold flex items-center justify-center shrink-0">
                  KR
                </span>
                <div>
                  <p className="font-display text-lg font-bold uppercase tracking-wide text-cream leading-none">
                    Karthik R.
                  </p>
                  <p className="text-xs text-cream/75 mt-1">
                    Weekend Cricketer · Velachery (Sample Review)
                  </p>
                </div>
              </div>

              <a
                href={SITE_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Read reviews on Google"
                className="w-10 h-10 rounded-full border border-cream/25 hover:border-eyellow hover:bg-eyellow hover:text-teal-deep flex items-center justify-center transition-colors shrink-0"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </article>

          {/* Supporting Stories Column */}
          <div className="md:col-span-2 lg:col-span-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
            {/* Supporting Card 01 (Cream Card) */}
            <article className="bg-cream-card border border-teal-deep/12 rounded-3xl p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden transition-transform duration-300 hover:-translate-y-1">
              <span
                className="pointer-events-none select-none font-display text-[100px] leading-none text-peach/55 absolute -top-2 right-5"
                aria-hidden="true"
              >
                &ldquo;
              </span>

              <div className="relative z-10 space-y-3">
                <span className="inline-block text-[10px] font-bold tracking-[0.2em] uppercase text-teal-deep bg-peach/50 px-3 py-1 rounded-full">
                  Badminton &amp; Court Shoes
                </span>
                <blockquote className="text-base sm:text-lg font-semibold text-teal-deep leading-snug pt-1">
                  &ldquo;Great help comparing badminton racket weights and non-marking court shoes.
                  Super convenient location right above Punjab Handloom in Velachery.&rdquo;
                </blockquote>
              </div>

              <div className="relative z-10 mt-6 pt-4 border-t border-teal-deep/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-teal-deep text-eyellow font-display text-sm font-bold flex items-center justify-center shrink-0">
                    PS
                  </span>
                  <div>
                    <p className="font-display text-base font-bold uppercase tracking-wide text-teal-deep leading-none">
                      Priya S.
                    </p>
                    <p className="text-[11px] text-teal-deep/75 mt-0.5">
                      Court Player · Adyar (Sample)
                    </p>
                  </div>
                </div>
                <a
                  href={SITE_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-teal-deep hover:underline"
                >
                  <span>Google</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>

            {/* Supporting Card 02 (Cream-Soft Card) */}
            <article className="bg-cream-soft border border-teal-deep/12 rounded-3xl p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden transition-transform duration-300 hover:-translate-y-1">
              <span
                className="pointer-events-none select-none font-display text-[100px] leading-none text-teal-deep/10 absolute -top-2 right-5"
                aria-hidden="true"
              >
                &ldquo;
              </span>

              <div className="relative z-10 space-y-3">
                <span className="inline-block text-[10px] font-bold tracking-[0.2em] uppercase text-teal-deep bg-eyellow px-3 py-1 rounded-full">
                  Football &amp; Turf Gear
                </span>
                <blockquote className="text-base sm:text-lg font-semibold text-teal-deep leading-snug pt-1">
                  &ldquo;Picked up football boots, shin guards, and training balls for our evening
                  turf sessions. Clean store layout with multiple sports under one roof.&rdquo;
                </blockquote>
              </div>

              <div className="relative z-10 mt-6 pt-4 border-t border-teal-deep/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-teal-deep text-cream font-display text-sm font-bold flex items-center justify-center shrink-0">
                    AM
                  </span>
                  <div>
                    <p className="font-display text-base font-bold uppercase tracking-wide text-teal-deep leading-none">
                      Arjun M.
                    </p>
                    <p className="text-[11px] text-teal-deep/75 mt-0.5">
                      Turf Footballer · Pallikaranai (Sample)
                    </p>
                  </div>
                </div>
                <a
                  href={SITE_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-teal-deep hover:underline"
                >
                  <span>Google</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
