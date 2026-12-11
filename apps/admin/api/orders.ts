import type { ApiRequest, ApiResponse } from '@sv/http';
import { DomainError } from '@sv/domain';
import { handle, isRecord, queryParam, readJsonBody, requireMethod, sendJson } from '@sv/http';
import { createOrder, getDb, ensureIndexes, listOrders } from '@sv/domain';
import type { CreateOrderInput, OrderStatus } from '@sv/types';
import { requireSession, isSecureRequest } from '@sv/http/auth';

/**
 * GET  /api/orders?status&source&q&page&pageSize
 * POST /api/orders { lines, customer } — manual (walk-in/phone) order, source admin.
 */
export default handle(async (req: ApiRequest, res: ApiResponse) => {
  requireSession(req, res, process.env['AUTH_SECRET'], { secure: isSecureRequest(req) });
  const db = await getDb();
  await ensureIndexes(db);

  if (req.method === 'GET') {
    requireMethod(req, 'GET');
    const status = queryParam(req, 'status') as OrderStatus | undefined;
    const page = await listOrders(db, {
      ...(status ? { status } : {}),
      source: (queryParam(req, 'source') as CreateOrderInput['source'] | undefined) ?? undefined,
      q: queryParam(req, 'q'),
      page: Number(queryParam(req, 'page') ?? 1),
      pageSize: Number(queryParam(req, 'pageSize') ?? 20),
    });
    sendJson(res, 200, page);
    return;
  }

  requireMethod(req, 'POST');
  const raw = await readJsonBody(req);
  if (!isRecord(raw) || !Array.isArray(raw['lines'])) {
    throw DomainError.validation('Body must include lines and customer.');
  }
  const input = raw as unknown as Omit<CreateOrderInput, 'source'>;
  const order = await createOrder(db, { ...input, source: 'admin' });
  sendJson(res, 201, { order });
});
