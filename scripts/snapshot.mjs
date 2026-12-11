/**
 * Snapshot the public catalog to apps/storefront/public/catalog-snapshot.json.
 * Best-effort: never fails the build. The storefront falls back to its
 * static catalogue when the snapshot or the live API is unreachable.
 */
import process from 'node:process';
import { writeFileSync, mkdirSync } from 'node:fs';

async function main() {
  let closeDb = async () => {};
  try {
    const { getDb, listCatalog } = await import('@sv/domain');
    closeDb = (await import('@sv/domain')).closeDb;
    const db = await getDb();
    const catalog = await listCatalog(db);
    const out = new URL('../apps/storefront/public/catalog-snapshot.json', import.meta.url);
    writeFileSync(out, JSON.stringify(catalog, null, 2));
    console.log(`Snapshot: ${catalog.products.length} products -> apps/storefront/public/catalog-snapshot.json`);
    await closeDb().catch(() => {});
  } catch (err) {
    console.warn(`Snapshot skipped (${err?.message ?? err}). Storefront will use static catalogue.`);
  }
}

main();
