/**
 * @sv/types — entity + wire shapes for the orders/inventory system.
 * No logic, no I/O. Imported by every package and app.
 *
 * Money: stored as integer paise (1 INR = 100 paise).
 * Quantities: integer base units.
 */

/** Lifecycle of an order. `confirmed` is the ONLY stock commit point. */
export type OrderStatus = 'unconfirmed' | 'confirmed' | 'completed' | 'cancelled';

export type OrderSource = 'storefront' | 'admin';

export type FulfillmentPreference = 'Store Pickup' | 'Home Delivery';

export type StockReason =
  | 'opening'
  | 'order_confirm'
  | 'order_cancel'
  | 'adjustment'
  | 'correction';

/** Sellable — anything sold individually. Immutable `_id` is the join key. */
export interface Product {
  /** Immutable id, e.g. `cri-bat-sg-01`. Join key for order lines + ledger. */
  _id: string;
  sku: string;
  name: string;
  sport: string;
  category: string;
  brand: string;
  brandLogoPath?: string;
  series?: string;
  variant?: string;
  description: string;
  /** Selling price in paise. */
  pricePaise: number;
  /** Admin-only: MRP in paise. Never exposed publicly. */
  mrpPaise?: number;
  /** Admin-only: procurement cost in paise. Never exposed publicly. */
  costPaise?: number;
  images: string[];
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductInput {
  sku?: string;
  name: string;
  sport: string;
  category: string;
  brand: string;
  brandLogoPath?: string;
  series?: string;
  variant?: string;
  description?: string;
  /** Selling price in MAJOR units (rupees) on the wire; stored as paise. */
  price: number;
  mrp?: number;
  cost?: number;
  images?: string[];
  active?: boolean;
}

/**
 * Public projection — the ONLY shape the storefront API may return.
 * Booleans (`available`), never quantities. Computed server-side per request.
 */
export interface PublicProduct {
  id: string;
  name: string;
  sport: string;
  category: string;
  brand: string;
  brandLogoPath?: string;
  series?: string;
  variant?: string;
  description: string;
  /** Selling price in MAJOR units (rupees) for display. */
  price: number;
  available: boolean;
}

export interface OrderLineInput {
  productId: string;
  quantity: number;
}

export interface CustomerDetails {
  fullName: string;
  phone: string;
  preference: FulfillmentPreference;
  address: string;
  notes: string;
}

export interface CreateOrderInput {
  lines: OrderLineInput[];
  customer: CustomerDetails;
  source: OrderSource;
}

/** Stored order line — snapshot of id + name + price at write time. */
export interface OrderLine {
  productId: string;
  name: string;
  variant?: string;
  brand?: string;
  unitPricePaise: number;
  quantity: number;
  lineTotalPaise: number;
}

/** Order — customer intent + snapshot. Totals derived from one pricing path. */
export interface Order {
  orderNo: string;
  status: OrderStatus;
  source: OrderSource;
  customer: CustomerDetails;
  lines: OrderLine[];
  subtotalPaise: number;
  totalPaise: number;
  itemCount: number;
  internalNotes?: string;
  createdAt: string;
  updatedAt: string;
  confirmedAt?: string;
  completedAt?: string;
  cancelledAt?: string;
}

/** Stock ledger — append-only audit of every stock change. Never deleted. */
export interface StockLedgerEntry {
  productId: string;
  /** Signed quantity change. Negative = deduction. */
  delta: number;
  reason: StockReason;
  orderNo?: string;
  note?: string;
  idempotencyKey: string;
  createdAt: string;
}

/** Derived stock level. Truth = sum of ledger; never stored. */
export interface StockLevel {
  productId: string;
  onHand: number;
}

/** Stock level joined with the product name for admin display. */
export interface StockLevelRow extends StockLevel {
  productName: string;
}

export interface StockAdjustInput {
  productId: string;
  /** Signed quantity change. */
  delta: number;
  reason: Extract<StockReason, 'opening' | 'adjustment' | 'correction'>;
  note?: string;
  idempotencyKey?: string;
}

export interface Page<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface CatalogResponse {
  products: PublicProduct[];
  updatedAt: string;
}

export interface CreateOrderResponse {
  order: Order;
}

export type ErrorCode =
  | 'VALIDATION_ERROR'
  | 'NOT_FOUND'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'METHOD_NOT_ALLOWED'
  | 'CONFLICT'
  | 'PRODUCT_INACTIVE'
  | 'PRODUCT_UNAVAILABLE'
  | 'INSUFFICIENT_STOCK'
  | 'INVALID_STATUS_TRANSITION'
  | 'PRODUCT_REFERENCED'
  | 'DB_NOT_CONFIGURED'
  | 'INTERNAL_ERROR';

export interface ApiErrorBody {
  error: {
    code: ErrorCode;
    message: string;
    details?: unknown;
  };
}
