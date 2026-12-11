/**
 * @sv/domain/connection — cached Mongo client + index bootstrap.
 * Serverless-safe: one client per warm function, reused across invocations.
 */
import { MongoClient, type Db } from 'mongodb';
import { DomainError } from './errors.js';

let cachedClient: MongoClient | null = null;
let cachedUri: string | null = null;

export function readDbEnv(): { uri: string; dbName: string } {
  const uri = process.env['MONGODB_URI'];
  const dbName = process.env['MONGODB_DB'];
  if (!uri || !dbName) {
    throw new DomainError('DB_NOT_CONFIGURED', 'Database is not configured.');
  }
  return { uri, dbName };
}

export async function getDb(): Promise<Db> {
  const { uri, dbName } = readDbEnv();
  if (!cachedClient || cachedUri !== uri) {
    if (cachedClient) {
      try {
        await cachedClient.close();
      } catch {
        // ignore close errors on rotation
      }
    }
    cachedClient = new MongoClient(uri);
    await cachedClient.connect();
    cachedUri = uri;
  }
  return cachedClient.db(dbName);
}

/** The underlying client for sessions/transactions. Call getDb() first. */
export function getClient(): MongoClient {
  if (!cachedClient) throw new Error('Database client is not connected. Call getDb() first.');
  return cachedClient;
}

export async function closeDb(): Promise<void> {
  if (cachedClient) {
    try {
      await cachedClient.close();
    } catch {
      // ignore
    }
    cachedClient = null;
    cachedUri = null;
  }
}

export const COLLECTIONS = {
  products: 'products',
  orders: 'orders',
  ledger: 'stock_ledger',
} as const;

/** Documents in this system use string ids (`_id`), never ObjectIds. */
export interface StringIdDoc {
  _id: string;
  [key: string]: unknown;
}

export function stringIdCollection(db: Db, name: string) {
  return db.collection<StringIdDoc>(name);
}

/** Idempotent index creation. Safe to run on every cold start. */
export async function ensureIndexes(db: Db): Promise<void> {
  await db.collection(COLLECTIONS.products).createIndex({ active: 1, sport: 1, category: 1 });
  await db.collection(COLLECTIONS.products).createIndex({ name: 'text', brand: 'text' });
  await db.collection(COLLECTIONS.orders).createIndex({ orderNo: 1 }, { unique: true });
  await db.collection(COLLECTIONS.orders).createIndex({ status: 1, createdAt: -1 });
  await db
    .collection(COLLECTIONS.ledger)
    .createIndex({ idempotencyKey: 1 }, { unique: true });
  await db.collection(COLLECTIONS.ledger).createIndex({ productId: 1, createdAt: -1 });
  await db.collection(COLLECTIONS.ledger).createIndex({ orderNo: 1 });
}
