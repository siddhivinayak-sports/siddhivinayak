/**
 * @sv/domain/catalog — the ONLY read path the public API uses.
 * Returns redacted projections. Unavailable products and internal fields
 * never leave this module toward strangers.
 */
import type { Db } from 'mongodb';
import type { CatalogResponse, ProductSport, PublicProduct } from '@sv/types';
import { fromPaise } from '@sv/config';
import { COLLECTIONS, stringIdCollection } from './connection.js';

export async function listCatalog(db: Db): Promise<CatalogResponse> {
  const docs = await stringIdCollection(db, COLLECTIONS.products)
    .find({ available: true })
    .sort({ sport: 1, category: 1, name: 1 })
    .toArray();
  const products: PublicProduct[] = docs.map((doc) => ({
    id: String(doc['_id']),
    name: String(doc['name'] ?? ''),
    sport: String(doc['sport'] ?? '') as ProductSport,
    category: String(doc['category'] ?? ''),
    brand: String(doc['brand'] ?? ''),
    ...(doc['brandLogoPath'] ? { brandLogoPath: String(doc['brandLogoPath']) } : {}),
    ...(Array.isArray(doc['images']) && doc['images'][0] ? { image: String(doc['images'][0]) } : {}),
    ...(doc['series'] ? { series: String(doc['series']) } : {}),
    ...(doc['variant'] ? { variant: String(doc['variant']) } : {}),
    description: String(doc['description'] ?? ''),
    price: fromPaise(Number(doc['pricePaise'] ?? 0)),
    available: true,
  }));
  return { products, updatedAt: new Date().toISOString() };
}
