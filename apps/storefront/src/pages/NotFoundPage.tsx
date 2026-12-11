import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { NAV_SPORTS } from '@/data/site';
import SeoHead from '@/components/SeoHead';

export default function NotFoundPage() {
  return (
    <section className="py-20 bg-cream">
      <SeoHead
        title="Page Not Found | Siddhivinayak Sports"
        description="The page you are looking for could not be found. Explore sports equipment categories at Siddhivinayak Sports, Velachery, Chennai."
        canonicalPath="/404.html"
        noindex
      />

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="bg-teal-deep rounded-4xl px-6 py-16 sm:p-16 text-cream text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-cream/10 text-eyellow text-xs font-bold tracking-[0.2em] uppercase mb-5">
            404 · PAGE NOT FOUND
          </span>
          <h1 className="font-display text-5xl sm:text-7xl font-bold uppercase tracking-tight leading-none">
            OFF THE FIELD.
          </h1>
          <p className="text-base sm:text-lg text-cream/80 max-w-xl mx-auto mt-4">
            The page you are looking for could not be found. Explore our sports categories or head
            back to the Siddhivinayak Sports homepage.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-cream hover:bg-eyellow text-teal-deep text-xs font-bold uppercase tracking-[0.16em] transition-colors"
            >
              <span>Back to Homepage</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact-us/"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-cream/35 hover:border-eyellow text-cream hover:text-eyellow text-xs font-bold uppercase tracking-[0.16em] transition-colors"
            >
              <span>Visit Store Page</span>
            </Link>
          </div>

          <div className="mt-12 pt-8 border-t border-cream/15 flex flex-wrap justify-center gap-3">
            {NAV_SPORTS.map((sport) => (
              <Link
                key={sport.slug}
                to={sport.href}
                className="px-4 py-2 rounded-full bg-cream/10 hover:bg-eyellow hover:text-teal-deep text-xs font-bold uppercase tracking-wider transition-colors"
              >
                {sport.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
