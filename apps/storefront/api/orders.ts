import type { CreateOrderInput } from '@sv/types';
import type { ApiRequest, ApiResponse } from '@sv/http';
import { handle, isRecord, requireMethod, readJsonBody, sendJson } from '@sv/http';
import { createOrder, getDb, ensureIndexes, DomainError } from '@sv/domain';

/**
 * POST /api/orders — order intake.
 * Body: { lines: [{ productId, quantity }], customer, source?: 'storefront' }.
 * Server revalidates price + availability; returns the persisted order.
 */
export default handle(async (req: ApiRequest, res: ApiResponse) => {
  requireMethod(req, 'POST');
  const raw = await readJsonBody(req);
  if (!isRecord(raw)) throw DomainError.validation('Request body must be a JSON object.');
  const lines = raw['lines'];
  const customer = raw['customer'];
  if (!Array.isArray(lines)) throw DomainError.validation('lines must be an array.');
  const input: CreateOrderInput = {
    lines: lines.map((l) => {
      const r = (l ?? {}) as Record<string, unknown>;
      return { productId: String(r['productId'] ?? ''), quantity: Number(r['quantity']) };
    }),
    customer: {
      fullName: String((customer as Record<string, unknown> | undefined)?.['fullName'] ?? ''),
      phone: String((customer as Record<string, unknown> | undefined)?.['phone'] ?? ''),
      preference: (customer as Record<string, unknown> | undefined)?.['preference'] as CreateOrderInput['customer']['preference'],
      address: String((customer as Record<string, unknown> | undefined)?.['address'] ?? ''),
      preferredPickupDate: String(
        (customer as Record<string, unknown> | undefined)?.['preferredPickupDate'] ?? '',
      ),
      notes: String((customer as Record<string, unknown> | undefined)?.['notes'] ?? ''),
    },
    source: 'storefront',
  };
  const db = await getDb();
  await ensureIndexes(db);
  const order = await createOrder(db, input);
  sendJson(res, 201, { order });
});
