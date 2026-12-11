import type { ApiRequest, ApiResponse } from '@sv/http';
import { DomainError } from '@sv/domain';
import { handle, isRecord, queryParam, readJsonBody, requireMethod, sendJson } from '@sv/http';
import { archiveProduct, deleteProduct, getDb, ensureIndexes, getProduct, updateProduct } from '@sv/domain';
import type { ProductInput } from '@sv/types';
import { requireSession, isSecureRequest } from '@sv/http/auth';

/**
 * GET    /api/products/[id]
 * PATCH  /api/products/[id] { ...Partial<ProductInput> | { archived: true } }
 * DELETE /api/products/[id] — refused while referenced; archive instead.
 */
export default handle(async (req: ApiRequest, res: ApiResponse) => {
  requireSession(req, res, process.env['AUTH_SECRET'], { secure: isSecureRequest(req) });
  const id = queryParam(req, 'id');
  if (!id) throw DomainError.validation('Product id is required.');
  const db = await getDb();
  await ensureIndexes(db);
  const method = (req.method ?? '').toUpperCase();

  if (method === 'GET') {
    sendJson(res, 200, { product: await getProduct(db, id) });
    return;
  }
  if (method === 'PATCH') {
    const raw = await readJsonBody(req);
    if (!isRecord(raw)) throw DomainError.validation('Body must be a JSON object.');
    if (raw['archived'] === true) {
      sendJson(res, 200, { product: await archiveProduct(db, id) });
      return;
    }
    sendJson(res, 200, { product: await updateProduct(db, id, raw as unknown as Partial<ProductInput>) });
    return;
  }
  requireMethod(req, 'DELETE');
  await deleteProduct(db, id);
  sendJson(res, 200, { ok: true });
});
