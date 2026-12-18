/**
 * @sv/types — entity + wire shapes for the orders system.
 * No logic, no I/O. Imported by every package and app.
 *
 * Money: stored as integer paise (1 INR = 100 paise).
 * Availability: one boolean per product. There are no stock quantities.
 */

export {
  SPORTS,
  SPORT_CATEGORIES,
  SPORT_DESCRIPTIONS,
  isProductSport,
  sportSlug,
  sportHref,
} from './sports.js';
export type { ProductSport } from './sports.js';

import type { ProductSport } from './sports.js';

/** Lifecycle of an order. Record-keeping only — no stock moves. */
export type OrderStatus = 'unconfirmed' | 'completed';

export type OrderSource = 'storefront' | 'admin';

export type FulfillmentPreference = 'Store Pickup' | 'Home Delivery';

/** Sellable — anything sold individually. Immutable `_id` is the join key. */
export interface Product {
  /** Immutable id, e.g. `cri-bat-sg-01`. Join key for order lines. */
  _id: string;
  sku: string;
  name: string;
  sport: ProductSport;
  category: string;
  brand: string;
  brandLogoPath?: string;
  series?: string;
  variant?: string;
  description: string;
  /** Selling price in paise. */
  pricePaise: number;
  /** Listing switch. false = hidden from the storefront entirely. */
  available: boolean;
  images: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductInput {
  sku?: string;
  name: string;
  sport: ProductSport;
  category: string;
  brand: string;
  brandLogoPath?: string;
  series?: string;
  variant?: string;
  description?: string;
  /** Selling price in MAJOR units (rupees) on the wire; stored as paise. */
  price: number;
  available?: boolean;
  images?: string[];
}

/**
 * Public projection — the ONLY shape the storefront API may return.
 * Booleans (`available`), never quantities. Computed server-side per request.
 */
export interface PublicProduct {
  id: string;
  name: string;
  sport: ProductSport;
  category: string;
  brand: string;
  brandLogoPath?: string;
  /** Admin-uploaded product photo; brand logo is the fallback display image. */
  image?: string;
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
  /** Required for Home Delivery. */
  address: string;
  /** Tentative in-store pickup date (`YYYY-MM-DD`). Required for Store Pickup. */
  preferredPickupDate?: string;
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
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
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
  | 'PRODUCT_UNAVAILABLE'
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
