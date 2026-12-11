import type { ApiRequest, ApiResponse } from '@sv/http';
import { DomainError } from '@sv/domain';
import { handle, isRecord, queryParam, readJsonBody, requireMethod, sendJson } from '@sv/http';
import { adjustStock, getDb, ensureIndexes, getLedger, getStockLevels } from '@sv/domain';
import { requireSession, isSecureRequest } from '@sv/http/auth';

/**
 * GET  /api/stock?lowThreshold=5            -> levels (optionally low-only)
 * GET  /api/stock?productId=<id>&page=      -> ledger for one product
 * POST /api/stock { productId, delta, reason, note?, idempotencyKey? }
 */
export default handle(async (req: ApiRequest, res: ApiResponse) => {
  requireSession(req, res, process.env['AUTH_SECRET'], { secure: isSecureRequest(req) });
  const db = await getDb();
  await ensureIndexes(db);
  const method = (req.method ?? '').toUpperCase();

  if (method === 'GET') {
    const productId = queryParam(req, 'productId');
    if (productId) {
      const { items, total } = await getLedger(db, productId, {
        page: Number(queryParam(req, 'page') ?? 1),
        pageSize: Number(queryParam(req, 'pageSize') ?? 20),
      });
      sendJson(res, 200, { items, total, page: Number(queryParam(req, 'page') ?? 1) });
      return;
    }
    const low = queryParam(req, 'lowThreshold');
    const levels = await getStockLevels(db, low !== undefined ? { lowThreshold: Number(low) } : {});
    sendJson(res, 200, { levels, updatedAt: new Date().toISOString() });
    return;
  }

  requireMethod(req, 'POST');
  const raw = await readJsonBody(req);
  if (!isRecord(raw)) throw DomainError.validation('Body must be a JSON object.');
  const reason = raw['reason'];
  if (reason !== 'opening' && reason !== 'adjustment' && reason !== 'correction') {
    throw DomainError.validation('reason must be opening, adjustment, or correction.');
  }
  const result = await adjustStock(db, {
    productId: String(raw['productId'] ?? ''),
    delta: Number(raw['delta']),
    reason,
    ...(typeof raw['note'] === 'string' ? { note: raw['note'] } : {}),
    ...(typeof raw['idempotencyKey'] === 'string' ? { idempotencyKey: raw['idempotencyKey'] } : {}),
  });
  sendJson(res, 201, result);
});
