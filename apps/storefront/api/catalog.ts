import type { ApiRequest, ApiResponse } from '@sv/http';
import { handle, requireMethod, sendJson } from '@sv/http';
import { getDb, ensureIndexes, listCatalog } from '@sv/domain';

/** GET /api/catalog — public projection only. No auth. */
export default handle(async (req: ApiRequest, res: ApiResponse) => {
  requireMethod(req, 'GET');
  const db = await getDb();
  await ensureIndexes(db);
  const catalog = await listCatalog(db);
  sendJson(res, 200, catalog);
});
