/**
 * Seed the database from the storefront's static catalogue.
 * Idempotent: existing products are updated in place.
 * Pass --reset to wipe products/orders first (dev only).
 */
import process from 'node:process';

const ROOT = new URL('..', import.meta.url);

async function main() {
  const reset = process.argv.includes('--reset');
  const { getDb, ensureIndexes, closeDb } = await import('@sv/domain');
  const seedModule = await import(
    new URL('.tmp/seed-products.mjs', ROOT).href
  );
  const catalogue = seedModule.PRODUCTS_CATALOGUE;
  if (!Array.isArray(catalogue) || catalogue.length === 0) {
    throw new Error('Static catalogue is empty — nothing to seed.');
  }

  const db = await getDb();
  await ensureIndexes(db);

  if (reset) {
    await db.collection('orders').deleteMany({});
    await db.collection('products').deleteMany({});
    console.log('Reset: cleared products, orders.');
  }

  let upserted = 0;
  for (const p of catalogue) {
    const now = new Date().toISOString();
    const doc = {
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
      available: true,
      updatedAt: now,
    };
    await db.collection('products').updateOne(
      { _id: p.id },
      // images is admin-owned: only seed it on first insert, never overwrite an uploaded photo.
      { $set: doc, $setOnInsert: { images: [], createdAt: now } },
      { upsert: true },
    );
    upserted += 1;
  }

  console.log(`Seed complete: ${upserted} products.`);
  await closeDb();
  process.exit(0);
}

main().catch((err) => {
  console.error('Seed failed:', err?.message ?? err);
  process.exit(1);
});
