/**
 * Same-origin API client. The storefront only ever calls its own /api/*.
 * Server revalidates price + availability at submit; client totals are estimates.
 */
import type { CatalogResponse, CreateOrderInput, Order } from '@sv/types';
import type { CustomerOrderDetails } from './whatsappOrder';

interface ApiErrorPayload {
  error?: { code?: string; message?: string };
}

async function readError(res: Response): Promise<Error> {
  try {
    const data = (await res.json()) as ApiErrorPayload;
    return new Error(data.error?.message ?? `Request failed (${res.status}).`);
  } catch {
    return new Error(`Request failed (${res.status}). Please try again.`);
  }
}

export async function fetchCatalog(): Promise<CatalogResponse> {
  const res = await fetch('/api/catalog', { headers: { Accept: 'application/json' } });
  if (!res.ok) throw await readError(res);
  return (await res.json()) as CatalogResponse;
}

export interface PlaceOrderResult {
  order: Order;
}

export async function placeOrder(
  items: { productId: string; quantity: number }[],
  customer: CustomerOrderDetails,
): Promise<PlaceOrderResult> {
  const input: CreateOrderInput = {
    lines: items,
    customer: {
      fullName: customer.fullName,
      phone: customer.phone,
      preference: customer.preference,
      address: customer.address,
      preferredPickupDate: customer.preferredPickupDate ?? '',
      notes: customer.notes,
    },
    source: 'storefront',
  };
  const res = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw await readError(res);
  return (await res.json()) as PlaceOrderResult;
}
