import { CartEntry } from '@/context/CartContext';
import { SITE_CONFIG, WHATSAPP_NUMBER_E164 } from '@/data/site';

export type FulfillmentPreference = 'Store Pickup' | 'Home Delivery';

export interface CustomerOrderDetails {
  fullName: string;
  phone: string;
  preference: FulfillmentPreference;
  address: string;
  preferredPickupDate?: string;
  notes: string;
}

export const MAX_WHATSAPP_URL_LENGTH = 1900;

function formatPickupDate(value?: string): string {
  if (!value) return '';
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Short, customer-written-style message for the success page: introduces the
 * customer, states the order reference, and asks the store to confirm.
 */
export function buildWhatsAppOrderMessage(
  items: CartEntry[],
  customer: CustomerOrderDetails,
  subtotal: number,
  orderRef: string
): string {
  const lines: string[] = [
    `Hi, I am ${customer.fullName.trim()}.`,
    `I have placed an order with ${SITE_CONFIG.name}.`,
    '',
    `Order ID: ${orderRef}`,
    '',
    'Items:',
  ];

  items.forEach(({ product, quantity }) => {
    lines.push(`- ${quantity} × ${product.name}${product.variant ? ` (${product.variant})` : ''}`);
  });

  lines.push('', `Estimated total: Rs. ${subtotal.toLocaleString('en-IN')}`);

  if (customer.preference === 'Home Delivery') {
    lines.push(`Delivery to: ${customer.address.trim()}`);
  } else {
    lines.push(`Store pickup: ${formatPickupDate(customer.preferredPickupDate)}`);
  }

  if (customer.notes.trim()) {
    lines.push(`Notes: ${customer.notes.trim()}`);
  }

  lines.push(
    '',
    `Please contact me on ${customer.phone.trim()} to confirm my order. Thank you!`
  );

  return lines.join('\n');
}

/** Compact fallback when the itemised message exceeds the WhatsApp URL limit. */
export function buildWhatsAppFallbackMessage(
  customer: CustomerOrderDetails,
  itemCount: number,
  orderRef: string
): string {
  return [
    `Hi, I am ${customer.fullName.trim()}.`,
    `I have placed an order (Order ID: ${orderRef}) for ${itemCount} item${itemCount === 1 ? '' : 's'} with ${SITE_CONFIG.name}.`,
    `Please contact me on ${customer.phone.trim()} to confirm my order. Thank you!`,
  ].join('\n');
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
