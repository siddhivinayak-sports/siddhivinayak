/**
 * @sv/domain/orders — order intake, lifecycle, history.
 * Status transition is the ONLY stock trigger. Corrections are
 * compensating ledger entries, never history rewrites.
 */
import type { Db } from 'mongodb';
import type {
  CreateOrderInput,
  Order,
  OrderLine,
  OrderStatus,
  Page,
} from '@sv/types';
import { lineTotalPaise, orderTotalsPaise } from '@sv/config';
import { COLLECTIONS, stringIdCollection, getClient } from './connection.js';
import { DomainError } from './errors.js';
import { getOnHandMap, writeLedgerRow } from './stock.js';

const ALLOWED_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  unconfirmed: ['confirmed', 'cancelled'],
  confirmed: ['completed', 'cancelled'],
  completed: [],
  cancelled: [],
};

function toOrder(doc: Record<string, unknown>): Order {
  const lines = (Array.isArray(doc['lines']) ? doc['lines'] : []) as OrderLine[];
  return {
    orderNo: String(doc['orderNo']),
    status: doc['status'] as OrderStatus,
    source: doc['source'] as Order['source'],
    customer: doc['customer'] as Order['customer'],
    lines,
    subtotalPaise: Number(doc['subtotalPaise'] ?? 0),
    totalPaise: Number(doc['totalPaise'] ?? 0),
    itemCount: Number(doc['itemCount'] ?? 0),
    ...(doc['internalNotes'] ? { internalNotes: String(doc['internalNotes']) } : {}),
    createdAt: String(doc['createdAt'] ?? ''),
    updatedAt: String(doc['updatedAt'] ?? ''),
    ...(doc['confirmedAt'] ? { confirmedAt: String(doc['confirmedAt']) } : {}),
    ...(doc['completedAt'] ? { completedAt: String(doc['completedAt']) } : {}),
    ...(doc['cancelledAt'] ? { cancelledAt: String(doc['cancelledAt']) } : {}),
  };
}

function validateCustomer(input: CreateOrderInput): void {
  const c = input.customer;
  const problems: string[] = [];
  if (!c || typeof c !== 'object') throw DomainError.validation('Customer details are required.');
  if (!c.fullName || c.fullName.trim().length < 2) problems.push('full name is required');
  if (!c.phone || c.phone.replace(/\D/g, '').length < 10) problems.push('a valid 10-digit mobile number is required');
  if (c.preference !== 'Store Pickup' && c.preference !== 'Home Delivery') {
    problems.push('preference must be Store Pickup or Home Delivery');
  }
  if (c.preference === 'Home Delivery' && (!c.address || c.address.trim().length < 8)) {
    problems.push('a complete delivery address is required for Home Delivery');
  }
  if (problems.length > 0) throw DomainError.validation(`Invalid customer details: ${problems.join(', ')}.`);
}

function generateOrderNo(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `SVS-${y}${m}${d}-${rand}`;
}

/**
 * Order intake. Revalidates price + availability server-side; stale client
 * totals are never trusted. Creates ONE unconfirmed order. No stock move.
 */
export async function createOrder(db: Db, input: CreateOrderInput): Promise<Order> {
  if (!input || !Array.isArray(input.lines) || input.lines.length === 0) {
    throw DomainError.validation('Order must contain at least one item.');
  }
  if (input.source !== 'storefront' && input.source !== 'admin') {
    throw DomainError.validation('Order source must be storefront or admin.');
  }
  validateCustomer(input);

  const cleanLines = input.lines.map((l) => ({
    productId: String(l.productId ?? '').trim(),
    quantity: Math.floor(Number(l.quantity)),
  }));
  if (cleanLines.some((l) => !l.productId || !Number.isInteger(l.quantity) || l.quantity < 1)) {
    throw DomainError.validation('Each line needs a product id and a quantity of at least 1.');
  }

  const ids = [...new Set(cleanLines.map((l) => l.productId))];
  const products = await stringIdCollection(db, COLLECTIONS.products)
    .find({ _id: { $in: ids } })
    .toArray()
    .then((rows) => rows as unknown as Record<string, unknown>[]);
  const byId = new Map(products.map((p) => [String(p['_id']), p]));
  for (const line of cleanLines) {
    const doc = byId.get(line.productId) as Record<string, unknown> | undefined;
    if (!doc) throw DomainError.notFound(`Product not found: ${line.productId}.`);
    if (doc['active'] === false) {
      throw new DomainError('PRODUCT_INACTIVE', `Product is no longer available: ${String(doc['name'] ?? line.productId)}.`);
    }
  }

  // Availability rechecked server-side at submit time.
  const onHand = await getOnHandMap(db, ids);
  const unavailable = cleanLines.filter((l) => (onHand.get(l.productId) ?? 0) < l.quantity);
  if (unavailable.length > 0) {
    const names = unavailable.map((l) => {
      const doc = byId.get(l.productId) as Record<string, unknown>;
      return String(doc?.['name'] ?? l.productId);
    });
    throw new DomainError('INSUFFICIENT_STOCK', `Not enough stock for: ${names.join(', ')}.`, {
      productIds: unavailable.map((l) => l.productId),
    });
  }

  // Snapshot id + name + price at write time. Renames/repricing never rewrite history.
  const snapshotLines: OrderLine[] = cleanLines.map((l) => {
    const doc = byId.get(l.productId) as unknown as Record<string, unknown>;
    const unitPricePaise = Number(doc['pricePaise'] ?? 0);
    return {
      productId: l.productId,
      name: String(doc['name'] ?? l.productId),
      ...(doc['variant'] ? { variant: String(doc['variant']) } : {}),
      ...(doc['brand'] ? { brand: String(doc['brand']) } : {}),
      unitPricePaise,
      quantity: l.quantity,
      lineTotalPaise: lineTotalPaise({ unitPricePaise, quantity: l.quantity }),
    };
  });
  const { subtotalPaise, totalPaise } = orderTotalsPaise(snapshotLines);
  const itemCount = snapshotLines.reduce((n, l) => n + l.quantity, 0);
  const now = new Date().toISOString();

  const col = db.collection(COLLECTIONS.orders);
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const orderNo = generateOrderNo();
    try {
      await col.insertOne({
        orderNo,
        status: 'unconfirmed',
        source: input.source,
        customer: {
          fullName: input.customer.fullName.trim(),
          phone: input.customer.phone.trim(),
          preference: input.customer.preference,
          address: (input.customer.address ?? '').trim(),
          notes: (input.customer.notes ?? '').trim(),
        },
        lines: snapshotLines,
        subtotalPaise,
        totalPaise,
        itemCount,
        createdAt: now,
        updatedAt: now,
      });
      return toOrder((await col.findOne({ orderNo })) as unknown as Record<string, unknown>);
    } catch (err) {
      if ((err as { code?: number }).code === 11000) continue;
      throw err;
    }
  }
  throw new DomainError('INTERNAL_ERROR', 'Could not place the order. Please try again.');
}

export async function getOrderByNo(db: Db, orderNo: string): Promise<Order> {
  const doc = await db.collection(COLLECTIONS.orders).findOne({ orderNo });
  if (!doc) throw DomainError.notFound('Order not found.');
  return toOrder(doc as unknown as Record<string, unknown>);
}

export async function listOrders(
  db: Db,
  opts: { status?: OrderStatus; source?: Order['source']; q?: string; page?: number; pageSize?: number } = {},
): Promise<Page<Order>> {
  const page = Math.max(1, Math.floor(opts.page ?? 1));
  const pageSize = Math.min(100, Math.max(1, Math.floor(opts.pageSize ?? 20)));
  const query: Record<string, unknown> = {};
  if (opts.status) query['status'] = opts.status;
  if (opts.source) query['source'] = opts.source;
  if (opts.q && opts.q.trim()) {
    const q = opts.q.trim();
    query['$or'] = [
      { orderNo: { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' } },
      { 'customer.fullName': { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' } },
      { 'customer.phone': { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' } },
    ];
  }
  const col = db.collection(COLLECTIONS.orders);
  const [docs, total] = await Promise.all([
    col
      .find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .toArray(),
    col.countDocuments(query),
  ]);
  return {
    items: docs.map((d) => toOrder(d as unknown as Record<string, unknown>)),
    total,
    page,
    pageSize,
  };
}

/**
 * The commit point. Entering `confirmed` writes deduction ledger rows for
 * the STORED snapshot lines; leaving it replays those exact lines verbatim
 * so later catalog edits can never drift the math. Idempotent via
 * idempotency keys: `order:<orderNo>:confirm` / `order:<orderNo>:cancel`.
 */
export async function setOrderStatus(db: Db, orderNo: string, next: OrderStatus): Promise<Order> {
  const order = await getOrderByNo(db, orderNo);
  if (order.status === next) return order;
  if (!ALLOWED_TRANSITIONS[order.status].includes(next)) {
    throw new DomainError(
      'INVALID_STATUS_TRANSITION',
      `Cannot move order from ${order.status} to ${next}.`,
    );
  }
  const session = getClient().startSession();
  try {
    await session.withTransaction(async () => {
      if (next === 'confirmed') {
        // Re-verify stock inside the transaction: intake check may be stale.
        const ids = order.lines.map((l) => l.productId);
        const onHand = await getOnHandMap(db, ids);
        const short = order.lines.filter((l) => (onHand.get(l.productId) ?? 0) < l.quantity);
        if (short.length > 0) {
          throw new DomainError(
            'INSUFFICIENT_STOCK',
            `Not enough stock to confirm: ${short.map((l) => l.name).join(', ')}.`,
            { productIds: short.map((l) => l.productId) },
          );
        }
        for (const line of order.lines) {
          await writeLedgerRow(
            db,
            {
              productId: line.productId,
              delta: -line.quantity,
              reason: 'order_confirm',
              orderNo,
              idempotencyKey: `order:${orderNo}:confirm:${line.productId}`,
            },
            session,
          );
        }
        await db.collection(COLLECTIONS.orders).updateOne(
          { orderNo },
          {
            $set: {
              status: next,
              updatedAt: new Date().toISOString(),
              confirmedAt: new Date().toISOString(),
            },
          },
          { session },
        );
      } else if (next === 'cancelled' && order.status === 'confirmed') {
        // Replay the stored deduction lines verbatim — never recompute.
        for (const line of order.lines) {
          await writeLedgerRow(
            db,
            {
              productId: line.productId,
              delta: line.quantity,
              reason: 'order_cancel',
              orderNo,
              idempotencyKey: `order:${orderNo}:cancel:${line.productId}`,
            },
            session,
          );
        }
        await db.collection(COLLECTIONS.orders).updateOne(
          { orderNo },
          {
            $set: {
              status: next,
              updatedAt: new Date().toISOString(),
              cancelledAt: new Date().toISOString(),
            },
          },
          { session },
        );
      } else {
        const stamp =
          next === 'completed' ? 'completedAt' : next === 'cancelled' ? 'cancelledAt' : 'updatedAt';
        await db.collection(COLLECTIONS.orders).updateOne(
          { orderNo },
          { $set: { status: next, updatedAt: new Date().toISOString(), [stamp]: new Date().toISOString() } },
          { session },
        );
      }
    });
  } finally {
    await session.endSession();
  }
  return getOrderByNo(db, orderNo);
}

export async function patchOrderNotes(db: Db, orderNo: string, internalNotes: string): Promise<Order> {
  await getOrderByNo(db, orderNo);
  await db.collection(COLLECTIONS.orders).updateOne(
    { orderNo },
    { $set: { internalNotes: internalNotes.slice(0, 2000), updatedAt: new Date().toISOString() } },
  );
  return getOrderByNo(db, orderNo);
}

/**
 * Explicit restock choice. Ledger rows are never deleted either way —
 * restock writes compensating entries.
 */
export async function deleteOrder(db: Db, orderNo: string, restoreStock: boolean): Promise<void> {
  const order = await getOrderByNo(db, orderNo);
  if (order.status === 'confirmed' && restoreStock) {
    const session = getClient().startSession();
    try {
      await session.withTransaction(async () => {
        for (const line of order.lines) {
          await writeLedgerRow(
            db,
            {
              productId: line.productId,
              delta: line.quantity,
              reason: 'order_cancel',
              orderNo,
              note: 'restock on delete',
              idempotencyKey: `order:${orderNo}:delete-restock:${line.productId}`,
            },
            session,
          );
        }
        await db.collection(COLLECTIONS.orders).deleteOne({ orderNo }, { session });
      });
    } finally {
      await session.endSession();
    }
    return;
  }
  if (order.status === 'confirmed' && !restoreStock) {
    throw new DomainError(
      'INVALID_STATUS_TRANSITION',
      'Confirmed orders hold deducted stock. Cancel with restock or delete with restoreStock=true.',
    );
  }
  await db.collection(COLLECTIONS.orders).deleteOne({ orderNo });
}
