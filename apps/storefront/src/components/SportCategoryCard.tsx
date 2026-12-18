import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { SportCardData } from '@/data/sports';

const THEME_STYLES: Record<
  SportCardData['cardTheme'],
  {
    bg: string;
    text: string;
    subtext: string;
    badgeBg: string;
    badgeText: string;
    arrowBg: string;
  }
> = {
  ice: {
    bg: 'bg-cream-soft border border-teal-deep/10',
    text: 'text-teal-deep',
    subtext: 'text-teal-deep/70',
    badgeBg: 'bg-cream',
    badgeText: 'text-teal-deep',
    arrowBg: 'bg-teal-deep text-cream group-hover:bg-eyellow group-hover:text-teal-deep',
  },
  orange: {
    bg: 'bg-eyellow',
    text: 'text-teal-deep',
    subtext: 'text-teal-deep/80',
    badgeBg: 'bg-cream/90',
    badgeText: 'text-teal-deep',
    arrowBg: 'bg-teal-deep text-eyellow group-hover:bg-cream group-hover:text-teal-deep',
  },
  electric: {
    bg: 'bg-teal-deep',
    text: 'text-cream',
    subtext: 'text-cream/80',
    badgeBg: 'bg-cream/15',
    badgeText: 'text-eyellow',
    arrowBg: 'bg-cream text-teal-deep group-hover:bg-eyellow',
  },
  navy: {
    bg: 'bg-teal-dark',
    text: 'text-cream',
    subtext: 'text-cream/80',
    badgeBg: 'bg-cream/15',
    badgeText: 'text-peach',
    arrowBg: 'bg-eyellow text-teal-deep group-hover:bg-cream',
  },
};

interface SportCategoryCardProps {
  sport: SportCardData;
  index: number;
}

export default function SportCategoryCard({ sport, index }: SportCategoryCardProps) {
  const theme = THEME_STYLES[sport.cardTheme];

  return (
    <Link
      to={`/products/?sport=${encodeURIComponent(sport.name)}`}
      className={`group relative flex flex-col justify-between rounded-3xl overflow-hidden ${theme.bg} p-6 sm:p-7 min-h-[340px] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-eyellow`}
    >
      {/* Top Row: Sport Title + Arrow */}
      <div className="relative z-10 flex items-start justify-between gap-4">
        <div>
          <span
            className={`inline-block text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full ${theme.badgeBg} ${theme.badgeText} mb-3`}
          >
            0{index + 1} · {sport.categoryCount} Categories
          </span>
          <h3
            className={`font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight leading-none ${theme.text}`}
          >
            {sport.shortLabel}
          </h3>
        </div>
        <span
          className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${theme.arrowBg}`}
          aria-hidden="true"
        >
          <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>

      {/* Middle Image Frame */}
      <div className="relative my-5 h-44 w-full rounded-2xl overflow-hidden bg-cream">
        <img
          src={sport.cardImage}
          alt={sport.cardImageAlt}
          width={600}
          height={450}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Bottom CTA */}
      <div className="relative z-10 flex items-center justify-between pt-1">
        <span
          className={`text-xs font-bold tracking-[0.16em] uppercase ${theme.text} group-hover:underline underline-offset-4`}
        >
          {sport.ctaLabel}
        </span>
        <span className={`text-xs font-medium ${theme.subtext}`}>Velachery, Chennai</span>
      </div>
    </Link>
  );
}
