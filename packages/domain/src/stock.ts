/**
 * @sv/domain/stock — the stock ledger is the ONLY writer of stock truth.
 * On-hand = sum of ledger deltas. No cached counters, ever.
 */
import type { Db, ClientSession } from 'mongodb';
import type { StockLedgerEntry, StockLevelRow, StockReason } from '@sv/types';
import { COLLECTIONS, stringIdCollection, getClient } from './connection.js';
import { DomainError } from './errors.js';

export function ledgerCollection(db: Db) {
  return db.collection<StockLedgerEntry>(COLLECTIONS.ledger);
}

/** Sum of deltas per product. Single aggregation, in-memory join at scale. */
export async function getOnHandMap(db: Db, productIds?: string[]): Promise<Map<string, number>> {
  const pipeline: Record<string, unknown>[] = [];
  if (productIds && productIds.length > 0) {
    pipeline.push({ $match: { productId: { $in: productIds } } });
  }
  pipeline.push({ $group: { _id: '$productId', onHand: { $sum: '$delta' } } });
  const rows = await ledgerCollection(db).aggregate<{ _id: string; onHand: number }>(pipeline).toArray();
  return new Map(rows.map((r) => [r._id, r.onHand]));
}

export async function getOnHand(db: Db, productId: string): Promise<number> {
  const map = await getOnHandMap(db, [productId]);
  return map.get(productId) ?? 0;
}

/** All products with derived levels. Joined in memory — fine at this scale. */
export async function getStockLevels(
  db: Db,
  opts: { lowThreshold?: number } = {},
): Promise<StockLevelRow[]> {
  const products = await db
    .collection<{ _id: string; name: string }>(COLLECTIONS.products)
    .find({}, { projection: { name: 1 } })
    .toArray();
  const onHand = await getOnHandMap(db);
  const rows = products.map((p) => ({
    productId: p._id,
    productName: p.name,
    onHand: onHand.get(p._id) ?? 0,
  }));
  const threshold = opts.lowThreshold;
  if (threshold !== undefined) return rows.filter((r) => r.onHand <= threshold);
  return rows.sort((a, b) => a.productName.localeCompare(b.productName));
}

export async function getLedger(
  db: Db,
  productId: string,
  opts: { page?: number; pageSize?: number } = {},
): Promise<{ items: StockLedgerEntry[]; total: number }> {
  const page = Math.max(1, Math.floor(opts.page ?? 1));
  const pageSize = Math.min(100, Math.max(1, Math.floor(opts.pageSize ?? 20)));
  const col = ledgerCollection(db);
  const [items, total] = await Promise.all([
    col
      .find({ productId })
      .sort({ createdAt: -1 })
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .toArray(),
    col.countDocuments({ productId }),
  ]);
  return { items, total };
}

export interface WriteLedgerInput {
  productId: string;
  delta: number;
  reason: StockReason;
  orderNo?: string;
  note?: string;
  idempotencyKey: string;
}

/**
 * Append exactly one ledger row. Unique idempotency key makes confirm/cancel
 * retries safe: a duplicate key returns the existing row instead of writing.
 */
export async function writeLedgerRow(
  db: Db,
  input: WriteLedgerInput,
  session?: ClientSession,
): Promise<StockLedgerEntry> {
  if (!Number.isInteger(input.delta) || input.delta === 0) {
    throw DomainError.validation('Ledger delta must be a non-zero integer.');
  }
  const entry: StockLedgerEntry = {
    productId: input.productId,
    delta: input.delta,
    reason: input.reason,
    ...(input.orderNo ? { orderNo: input.orderNo } : {}),
    ...(input.note ? { note: input.note } : {}),
    idempotencyKey: input.idempotencyKey,
    createdAt: new Date().toISOString(),
  };
  try {
    if (session) await ledgerCollection(db).insertOne(entry, { session });
    else await ledgerCollection(db).insertOne(entry);
  } catch (err) {
    if ((err as { code?: number }).code === 11000) {
      const existing = await ledgerCollection(db).findOne({ idempotencyKey: input.idempotencyKey });
      if (existing) return existing;
    }
    throw err;
  }
  return entry;
}

/**
 * Manual stock operation (opening / adjustment / correction).
 * Guards: product must exist, result must not go negative.
 */
export async function adjustStock(
  db: Db,
  input: { productId: string; delta: number; reason: 'opening' | 'adjustment' | 'correction'; note?: string; idempotencyKey?: string },
): Promise<{ entry: StockLedgerEntry; onHand: number }> {
  const product = await stringIdCollection(db, COLLECTIONS.products).findOne({ _id: input.productId });
  if (!product) throw DomainError.notFound('Product not found.');
  if (!Number.isInteger(input.delta) || input.delta === 0) {
    throw DomainError.validation('Adjustment delta must be a non-zero integer.');
  }
  const session = getClient().startSession();
  try {
    let entry: StockLedgerEntry | null = null;
    await session.withTransaction(async () => {
      const current = await getOnHand(db, input.productId);
      if (current + input.delta < 0) {
        throw new DomainError(
          'INSUFFICIENT_STOCK',
          `Adjustment would drive stock negative (on hand: ${current}).`,
        );
      }
      entry = await writeLedgerRow(
        db,
        {
          productId: input.productId,
          delta: input.delta,
          reason: input.reason,
          ...(input.note ? { note: input.note } : {}),
          idempotencyKey:
            input.idempotencyKey ??
            `manual:${input.productId}:${Date.now()}:${Math.floor(Math.random() * 1e6)}`,
        },
        session,
      );
    });
    const onHand = await getOnHand(db, input.productId);
    return { entry: entry as unknown as StockLedgerEntry, onHand };
  } finally {
    await session.endSession();
  }
}
