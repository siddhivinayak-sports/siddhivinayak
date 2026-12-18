import type { ApiRequest, ApiResponse } from '@sv/http';
import { DomainError } from '@sv/domain';
import { handle, isRecord, queryParam, readJsonBody, requireMethod, sendJson } from '@sv/http';
import { deleteOrder, getDb, ensureIndexes, getOrderByNo, setOrderStatus } from '@sv/domain';
import type { OrderStatus } from '@sv/types';
import { requireSession } from '@sv/http/auth';

const STATUSES: OrderStatus[] = ['unconfirmed', 'completed'];

/**
 * GET    /api/orders/[id]            (id = orderNo)
 * PATCH  /api/orders/[id] { status } — record-keeping lifecycle
 * DELETE /api/orders/[id]
 */
export default handle(async (req: ApiRequest, res: ApiResponse) => {
  requireSession(req, process.env['AUTH_SECRET']);
  const id = queryParam(req, 'id');
  if (!id) throw DomainError.validation('Order number is required.');
  const db = await getDb();
  await ensureIndexes(db);
  const method = (req.method ?? '').toUpperCase();

  if (method === 'GET') {
    sendJson(res, 200, { order: await getOrderByNo(db, id) });
    return;
  }
  if (method === 'PATCH') {
    const raw = await readJsonBody(req);
    if (!isRecord(raw) || typeof raw['status'] !== 'string') {
      throw DomainError.validation('Body must include status.');
    }
    if (!STATUSES.includes(raw['status'] as OrderStatus)) {
      throw DomainError.validation(`Invalid status: ${raw['status']}.`);
    }
    sendJson(res, 200, { order: await setOrderStatus(db, id, raw['status'] as OrderStatus) });
    return;
  }
  requireMethod(req, 'DELETE');
  await deleteOrder(db, id);
  sendJson(res, 200, { ok: true });
});
