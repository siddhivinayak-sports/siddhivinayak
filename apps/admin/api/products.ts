import type { ApiRequest, ApiResponse } from '@sv/http';
import { DomainError } from '@sv/domain';
import { handle, isRecord, queryParam, readJsonBody, requireMethod, sendJson } from '@sv/http';
import { createProduct, getDb, ensureIndexes, listProducts } from '@sv/domain';
import type { ProductInput } from '@sv/types';
import { requireSession, isSecureRequest } from '@sv/http/auth';

/**
 * GET  /api/products?q&sport&category&brand&active&page&pageSize
 * POST /api/products { id, ...ProductInput }
 */
export default handle(async (req: ApiRequest, res: ApiResponse) => {
  requireSession(req, res, process.env['AUTH_SECRET'], { secure: isSecureRequest(req) });
  const db = await getDb();
  await ensureIndexes(db);

  if (req.method === 'GET') {
    requireMethod(req, 'GET');
    const active = queryParam(req, 'active');
    const page = await listProducts(db, {
      q: queryParam(req, 'q'),
      sport: queryParam(req, 'sport'),
      category: queryParam(req, 'category'),
      brand: queryParam(req, 'brand'),
      ...(active === undefined ? {} : { active: active === 'true' }),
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
