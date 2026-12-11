import type { ApiRequest, ApiResponse } from '@sv/http';
import { DomainError } from '@sv/domain';
import { handle, isRecord, queryParam, readJsonBody, requireMethod, sendJson } from '@sv/http';
import { deleteOrder, getDb, ensureIndexes, getOrderByNo, patchOrderNotes, setOrderStatus } from '@sv/domain';
import type { OrderStatus } from '@sv/types';
import { requireSession, isSecureRequest } from '@sv/http/auth';

const STATUSES: OrderStatus[] = ['unconfirmed', 'confirmed', 'completed', 'cancelled'];

/**
 * GET    /api/orders/[id]            (id = orderNo)
 * PATCH  /api/orders/[id] { status } | { internalNotes }
 * DELETE /api/orders/[id]?restoreStock=true|false
 */
export default handle(async (req: ApiRequest, res: ApiResponse) => {
  requireSession(req, res, process.env['AUTH_SECRET'], { secure: isSecureRequest(req) });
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
    if (!isRecord(raw)) throw DomainError.validation('Body must be a JSON object.');
    if (typeof raw['status'] === 'string') {
      if (!STATUSES.includes(raw['status'] as OrderStatus)) {
        throw DomainError.validation(`Invalid status: ${String(raw['status'])}.`);
      }
      sendJson(res, 200, { order: await setOrderStatus(db, id, raw['status'] as OrderStatus) });
      return;
    }
    if (typeof raw['internalNotes'] === 'string') {
      sendJson(res, 200, { order: await patchOrderNotes(db, id, raw['internalNotes']) });
      return;
    }
    throw DomainError.validation('Body must include status or internalNotes.');
  }
  requireMethod(req, 'DELETE');
  const restoreStock = queryParam(req, 'restoreStock') !== 'false';
  await deleteOrder(db, id, restoreStock);
  sendJson(res, 200, { ok: true });
});
