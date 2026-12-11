import { createContext, useContext, useCallback, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { PublicProduct } from '@sv/types';
import { PRODUCTS_CATALOGUE } from '@/data/products';
import { fetchCatalog } from '@/lib/api';

export interface LiveInfo {
  price: number;
  available: boolean;
}

interface CatalogContextValue {
  /** Live overlay by product id. Empty when the API is unreachable (static fallback). */
  liveById: Map<string, LiveInfo>;
  /** True once a live catalog response has been applied. */
  live: boolean;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

const CatalogContext = createContext<CatalogContextValue | undefined>(undefined);

function snapshotToLive(products: PublicProduct[]): Map<string, LiveInfo> {
  return new Map(products.map((p) => [p.id, { price: p.price, available: p.available }]));
}

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [liveById, setLiveById] = useState<Map<string, LiveInfo>>(new Map());
  const [live, setLive] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const catalog = await fetchCatalog();
      setLiveById(snapshotToLive(catalog.products));
      setLive(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load live availability.');
      // Fall back to the static catalogue — same content as before the migration.
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const value = useMemo(
    () => ({ liveById, live, loading, error, refresh }),
    [liveById, live, loading, error, refresh],
  );
  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog(): CatalogContextValue {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error('useCatalog must be used within a CatalogProvider.');
  return ctx;
}

/** Static base with live price/availability overlaid when present. */
export function useLiveProducts() {
  const { liveById, live, loading, error, refresh } = useCatalog();
  const products = useMemo(
    () =>
      PRODUCTS_CATALOGUE.map((p) => {
        const overlay = liveById.get(p.id);
        return {
          ...p,
          price: overlay?.price ?? p.price,
          available: overlay?.available ?? true,
        };
      }),
    [liveById],
  );
  return { products, live, loading, error, refresh };
}
