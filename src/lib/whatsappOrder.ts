import { CartEntry } from '@/context/CartContext';
import { SITE_CONFIG } from '@/data/site';

export type FulfillmentPreference = 'Store Pickup' | 'Home Delivery';

export interface CustomerOrderDetails {
  fullName: string;
  phone: string;
  preference: FulfillmentPreference;
  address: string;
  notes: string;
}

export const WHATSAPP_NUMBER_E164 = '919962376547';
export const MAX_WHATSAPP_URL_LENGTH = 1900;

export function generateOrderReference(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `SVS-${y}${m}${d}-${rand}`;
}

export function buildWhatsAppOrderMessage(
  items: CartEntry[],
  customer: CustomerOrderDetails,
  subtotal: number,
  orderRef: string
): string {
  const lines: string[] = [
    'NEW ORDER — SIDDHIVINAYAK SPORTS',
    `Order Ref: ${orderRef}`,
    '',
    'Customer Details:',
    `Name: ${customer.fullName.trim()}`,
    `Phone: ${customer.phone.trim()}`,
    `Delivery/Pickup: ${customer.preference}`,
  ];

  if (customer.preference === 'Home Delivery' && customer.address.trim()) {
    lines.push(`Address: ${customer.address.trim()}`);
  }
  if (customer.notes.trim()) {
    lines.push(`Notes: ${customer.notes.trim()}`);
  }

  lines.push('', 'ORDER ITEMS:', '');

  items.forEach(({ product, quantity }, idx) => {
    const lineTotal = product.price * quantity;
    lines.push(
      `${idx + 1}. ${product.name}`,
      `Brand: ${product.brand}`,
      `Quantity: ${quantity}`,
      `Unit Price: Rs. ${product.price.toLocaleString('en-IN')}`,
      `Total: Rs. ${lineTotal.toLocaleString('en-IN')}`,
      ''
    );
  });

  lines.push(
    'ORDER SUMMARY:',
    `Subtotal: Rs. ${subtotal.toLocaleString('en-IN')}`,
    `Total: Rs. ${subtotal.toLocaleString('en-IN')}`,
    '',
    'Note: Prices are temporary demonstration prices and must be confirmed by the store.',
    '',
    'Shop:',
    SITE_CONFIG.name,
    SITE_CONFIG.address.full
  );

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): {
  url: string;
  isTooLong: boolean;
} {
  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/${WHATSAPP_NUMBER_E164}?text=${encoded}`;
  return {
    url,
    isTooLong: url.length > MAX_WHATSAPP_URL_LENGTH,
  };
}
