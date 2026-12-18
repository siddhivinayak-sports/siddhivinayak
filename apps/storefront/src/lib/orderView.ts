import { PRODUCTS_CATALOGUE, ProductItem } from '@/data/products';
import { fromPaise } from '@sv/config';
import type { Order } from '@sv/types';
import type { CartEntry } from '@/context/CartContext';

const LAST_ORDER_KEY = 'siddhivinayak_sports_last_order_v1';

/** Server order snapshot -> cart-shaped rows for the WhatsApp message + PDF builders. */
export function orderToCartEntries(order: Order): CartEntry[] {
  return order.lines.map((line) => {
    const staticProduct = PRODUCTS_CATALOGUE.find((p) => p.id === line.productId);
    const variant = line.variant ?? staticProduct?.variant;
    const product: ProductItem = {
      id: line.productId,
      name: line.name,
      sport: staticProduct?.sport ?? ('' as ProductItem['sport']),
      category: staticProduct?.category ?? '',
      brand: line.brand ?? staticProduct?.brand ?? '',
      ...(staticProduct?.brandLogoPath ? { brandLogoPath: staticProduct.brandLogoPath } : {}),
      ...(variant ? { variant } : {}),
      price: fromPaise(line.unitPricePaise),
      description: staticProduct?.description ?? '',
    };
    return { product, quantity: line.quantity };
  });
}

/** Keeps the success page usable across a refresh or a direct revisit. */
export function rememberLastOrder(order: Order): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
  } catch {
    // Storage may be unavailable (private mode); navigation state still works.
  }
}

export function readLastOrder(): Order | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(LAST_ORDER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Order;
    if (
      !parsed ||
      typeof parsed.orderNo !== 'string' ||
      !Array.isArray(parsed.lines) ||
      !parsed.customer
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}
