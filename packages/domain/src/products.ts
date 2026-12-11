/**
 * @sv/domain/products — catalog reads + admin catalog writes.
 * Reads are plain; writes validate. No raw collection access outside domain.
 */
import type { Db } from 'mongodb';
import type { Page, Product, ProductInput } from '@sv/types';
import { toPaise } from '@sv/config';
import { COLLECTIONS, stringIdCollection } from './connection.js';
import { DomainError } from './errors.js';

const PRODUCT_SORT = { sport: 1 as const, category: 1 as const, name: 1 as const };

export interface ProductFilters {
  q?: string;
  sport?: string;
  category?: string;
  brand?: string;
  active?: boolean;
  page?: number;
  pageSize?: number;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

function toProduct(doc: Record<string, unknown>): Product {
  return {
    _id: String(doc['_id']),
    sku: String(doc['sku'] ?? doc['_id']),
    name: String(doc['name'] ?? ''),
    sport: String(doc['sport'] ?? ''),
    category: String(doc['category'] ?? ''),
    brand: String(doc['brand'] ?? ''),
    ...(doc['brandLogoPath'] ? { brandLogoPath: String(doc['brandLogoPath']) } : {}),
    ...(doc['series'] ? { series: String(doc['series']) } : {}),
    ...(doc['variant'] ? { variant: String(doc['variant']) } : {}),
    description: String(doc['description'] ?? ''),
    pricePaise: Number(doc['pricePaise'] ?? 0),
    ...(doc['mrpPaise'] !== undefined ? { mrpPaise: Number(doc['mrpPaise']) } : {}),
    ...(doc['costPaise'] !== undefined ? { costPaise: Number(doc['costPaise']) } : {}),
    images: Array.isArray(doc['images']) ? (doc['images'] as string[]) : [],
    active: doc['active'] !== false,
    createdAt: String(doc['createdAt'] ?? ''),
    updatedAt: String(doc['updatedAt'] ?? ''),
  };
}

export async function listProducts(db: Db, filters: ProductFilters = {}): Promise<Page<Product>> {
  const page = Math.max(1, Math.floor(filters.page ?? 1));
  const pageSize = Math.min(100, Math.max(1, Math.floor(filters.pageSize ?? 20)));
  const query: Record<string, unknown> = {};
  if (filters.sport) query['sport'] = filters.sport;
  if (filters.category) query['category'] = filters.category;
  if (filters.brand) query['brand'] = filters.brand;
  if (filters.active !== undefined) query['active'] = filters.active;
  if (filters.q && filters.q.trim()) query['$text'] = { $search: filters.q.trim() };
  const collection = stringIdCollection(db, COLLECTIONS.products);
  const [docs, total] = await Promise.all([
    collection
      .find(query)
      .sort(PRODUCT_SORT)
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .toArray(),
    collection.countDocuments(query),
  ]);
  return { items: docs.map((d) => toProduct(d as unknown as Record<string, unknown>)), total, page, pageSize };
}

export async function getProduct(db: Db, id: string): Promise<Product> {
  const doc = await stringIdCollection(db, COLLECTIONS.products).findOne({ _id: id });
  if (!doc) throw DomainError.notFound('Product not found.');
  return toProduct(doc as unknown as Record<string, unknown>);
}

function validateProductInput(input: ProductInput): void {
  const problems: string[] = [];
  if (!input.name || !input.name.trim()) problems.push('name is required');
  if (!input.sport || !input.sport.trim()) problems.push('sport is required');
  if (!input.category || !input.category.trim()) problems.push('category is required');
  if (!input.brand || !input.brand.trim()) problems.push('brand is required');
  if (!Number.isFinite(input.price) || input.price < 0) problems.push('price must be a non-negative number');
  if (problems.length > 0) throw DomainError.validation(`Invalid product: ${problems.join(', ')}.`);
}

export async function createProduct(db: Db, id: string, input: ProductInput): Promise<Product> {
  validateProductInput(input);
  const cleanId = id.trim();
  if (!cleanId) throw DomainError.validation('Product id is required.');
  const existing = await stringIdCollection(db, COLLECTIONS.products).findOne({ _id: cleanId });
  if (existing) throw new DomainError('CONFLICT', 'A product with this id already exists.');
  const now = new Date().toISOString();
  const doc = {
    _id: cleanId,
    sku: input.sku?.trim() || `${slugify(input.brand)}-${slugify(input.name)}`.slice(0, 80),
    name: input.name.trim(),
    sport: input.sport.trim(),
    category: input.category.trim(),
    brand: input.brand.trim(),
    ...(input.brandLogoPath ? { brandLogoPath: input.brandLogoPath } : {}),
    ...(input.series ? { series: input.series } : {}),
    ...(input.variant ? { variant: input.variant } : {}),
    description: (input.description ?? '').trim(),
    pricePaise: toPaise(input.price),
    ...(input.mrp !== undefined ? { mrpPaise: toPaise(input.mrp) } : {}),
    ...(input.cost !== undefined ? { costPaise: toPaise(input.cost) } : {}),
    images: input.images ?? [],
    active: input.active !== false,
    createdAt: now,
    updatedAt: now,
  };
  await stringIdCollection(db, COLLECTIONS.products).insertOne(doc);
  return toProduct(doc);
}

export async function updateProduct(db: Db, id: string, input: Partial<ProductInput>): Promise<Product> {
  const current = await getProduct(db, id);
  const merged: ProductInput = {
    name: input.name ?? current.name,
    sport: input.sport ?? current.sport,
    category: input.category ?? current.category,
    brand: input.brand ?? current.brand,
    price: input.price ?? current.pricePaise / 100,
  };
  validateProductInput(merged);
  const update: Record<string, unknown> = {
    name: merged.name.trim(),
    sport: merged.sport.trim(),
    category: merged.category.trim(),
    brand: merged.brand.trim(),
    pricePaise: toPaise(merged.price),
    updatedAt: new Date().toISOString(),
  };
  if (input.sku !== undefined) update['sku'] = input.sku.trim() || current.sku;
  if (input.brandLogoPath !== undefined) update['brandLogoPath'] = input.brandLogoPath;
  if (input.series !== undefined) update['series'] = input.series;
  if (input.variant !== undefined) update['variant'] = input.variant;
  if (input.description !== undefined) update['description'] = input.description.trim();
  if (input.mrp !== undefined) update['mrpPaise'] = toPaise(input.mrp);
  if (input.cost !== undefined) update['costPaise'] = toPaise(input.cost);
  if (input.images !== undefined) update['images'] = input.images;
  if (input.active !== undefined) update['active'] = input.active;
  await stringIdCollection(db, COLLECTIONS.products).updateOne({ _id: id }, { $set: update });
  return getProduct(db, id);
}

/** Archive hides from the public catalog. History survives via snapshots. */
export async function archiveProduct(db: Db, id: string): Promise<Product> {
  await getProduct(db, id);
  await stringIdCollection(db, COLLECTIONS.products).updateOne(
    { _id: id },
    { $set: { active: false, updatedAt: new Date().toISOString() } },
  );
  return getProduct(db, id);
}

/** Hard delete is refused while any ledger row or order line references the product. */
export async function deleteProduct(db: Db, id: string): Promise<void> {
  await getProduct(db, id);
  const [ledgerCount, orderCount] = await Promise.all([
    db.collection(COLLECTIONS.ledger).countDocuments({ productId: id }),
    db.collection(COLLECTIONS.orders).countDocuments({ 'lines.productId': id }),
  ]);
  if (ledgerCount > 0 || orderCount > 0) {
    throw new DomainError(
      'PRODUCT_REFERENCED',
      'Product is referenced by stock history or orders and cannot be deleted. Archive it instead.',
      { ledgerEntries: ledgerCount, orders: orderCount },
    );
  }
  await stringIdCollection(db, COLLECTIONS.products).deleteOne({ _id: id });
}
