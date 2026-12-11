import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  ShoppingBag,
  SlidersHorizontal,
  ArrowUpDown,
  RotateCcw,
  ArrowLeft,
  ArrowUpRight,
  Award,
  CircleDot,
  Zap,
  Target,
  Disc,
  Shield,
  Activity,
  Grid,
  Crown,
  Wrench,
  X,
} from 'lucide-react';
import {
  PRODUCT_SPORTS,
  SPORT_CATEGORIES_MAP,
  SS_CRICKET_BAT_SERIES,
  ProductSport,
} from '@/data/products';
import { SITE_CONFIG } from '@/data/site';
import { useCart } from '@/context/CartContext';
import { useLiveProducts } from '@/context/CatalogContext';
import ProductCard from '@/components/ProductCard';
import HeroPixelOverlay from '@/components/HeroPixelOverlay';
import SeoHead from '@/components/SeoHead';
import { formatInr } from '@/components/CartDrawer';

type SortOption = 'default' | 'price-asc' | 'price-desc';

const SPORT_DESCRIPTIONS: Record<ProductSport, string> = {
  Cricket: 'English & Kashmir willow bats, leather & tennis balls, protective pads, gloves, shoes, and kit bags.',
  Football: 'Match & training footballs, boots, turf shoes, shin guards, and goalkeeper essentials.',
  Badminton: 'Graphite rackets, feather & nylon shuttlecocks, court shoes, grips, and strings.',
  Tennis: 'Performance rackets, pressurized tennis balls, court shoes, strings, and overgrips.',
  'Table Tennis': 'Competition rackets, 3-star balls, nets, rubbers, and table tennis footwear.',
  Volleyball: 'Indoor & outdoor volleyballs, court nets, and protective knee pads.',
  Basketball: 'Indoor & outdoor basketballs, replacement hoop nets, and inflation pumps.',
  Carrom: 'Tournament & family carrom boards, acrylic strikers, wooden coins, and boric powder.',
  Chess: 'Tournament sets, wooden Staunton pieces, travel magnetic boards, and digital clocks.',
};

const SPORT_TILE_ACCENTS: Record<
  ProductSport,
  { halo: string; badge: string; glow: string }
> = {
  Cricket: {
    halo: 'bg-eyellow/25 group-hover:bg-eyellow/35',
    badge: 'bg-eyellow/20 text-teal-deep group-hover:bg-eyellow group-hover:text-teal-deep',
    glow: 'hover:shadow-[0_14px_30px_-10px_rgba(14,79,74,0.28),0_0_0_1px_rgba(245,229,0,0.75)]',
  },
  Football: {
    halo: 'bg-teal-deep/12 group-hover:bg-eyellow/30',
    badge: 'bg-teal-deep/10 text-teal-deep group-hover:bg-eyellow group-hover:text-teal-deep',
    glow: 'hover:shadow-[0_14px_30px_-10px_rgba(14,79,74,0.32),0_0_0_1px_rgba(245,229,0,0.65)]',
  },
  Badminton: {
    halo: 'bg-peach/35 group-hover:bg-eyellow/35',
    badge: 'bg-peach/45 text-teal-deep group-hover:bg-eyellow group-hover:text-teal-deep',
    glow: 'hover:shadow-[0_14px_30px_-10px_rgba(245,182,158,0.45),0_0_0_1px_rgba(245,229,0,0.7)]',
  },
  Tennis: {
    halo: 'bg-eyellow/25 group-hover:bg-eyellow/35',
    badge: 'bg-eyellow/20 text-teal-deep group-hover:bg-eyellow group-hover:text-teal-deep',
    glow: 'hover:shadow-[0_14px_30px_-10px_rgba(14,79,74,0.28),0_0_0_1px_rgba(245,229,0,0.75)]',
  },
  'Table Tennis': {
    halo: 'bg-peach/35 group-hover:bg-eyellow/35',
    badge: 'bg-peach/45 text-teal-deep group-hover:bg-eyellow group-hover:text-teal-deep',
    glow: 'hover:shadow-[0_14px_30px_-10px_rgba(245,182,158,0.45),0_0_0_1px_rgba(245,229,0,0.7)]',
  },
  Volleyball: {
    halo: 'bg-teal-deep/12 group-hover:bg-eyellow/30',
    badge: 'bg-teal-deep/10 text-teal-deep group-hover:bg-eyellow group-hover:text-teal-deep',
    glow: 'hover:shadow-[0_14px_30px_-10px_rgba(14,79,74,0.32),0_0_0_1px_rgba(245,229,0,0.65)]',
  },
  Basketball: {
    halo: 'bg-peach/35 group-hover:bg-eyellow/35',
    badge: 'bg-peach/45 text-teal-deep group-hover:bg-eyellow group-hover:text-teal-deep',
    glow: 'hover:shadow-[0_14px_30px_-10px_rgba(245,182,158,0.45),0_0_0_1px_rgba(245,229,0,0.7)]',
  },
  Carrom: {
    halo: 'bg-eyellow/25 group-hover:bg-eyellow/35',
    badge: 'bg-eyellow/20 text-teal-deep group-hover:bg-eyellow group-hover:text-teal-deep',
    glow: 'hover:shadow-[0_14px_30px_-10px_rgba(14,79,74,0.28),0_0_0_1px_rgba(245,229,0,0.75)]',
  },
  Chess: {
    halo: 'bg-teal-deep/12 group-hover:bg-eyellow/30',
    badge: 'bg-teal-deep/10 text-teal-deep group-hover:bg-eyellow group-hover:text-teal-deep',
    glow: 'hover:shadow-[0_14px_30px_-10px_rgba(14,79,74,0.32),0_0_0_1px_rgba(245,229,0,0.65)]',
  },
};

function getSportIcon(sport: ProductSport | 'All Accessories', className = 'w-5 h-5') {
  switch (sport) {
    case 'Cricket':
      return <Award className={className} />;
    case 'Football':
      return <CircleDot className={className} />;
    case 'Badminton':
      return <Zap className={className} />;
    case 'Tennis':
      return <Target className={className} />;
    case 'Table Tennis':
      return <Disc className={className} />;
    case 'Volleyball':
      return <Activity className={className} />;
    case 'Basketball':
      return <Shield className={className} />;
    case 'Carrom':
      return <Grid className={className} />;
    case 'Chess':
      return <Crown className={className} />;
    case 'All Accessories':
      return <Wrench className={className} />;
  }
}

function isAccessoryCategory(category: string): boolean {
  return category.toLowerCase().includes('accessories');
}

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const sportParam = searchParams.get('sport');
  const categoryParam = searchParams.get('category');
  const seriesParam = searchParams.get('series');
  const viewParam = searchParams.get('view');

  const selectedSport: ProductSport | null =
    sportParam && PRODUCT_SPORTS.includes(sportParam as ProductSport)
      ? (sportParam as ProductSport)
      : null;

  const isAccessoriesView = viewParam === 'accessories' && !selectedSport;

  const validSportCategories = useMemo(() => {
    if (!selectedSport) return [];
    return SPORT_CATEGORIES_MAP[selectedSport].filter((cat) =>
      CATALOGUE.some((p) => p.sport === selectedSport && p.category === cat)
    );
  }, [selectedSport]);

  const selectedCategory: string | null = useMemo(() => {
    if (!selectedSport || !categoryParam) return null;
    if (categoryParam === 'All') return 'All';
    return validSportCategories.includes(categoryParam) ? categoryParam : null;
  }, [selectedSport, categoryParam, validSportCategories]);

  const [selectedBrand, setSelectedBrand] = useState<string>('All Brands');
  const [searchQuery, setSearchQuery] = useState<string>(searchParams.get('q') ?? '');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);

  const { totalItems, subtotal, openDrawer } = useCart();

  // Live catalog overlay: DB price + availability when reachable,
  // static catalogue otherwise (same content as before the migration).
  const { products: CATALOGUE } = useLiveProducts();

  // Reset local brand/sort when sport or category changes
  useEffect(() => {
    setSelectedBrand('All Brands');
    setSortBy('default');
  }, [selectedSport, selectedCategory, isAccessoriesView]);

  // SS Cricket Bats Series handling: default to Master Series when viewing Cricket Bats (unless brand != SS or series=All)
  const isCricketBats =
    selectedSport === 'Cricket' && selectedCategory === 'Cricket Bats';

  const selectedSeries = useMemo(() => {
    if (!isCricketBats) return 'All Series';
    if (
      seriesParam &&
      (SS_CRICKET_BAT_SERIES as readonly string[]).includes(seriesParam)
    ) {
      return seriesParam;
    }
    return 'All Series';
  }, [isCricketBats, seriesParam]);

  const showSeriesSelector =
    isCricketBats && (selectedBrand === 'All Brands' || selectedBrand === 'SS');

  // Determine current view stage:
  // 1. 'landing': no sport, no accessories view, no search query
  // 2. 'sport-categories': sport selected, no category selected, no search query
  // 3. 'listing': category selected OR accessories view OR search query active
  const hasSearch = searchQuery.trim().length > 0;
  const viewStage: 'landing' | 'sport-categories' | 'listing' = hasSearch
    ? 'listing'
    : isAccessoriesView || (selectedSport && selectedCategory)
      ? 'listing'
      : selectedSport
        ? 'sport-categories'
        : 'landing';

  // Counts per sport
  const sportCounts = useMemo(() => {
    const counts: Record<ProductSport, number> = {
      Cricket: 0,
      Football: 0,
      Badminton: 0,
      Tennis: 0,
      'Table Tennis': 0,
      Volleyball: 0,
      Basketball: 0,
      Carrom: 0,
      Chess: 0,
    };
    CATALOGUE.forEach((p) => {
      counts[p.sport] += 1;
    });
    return counts;
  }, []);

  const accessoriesCount = useMemo(
    () => CATALOGUE.filter((p) => isAccessoryCategory(p.category)).length,
    []
  );

  // Available brands in current listing scope
  const availableBrands = useMemo(() => {
    const set = new Set<string>();
    CATALOGUE.forEach((p) => {
      if (isAccessoriesView && !isAccessoryCategory(p.category)) return;
      if (selectedSport && p.sport !== selectedSport) return;
      if (selectedCategory && selectedCategory !== 'All' && p.category !== selectedCategory) return;
      set.add(p.brand);
    });
    return Array.from(set).sort();
  }, [isAccessoriesView, selectedSport, selectedCategory]);

  // Filtered & sorted products for listing stage
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = CATALOGUE.filter((p) => {
      if (isAccessoriesView && !isAccessoryCategory(p.category)) return false;
      if (selectedSport && p.sport !== selectedSport) return false;
      if (selectedCategory && selectedCategory !== 'All' && p.category !== selectedCategory) {
        return false;
      }
      if (selectedBrand !== 'All Brands' && p.brand !== selectedBrand) return false;
      if (showSeriesSelector && selectedSeries !== 'All Series' && p.series !== selectedSeries) {
        return false;
      }
      if (q) {
        const haystack = `${p.name} ${p.brand} ${p.sport} ${p.category} ${p.series ?? ''} ${p.variant ?? ''}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [
    isAccessoriesView,
    selectedSport,
    selectedCategory,
    selectedBrand,
    showSeriesSelector,
    selectedSeries,
    searchQuery,
    sortBy,
  ]);

  // Navigation helpers (push URL params so back/forward & refresh work)
  function navigateToLanding() {
    setSearchQuery('');
    setSearchParams(new URLSearchParams());
  }

  function navigateToSport(sport: ProductSport) {
    setSearchQuery('');
    const next = new URLSearchParams();
    next.set('sport', sport);
    setSearchParams(next);
  }

  function navigateToCategory(sport: ProductSport, category: string) {
    setSearchQuery('');
    const next = new URLSearchParams();
    next.set('sport', sport);
    next.set('category', category);
    setSearchParams(next);
  }

  function navigateToAccessories() {
    setSearchQuery('');
    const next = new URLSearchParams();
    next.set('view', 'accessories');
    setSearchParams(next);
  }

  function handleSeriesSelect(series: string) {
    const next = new URLSearchParams(searchParams);
    next.set('series', series);
    setSearchParams(next);
  }

  // Page Title & Description for listing stage
  const listingTitle = hasSearch
    ? `Search Results`
    : isAccessoriesView
      ? 'All Sports Accessories'
      : selectedCategory === 'All' && selectedSport
        ? `All ${selectedSport} Products`
        : selectedCategory ?? 'Products';

  const listingDescription = hasSearch
    ? `Showing matching products across ${selectedSport ?? 'all sports'}.`
    : isAccessoriesView
      ? 'Essential grips, bags, nets, pumps, strikers, and sports accessories across all sports.'
      : selectedSport
        ? SPORT_DESCRIPTIONS[selectedSport]
        : '';

  const hasFilterParams = Boolean(
    sportParam || categoryParam || viewParam || searchParams.get('q')
  );

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `Sports Products Catalogue — ${SITE_CONFIG.name}`,
    description:
      'Browse cricket, football, badminton, tennis, table tennis, volleyball, basketball, carrom, and chess equipment at Siddhivinayak Sports in Velachery, Chennai.',
    url: `${SITE_CONFIG.url}/products/`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: PRODUCT_SPORTS.map((sport, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `${sport} Equipment`,
        url: `${SITE_CONFIG.url}/products/?sport=${encodeURIComponent(sport)}`,
      })),
    },
  };

  return (
    <div className="bg-cream min-h-screen pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <SeoHead
        title="Sports Products Catalogue | Siddhivinayak Sports, Velachery, Chennai"
        description="Browse cricket, football, badminton, tennis, table tennis, volleyball, basketball, carrom, and chess equipment at Siddhivinayak Sports in Velachery, Chennai. Build your cart and order via WhatsApp."
        canonicalPath="/products/"
        ogImage="/images/products-hero.jpg"
        ogImageAlt="Multi-sport equipment collection at Siddhivinayak Sports in Velachery, Chennai"
        keywords={[
          'Sports equipment Velachery Chennai',
          'Cricket bats shop Chennai',
          'Siddhivinayak Sports products',
          'Sports accessories Velachery',
        ]}
        noindex={hasFilterParams}
      />

      {/* Compact Shopping Header / Hero with Pixelated Matrix, Glows & Store Image */}
      <section className="pt-4 pb-8">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0E4F4A] via-[#0B3F3B] to-[#082E2B] px-5 py-8 sm:px-10 sm:py-10 text-cream shadow-xl border border-cream/10">
            <HeroPixelOverlay mosaicPositionClass="left-8 bottom-4" />
            {/* Soft Electric Yellow & Peach Radial Glows */}
            <div
              className="pointer-events-none absolute -top-20 -left-16 w-72 h-72 rounded-full bg-eyellow/15 blur-[100px]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 right-12 w-80 h-80 rounded-full bg-peach/15 blur-[110px]"
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="space-y-2.5">
                  <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] uppercase text-eyellow">
                    <span className="w-2 h-2 rounded-[2px] bg-eyellow shadow-[0_0_8px_rgba(245,229,0,0.8)]" />
                    <span>SIDDHIVINAYAK SPORTS · CATALOGUE</span>
                  </span>
                  <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold uppercase tracking-tight leading-[0.93]">
                    FIND YOUR GAME. <span className="text-eyellow">FIND YOUR GEAR.</span>
                  </h1>
                  <p className="text-sm sm:text-base text-cream/85 max-w-xl leading-relaxed">
                    Explore sports equipment and essentials for every kind of player.
                  </p>
                </div>

                {/* Search Bar with Focus Glow */}
                <div className="relative max-w-xl rounded-2xl transition-shadow duration-200 focus-within:shadow-[0_0_26px_rgba(245,229,0,0.24)]">
                  <Search className="w-4 h-4 text-teal-deep/55 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search cricket bats, footballs, badminton rackets, carrom, chess, brands..."
                    aria-label="Search products"
                    className="w-full rounded-2xl bg-cream pl-11 pr-10 py-3.5 text-sm text-teal-deep placeholder:text-teal-deep/55 border border-cream/20 focus:outline-none focus:ring-2 focus:ring-eyellow"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-teal-deep/60 hover:text-teal-deep"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={openDrawer}
                    className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-cream hover:bg-eyellow text-teal-deep shadow-lg transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <div className="text-left">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-teal-deep/70">
                        Cart ({totalItems})
                      </span>
                      <span className="font-display text-base font-bold leading-none block">
                        {formatInr(subtotal)}
                      </span>
                    </div>
                  </button>
                  {totalItems > 0 && (
                    <Link
                      to="/checkout/"
                      className="inline-flex items-center gap-1.5 px-5 py-3 rounded-2xl bg-eyellow hover:bg-eyellow-hover text-teal-deep text-xs font-bold uppercase tracking-wider shadow-[0_0_20px_rgba(245,229,0,0.3)] transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <span>Checkout</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </div>

              {/* Right Column: Editorial Store Equipment Image */}
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden border border-cream/15 aspect-[16/10] lg:aspect-[4/3] bg-teal-dark shadow-lg">
                  <img
                    src="/images/products-hero.jpg"
                    alt="Multi-sport equipment collection including cricket bat, football, badminton racket, basketball, chess knight, and carrom striker at Siddhivinayak Sports"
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
      </section>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* STAGE 1: LANDING — SHOP BY SPORT */}
        {viewStage === 'landing' && (
          <section aria-labelledby="shop-by-sport-heading" className="relative space-y-6 pt-1">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-teal-deep/10 pb-4">
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-teal-deep/70">
                  <span className="w-4 h-[2px] bg-eyellow rounded-full" />
                  <span>9 SPORTS CATEGORIES</span>
                </span>
                <h2
                  id="shop-by-sport-heading"
                  className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-teal-deep mt-1"
                >
                  SHOP BY SPORT
                </h2>
                <p className="text-sm text-teal-deep/75 mt-1">
                  Explore sports equipment and essentials for every kind of player.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cream-card border border-teal-deep/10 text-xs font-bold text-teal-deep self-start sm:self-auto">
                <span className="w-2 h-2 rounded-full bg-teal-deep" />
                <span>{CATALOGUE.length} Curated Items</span>
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
              {PRODUCT_SPORTS.map((sport) => {
                const accent = SPORT_TILE_ACCENTS[sport];
                return (
                  <Link
                    key={sport}
                    to={`/products/?sport=${encodeURIComponent(sport)}`}
                    onClick={() => setSearchQuery('')}
                    className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br from-cream-card via-cream-card to-cream-soft border border-teal-deep/12 hover:border-eyellow p-4 sm:p-5 text-left flex flex-col justify-between gap-7 transition-all duration-250 hover:-translate-y-1 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-eyellow ${accent.glow}`}
                  >
                    {/* Subtle Corner Pixel Accent on Hover */}
                    <div
                      className="pointer-events-none absolute top-3 right-3 grid grid-cols-2 gap-1 opacity-20 group-hover:opacity-80 transition-opacity duration-250"
                      aria-hidden="true"
                    >
                      <span className="w-1.5 h-1.5 rounded-[1px] bg-teal-deep/40 group-hover:bg-eyellow" />
                      <span className="w-1.5 h-1.5 rounded-[1px] bg-peach/60 group-hover:bg-peach" />
                      <span className="w-1.5 h-1.5 rounded-[1px] bg-transparent" />
                      <span className="w-1.5 h-1.5 rounded-[1px] bg-teal-deep/40 group-hover:bg-eyellow" />
                    </div>

                    {/* Sport Icon with Radial Glow Halo */}
                    <div className="relative flex items-center justify-between">
                      <div className="relative">
                        <span
                          className={`pointer-events-none absolute -inset-2 rounded-full blur-md transition-all duration-250 ${accent.halo}`}
                          aria-hidden="true"
                        />
                        <span className="relative w-11 h-11 rounded-2xl bg-cream border border-teal-deep/10 group-hover:border-teal-deep/25 flex items-center justify-center text-teal-deep transition-transform duration-250 group-hover:scale-110 motion-reduce:group-hover:scale-100">
                          {getSportIcon(sport, 'w-5 h-5')}
                        </span>
                      </div>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full transition-colors duration-250 ${accent.badge}`}
                      >
                        {sportCounts[sport]}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="font-display text-xl sm:text-[22px] font-bold uppercase tracking-tight text-teal-deep block leading-none">
                        {sport}
                      </span>
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-teal-deep/65 group-hover:text-teal-deep transition-colors">
                          Explore Collection
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-teal-deep/50 group-hover:text-teal-deep transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                      </div>
                    </div>
                  </Link>
                );
              })}

              {/* Distinct All Accessories Tile */}
              <Link
                to="/products/?view=accessories"
                onClick={() => setSearchQuery('')}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0E4F4A] via-[#0B3F3B] to-[#082E2B] border border-eyellow/35 hover:border-eyellow p-4 sm:p-5 text-left flex flex-col justify-between gap-7 text-cream shadow-[0_12px_28px_-10px_rgba(245,229,0,0.25)] hover:shadow-[0_16px_36px_-8px_rgba(245,229,0,0.42)] transition-all duration-250 hover:-translate-y-1 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-eyellow"
              >
                {/* Electric Yellow Pixel Corner Accent */}
                <div
                  className="pointer-events-none absolute top-3 right-3 grid grid-cols-2 gap-1 opacity-60 group-hover:opacity-100 transition-opacity"
                  aria-hidden="true"
                >
                  <span className="w-1.5 h-1.5 rounded-[1px] bg-eyellow" />
                  <span className="w-1.5 h-1.5 rounded-[1px] bg-peach" />
                  <span className="w-1.5 h-1.5 rounded-[1px] bg-transparent" />
                  <span className="w-1.5 h-1.5 rounded-[1px] bg-eyellow" />
                </div>

                <div className="relative flex items-center justify-between">
                  <div className="relative">
                    <span
                      className="pointer-events-none absolute -inset-2 rounded-full bg-eyellow/25 blur-md group-hover:bg-eyellow/40 transition-all duration-250"
                      aria-hidden="true"
                    />
                    <span className="relative w-11 h-11 rounded-2xl bg-cream/12 border border-eyellow/35 flex items-center justify-center text-eyellow transition-transform duration-250 group-hover:scale-110 motion-reduce:group-hover:scale-100">
                      {getSportIcon('All Accessories', 'w-5 h-5')}
                    </span>
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-eyellow text-teal-deep">
                    {accessoriesCount}
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="font-display text-xl sm:text-[22px] font-bold uppercase tracking-tight text-cream block leading-none">
                    All Accessories
                  </span>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-eyellow">
                      EXPLORE ALL ACCESSORIES
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-eyellow transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                  </div>
                </div>
              </Link>
            </div>
          </section>
        )}

        {/* STAGE 2: SPORT SELECTED -> SUBCATEGORIES */}
        {viewStage === 'sport-categories' && selectedSport && (
          <section className="space-y-6">
            {/* Breadcrumb & Back */}
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-deep/70">
              <button
                type="button"
                onClick={navigateToLanding}
                className="hover:text-teal-deep inline-flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Sports</span>
              </button>
              <span>/</span>
              <span className="text-teal-deep">{selectedSport}</span>
            </nav>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-teal-deep/10 pb-5">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-teal-deep">
                  {selectedSport} Categories
                </h2>
                <p className="text-sm text-teal-deep/75 mt-1 max-w-2xl">
                  {SPORT_DESCRIPTIONS[selectedSport]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigateToCategory(selectedSport, 'All')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-teal-deep hover:bg-eyellow text-cream hover:text-teal-deep text-xs font-bold uppercase tracking-wider transition-colors self-start sm:self-auto shrink-0"
              >
                <span>View All {selectedSport} ({sportCounts[selectedSport]})</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {validSportCategories.map((cat) => {
                const count = CATALOGUE.filter(
                  (p) => p.sport === selectedSport && p.category === cat
                ).length;

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => navigateToCategory(selectedSport, cat)}
                    className="group rounded-2xl bg-cream-card border border-teal-deep/12 hover:border-teal-deep hover:bg-eyellow p-5 text-left flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-teal-deep/65">
                      {count} {count === 1 ? 'Product' : 'Products'}
                    </span>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-lg sm:text-xl font-bold uppercase tracking-tight text-teal-deep">
                        {cat}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-teal-deep/50 group-hover:text-teal-deep shrink-0" />
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* STAGE 3: PRODUCT LISTING */}
        {viewStage === 'listing' && (
          <section className="space-y-5">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-deep/70">
              <button
                type="button"
                onClick={navigateToLanding}
                className="hover:text-teal-deep inline-flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Products</span>
              </button>
              {selectedSport && (
                <>
                  <span>/</span>
                  <button
                    type="button"
                    onClick={() => navigateToSport(selectedSport)}
                    className="hover:text-teal-deep"
                  >
                    {selectedSport}
                  </button>
                </>
              )}
              <span>/</span>
              <span className="text-teal-deep">{listingTitle}</span>
            </nav>

            {/* Category Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-teal-deep/10 pb-5">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-teal-deep">
                  {listingTitle}
                </h2>
                {listingDescription && (
                  <p className="text-sm text-teal-deep/75 mt-1 max-w-2xl">
                    {listingDescription}
                  </p>
                )}
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-teal-deep/75 shrink-0">
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'Product' : 'Products'}
              </p>
            </div>

            {/* SS Cricket Bats Series Selector */}
            {showSeriesSelector && (
              <div className="rounded-2xl bg-cream-soft border border-teal-deep/10 p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-deep/80">
                    SS Cricket Bats Series
                  </span>
                  <span className="text-[11px] text-teal-deep/65">
                    Select a series to browse
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleSeriesSelect('All Series')}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${
                      selectedSeries === 'All Series'
                        ? 'bg-teal-deep text-eyellow'
                        : 'bg-cream text-teal-deep/80 border border-teal-deep/12 hover:border-teal-deep'
                    }`}
                  >
                    All Series
                  </button>
                  {SS_CRICKET_BAT_SERIES.map((series) => {
                    const active = selectedSeries === series;
                    return (
                      <button
                        key={series}
                        type="button"
                        onClick={() => handleSeriesSelect(series)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${
                          active
                            ? 'bg-teal-deep text-eyellow'
                            : 'bg-cream text-teal-deep border border-teal-deep/12 hover:border-teal-deep'
                        }`}
                      >
                        {series}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Compact Toolbar: Category Switcher (when sport selected), Brand Filter, Price Sort */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Mobile Filter Button */}
              <button
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                className="md:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cream-card border border-teal-deep/15 text-xs font-bold uppercase tracking-wider text-teal-deep"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filter &amp; Sort</span>
              </button>

              {/* Desktop Inline Filters */}
              <div className="hidden md:flex flex-wrap items-center gap-2.5">
                {selectedSport && validSportCategories.length > 1 && (
                  <select
                    value={selectedCategory ?? 'All'}
                    onChange={(e) => navigateToCategory(selectedSport, e.target.value)}
                    aria-label="Select category"
                    className="rounded-xl border border-teal-deep/15 bg-cream-card px-3.5 py-2.5 text-xs font-bold text-teal-deep focus:border-teal-deep focus:outline-none"
                  >
                    <option value="All">All {selectedSport}</option>
                    {validSportCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                )}

                {availableBrands.length > 1 && (
                  <select
                    value={selectedBrand}
                    onChange={(e) => setSelectedBrand(e.target.value)}
                    aria-label="Filter by brand"
                    className="rounded-xl border border-teal-deep/15 bg-cream-card px-3.5 py-2.5 text-xs font-bold text-teal-deep focus:border-teal-deep focus:outline-none"
                  >
                    <option value="All Brands">All Brands</option>
                    {availableBrands.map((brand) => (
                      <option key={brand} value={brand}>
                        {brand}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {/* Sort & Demo Notice */}
              <div className="flex items-center gap-3 ml-auto">
                <div className="relative">
                  <ArrowUpDown className="w-3.5 h-3.5 text-teal-deep/60 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    aria-label="Sort products"
                    className="rounded-xl border border-teal-deep/15 bg-cream-card pl-8 pr-3.5 py-2.5 text-xs font-bold text-teal-deep focus:border-teal-deep focus:outline-none"
                  >
                    <option value="default">Sort: Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Mobile Filter Drawer / Bottom Sheet */}
            {mobileFilterOpen && (
              <div className="fixed inset-0 z-50 md:hidden flex items-end bg-teal-deep/50 backdrop-blur-xs">
                <div className="w-full bg-cream rounded-t-3xl p-6 space-y-4 border-t border-teal-deep/15">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-bold uppercase text-teal-deep">
                      Filter &amp; Sort
                    </h3>
                    <button
                      type="button"
                      onClick={() => setMobileFilterOpen(false)}
                      aria-label="Close filters"
                      className="p-2 rounded-full bg-cream-soft text-teal-deep"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {selectedSport && validSportCategories.length > 1 && (
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-teal-deep/75">
                        Category
                      </label>
                      <select
                        value={selectedCategory ?? 'All'}
                        onChange={(e) => navigateToCategory(selectedSport, e.target.value)}
                        className="w-full rounded-xl border border-teal-deep/15 bg-cream-card px-3.5 py-3 text-sm font-semibold text-teal-deep"
                      >
                        <option value="All">All {selectedSport}</option>
                        {validSportCategories.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {availableBrands.length > 1 && (
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-teal-deep/75">
                        Brand
                      </label>
                      <select
                        value={selectedBrand}
                        onChange={(e) => setSelectedBrand(e.target.value)}
                        className="w-full rounded-xl border border-teal-deep/15 bg-cream-card px-3.5 py-3 text-sm font-semibold text-teal-deep"
                      >
                        <option value="All Brands">All Brands</option>
                        {availableBrands.map((brand) => (
                          <option key={brand} value={brand}>
                            {brand}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setMobileFilterOpen(false)}
                    className="w-full py-3.5 rounded-full bg-teal-deep text-cream text-xs font-bold uppercase tracking-wider"
                  >
                    Show {filteredProducts.length} Products
                  </button>
                </div>
              </div>
            )}

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="rounded-2xl bg-cream-soft border border-teal-deep/10 p-10 text-center space-y-3">
                <h3 className="font-display text-2xl font-bold uppercase text-teal-deep">
                  No Matching Products Found
                </h3>
                <p className="text-sm text-teal-deep/75">
                  Try clearing your search or choosing another category or brand.
                </p>
                <button
                  type="button"
                  onClick={navigateToLanding}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-teal-deep text-cream text-xs font-bold uppercase tracking-wider hover:bg-eyellow hover:text-teal-deep transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Back to All Sports</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} available={product.available} />
                ))}
              </div>
            )}

            {/* Compact Demonstration Pricing Note */}
            <p className="text-xs text-teal-deep/65 pt-2">
              Note: Prices shown are temporary demonstration figures in INR for order estimation
              and are confirmed by Siddhivinayak Sports via WhatsApp (+91 99623 76547).
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
