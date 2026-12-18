import type { ApiRequest, ApiResponse } from '@sv/http';
import { DomainError } from '@sv/domain';
import { handle, isRecord, queryParam, readJsonBody, requireMethod, sendJson } from '@sv/http';
import { createProduct, getDb, ensureIndexes, listProducts } from '@sv/domain';
import type { ProductInput } from '@sv/types';
import { requireSession } from '@sv/http/auth';

/**
 * GET  /api/products?q&sport&category&brand&available&page&pageSize
 * POST /api/products { id, ...ProductInput }
 */
export default handle(async (req: ApiRequest, res: ApiResponse) => {
  requireSession(req, process.env['AUTH_SECRET']);
  const db = await getDb();
  await ensureIndexes(db);

  if ((req.method ?? '').toUpperCase() === 'GET') {
    const available = queryParam(req, 'available');
    const page = await listProducts(db, {
      q: queryParam(req, 'q'),
      sport: queryParam(req, 'sport'),
      category: queryParam(req, 'category'),
      brand: queryParam(req, 'brand'),
      ...(available === undefined ? {} : { available: available === 'true' }),
      page: Number(queryParam(req, 'page') ?? 1),
      pageSize: Number(queryParam(req, 'pageSize') ?? 20),
    });
    sendJson(res, 200, page);
    return;
  }

  requireMethod(req, 'POST');
  const raw = await readJsonBody(req);
  if (!isRecord(raw) || typeof raw['id'] !== 'string') {
    throw DomainError.validation('Body must include an id and product fields.');
  }
  const { id, ...rest } = raw as Record<string, unknown> & { id: string };
  const product = await createProduct(db, id, rest as unknown as ProductInput);
  sendJson(res, 201, { product });
});
