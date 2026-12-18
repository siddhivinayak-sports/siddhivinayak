/**
 * @sv/domain/orders — order intake, lifecycle, history.
 * Record-keeping only: availability is a per-product boolean, so order
 * status changes never touch stock.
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
import { COLLECTIONS, stringIdCollection } from './connection.js';
import { DomainError } from './errors.js';

const ALLOWED_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  unconfirmed: ['completed'],
  completed: [],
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
    createdAt: String(doc['createdAt'] ?? ''),
    updatedAt: String(doc['updatedAt'] ?? ''),
    ...(doc['completedAt'] ? { completedAt: String(doc['completedAt']) } : {}),
  };
}

/** `YYYY-MM-DD` with real calendar values (rejects 2026-02-31 etc.). */
function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

function todayIsoDate(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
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
  if (c.preference === 'Store Pickup') {
    const pickupDate = (c.preferredPickupDate ?? '').trim();
    if (!isValidIsoDate(pickupDate)) {
      problems.push('a tentative pickup date (YYYY-MM-DD) is required for Store Pickup');
    } else if (pickupDate < todayIsoDate()) {
      problems.push('the tentative pickup date cannot be in the past');
    }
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
 * totals are never trusted. Creates ONE unconfirmed order.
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
    .toArray();
  const byId = new Map(products.map((p) => [String(p['_id']), p]));
  for (const line of cleanLines) {
    const doc = byId.get(line.productId);
    if (!doc) throw DomainError.notFound(`Product not found: ${line.productId}.`);
    if (doc['available'] === false) {
      throw new DomainError(
        'PRODUCT_UNAVAILABLE',
        `Product is no longer available: ${String(doc['name'] ?? line.productId)}.`,
      );
    }
  }

  // Snapshot id + name + price at write time. Renames/repricing never rewrite history.
  const snapshotLines: OrderLine[] = cleanLines.map((l) => {
    const doc = byId.get(l.productId) as Record<string, unknown>;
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
          preferredPickupDate: (input.customer.preferredPickupDate ?? '').trim(),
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
    const q = opts.q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    query['$or'] = [
      { orderNo: { $regex: q, $options: 'i' } },
      { 'customer.fullName': { $regex: q, $options: 'i' } },
      { 'customer.phone': { $regex: q, $options: 'i' } },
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

/** Record-keeping status change. Idempotent; no stock side effects. */
export async function setOrderStatus(db: Db, orderNo: string, next: OrderStatus): Promise<Order> {
  const order = await getOrderByNo(db, orderNo);
  if (order.status === next) return order;
  if (!ALLOWED_TRANSITIONS[order.status].includes(next)) {
    throw new DomainError(
      'INVALID_STATUS_TRANSITION',
      `Cannot move order from ${order.status} to ${next}.`,
    );
  }
  const now = new Date().toISOString();
  await db.collection(COLLECTIONS.orders).updateOne(
    { orderNo },
    { $set: { status: next, updatedAt: now, ...(next === 'completed' ? { completedAt: now } : {}) } },
  );
  return getOrderByNo(db, orderNo);
}

export async function deleteOrder(db: Db, orderNo: string): Promise<void> {
  await getOrderByNo(db, orderNo);
  await db.collection(COLLECTIONS.orders).deleteOne({ orderNo });
}
