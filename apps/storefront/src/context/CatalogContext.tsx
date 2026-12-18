import { createContext, useContext, useCallback, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { PublicProduct } from '@sv/types';
import { PRODUCTS_CATALOGUE } from '@/data/products';
import type { ProductItem } from '@/data/products';
import { fetchCatalog } from '@/lib/api';

interface CatalogContextValue {
  /** Public catalog from the API. Null until a live response is applied. */
  liveProducts: PublicProduct[] | null;
  /** True once a live catalog response has been applied. */
  live: boolean;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

const CatalogContext = createContext<CatalogContextValue | undefined>(undefined);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [liveProducts, setLiveProducts] = useState<PublicProduct[] | null>(null);
  const [live, setLive] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const catalog = await fetchCatalog();
      setLiveProducts(catalog.products);
      setLive(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load the live catalog.');
      // Fall back to the static catalogue — same content as before the migration.
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const value = useMemo(
    () => ({ liveProducts, live, loading, error, refresh }),
    [liveProducts, live, loading, error, refresh],
  );
  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog(): CatalogContextValue {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error('useCatalog must be used within a CatalogProvider.');
  return ctx;
}

/**
 * DB catalog when the API responds (source of truth for listing, additions,
 * price changes and availability). Static catalogue only when the API is unreachable.
 */
export function useLiveProducts() {
  const { liveProducts, live, loading, error, refresh } = useCatalog();
  const products = useMemo<ProductItem[]>(() => {
    if (live && liveProducts) {
      return liveProducts.map((p) => ({
        id: p.id,
        name: p.name,
        sport: p.sport as ProductItem['sport'],
        category: p.category,
        brand: p.brand,
        ...(p.brandLogoPath ? { brandLogoPath: p.brandLogoPath } : {}),
        ...(p.image ? { image: p.image } : {}),
        ...(p.series ? { series: p.series } : {}),
        ...(p.variant ? { variant: p.variant } : {}),
        description: p.description,
        price: p.price,
      }));
    }
    return PRODUCTS_CATALOGUE;
  }, [liveProducts, live]);
  return { products, live, loading, error, refresh };
}
