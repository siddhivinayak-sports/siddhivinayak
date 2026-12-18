import { SportsBrand, getBrandLogoContainerClass } from '@/data/brands';
import { SITE_CONFIG } from '@/data/site';

interface BrandShowcaseSectionProps {
  eyebrow: string;
  heading: string;
  description: string;
  brands: SportsBrand[];
  variant?: 'cream' | 'soft';
}

export default function BrandShowcaseSection({
  eyebrow,
  heading,
  description,
  brands,
  variant = 'cream',
}: BrandShowcaseSectionProps) {
  if (brands.length === 0) return null;

  const bgClass = variant === 'soft' ? 'bg-cream-soft' : 'bg-cream';

  return (
    <section className={`py-24 ${bgClass} border-y border-teal-deep/10`}>
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-xs font-bold tracking-[0.22em] uppercase text-teal-deep/80">
              {eyebrow}
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold uppercase tracking-tight text-teal-deep mt-2 leading-[0.96]">
              {heading}
            </h2>
          </div>
          <p className="text-base text-teal-deep/85 max-w-lg leading-relaxed">
            {description}
          </p>
        </div>

        {/* Spacious, larger logo grid: transparent backgrounds, grayscale by default, original color on hover */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-10 gap-y-12 items-center">
          {brands.map((brand) => (
            <a
              key={brand.id}
              href={brand.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={brand.name}
              aria-label={`${brand.name} official website`}
              className="group flex items-center justify-center h-24 px-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-eyellow rounded-2xl"
            >
              {brand.logoPath ? (
                <div
                  className={`inline-flex items-center justify-center rounded-2xl px-4 py-2.5 transition-transform duration-300 group-hover:scale-105 ${getBrandLogoContainerClass(
                    brand.id
                  )}`}
                >
                  <img
                    src={brand.logoPath}
                    alt={`${brand.name} logo`}
                    loading="lazy"
                    width={160}
                    height={56}
                    className="max-h-12 sm:max-h-14 w-auto max-w-[155px] object-contain opacity-95 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </div>
              ) : (
                <span className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-teal-deep/15 bg-cream-soft font-display text-lg font-bold uppercase tracking-[0.12em] text-teal-deep transition-all duration-300 group-hover:border-teal-deep/40 group-hover:bg-eyellow/25 group-hover:scale-105 text-center">
                  {brand.name}
                </span>
              )}
            </a>
          ))}
        </div>

        <p className="mt-12 text-xs text-teal-deep/80 leading-relaxed">
          Brand logos represent recognized manufacturers in the sporting goods industry. Please call{' '}
          <a href={SITE_CONFIG.phoneHref} className="font-semibold text-teal-deep hover:underline">
            {SITE_CONFIG.phoneDisplay}
          </a>{' '}
          or visit our Velachery store to check current in-store availability.
        </p>
      </div>
    </section>
  );
}
