/**
 * @sv/domain/catalog — the ONLY read path the public API uses.
 * Returns redacted projections. Raw quantities, costs, and inactive
 * products never leave this module toward strangers.
 */
import type { Db } from 'mongodb';
import type { CatalogResponse, PublicProduct } from '@sv/types';
import { fromPaise } from '@sv/config';
import { COLLECTIONS, stringIdCollection } from './connection.js';
import { getOnHandMap } from './stock.js';

export async function listCatalog(db: Db): Promise<CatalogResponse> {
  const docs = await stringIdCollection(db, COLLECTIONS.products)
    .find({ active: true })
    .sort({ sport: 1, category: 1, name: 1 })
    .toArray();
  const onHand = await getOnHandMap(db);
  const products: PublicProduct[] = docs.map((d) => {
    const doc = d as unknown as Record<string, unknown>;
    const id = String(doc['_id']);
    return {
      id,
      name: String(doc['name'] ?? ''),
      sport: String(doc['sport'] ?? ''),
      category: String(doc['category'] ?? ''),
      brand: String(doc['brand'] ?? ''),
      ...(doc['brandLogoPath'] ? { brandLogoPath: String(doc['brandLogoPath']) } : {}),
      ...(doc['series'] ? { series: String(doc['series']) } : {}),
      ...(doc['variant'] ? { variant: String(doc['variant']) } : {}),
      description: String(doc['description'] ?? ''),
      price: fromPaise(Number(doc['pricePaise'] ?? 0)),
      available: (onHand.get(id) ?? 0) > 0,
    };
  });
  return { products, updatedAt: new Date().toISOString() };
}
