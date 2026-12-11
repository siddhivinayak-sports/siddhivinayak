/**
 * Seed the database from the storefront's static catalogue.
 * Idempotent: existing products are updated in place, opening-stock ledger
 * rows are written once per product (idempotency key `seed:opening:<id>`).
 * Pass --reset to wipe products/orders/ledger first (dev only).
 */
import process from 'node:process';
import { pathToFileURL } from 'node:url';

const ROOT = new URL('..', import.meta.url);

async function main() {
  const reset = process.argv.includes('--reset');
  const { getDb, ensureIndexes, writeLedgerRow, getOnHandMap, closeDb } = await import(
    '@sv/domain'
  );
  const { default: seedModule } = await import(
    pathToFileURL(new URL('.tmp/seed-products.mjs', ROOT)).href
  );
  const catalogue = seedModule.PRODUCTS_CATALOGUE;
  if (!Array.isArray(catalogue) || catalogue.length === 0) {
    throw new Error('Static catalogue is empty — nothing to seed.');
  }

  const db = await getDb();
  await ensureIndexes(db);

  if (reset) {
    await db.collection('orders').deleteMany({});
    await db.collection('stock_ledger').deleteMany({});
    await db.collection('products').deleteMany({});
    console.log('Reset: cleared products, orders, stock_ledger.');
  }

  const OPENING_STOCK = Number(process.env['SEED_OPENING_STOCK'] ?? 10);
  let upserted = 0;
  for (const p of catalogue) {
    const now = new Date().toISOString();
    const doc = {
      _id: p.id,
      sku: p.id,
      name: p.name,
      sport: p.sport,
      category: p.category,
      brand: p.brand,
      ...(p.brandLogoPath ? { brandLogoPath: p.brandLogoPath } : {}),
      ...(p.series ? { series: p.series } : {}),
      ...(p.variant ? { variant: p.variant } : {}),
      description: p.description ?? '',
      pricePaise: Math.round(Number(p.price) * 100),
      images: [],
      active: true,
      createdAt: now,
      updatedAt: now,
    };
    const mutable = { ...doc };
    delete mutable.createdAt;
    await db.collection('products').updateOne(
      { _id: p.id },
      { $set: { ...mutable, updatedAt: now }, $setOnInsert: { createdAt: now } },
      { upsert: true },
    );
    upserted += 1;
  }

  // Opening stock: exactly one row per product, guarded by idempotency key.
  const onHand = await getOnHandMap(db);
  let stocked = 0;
  for (const p of catalogue) {
    if ((onHand.get(p.id) ?? 0) > 0) continue;
    try {
      await writeLedgerRow(db, {
        productId: p.id,
        delta: OPENING_STOCK,
        reason: 'opening',
        note: 'Initial seed stock',
        idempotencyKey: `seed:opening:${p.id}`,
      });
      stocked += 1;
    } catch (err) {
      if (err?.code === 11000) continue;
      throw err;
    }
  }

  console.log(`Seed complete: ${upserted} products, ${stocked} opening-stock rows.`);
  await closeDb();
  process.exit(0);
}

main().catch((err) => {
  console.error('Seed failed:', err?.message ?? err);
  process.exit(1);
});
