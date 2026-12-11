/**
 * @sv/config — config-as-data + the single pricing path.
 * Every surface (storefront, admin, messages, PDFs) reads these.
 * No secrets here. Only `VITE_IMAGE_BASE`-style public values may be
 * exposed to the client; everything else stays server-side via imports.
 */

export const SITE_CONFIG = {
  name: 'Siddhivinayak Sports',
  shortName: 'SIDDHIVINAYAK.',
  tagline: 'Sports Equipment & Accessories in Velachery, Chennai',
  description:
    'Siddhivinayak Sports is a sports retail store in Velachery, Chennai, offering sporting goods, equipment, accessories, and essential sporting products across multiple sports.',
  url: 'https://siddhivinayaksports.in',
  phoneDisplay: '+91 99623 76547',
  phoneHref: 'tel:+919962376547',
  instagramUrl: 'https://www.instagram.com/siddhivinayak__sports/?hl=en',
  instagramHandle: '@siddhivinayak__sports',
  mapsUrl: 'https://www.google.com/search?q=siddhivinayak+sports+velachery+address',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Siddhivinayak%20Sports%2C%20Door%20No.%20109%2C%201st%20Floor%2C%20Velachery%20Bypass%20Road%2C%20Velachery%2C%20Chennai%20600042&t=&z=16&ie=UTF8&iwloc=&output=embed',
  address: {
    line1: 'Door No. 109, 1st Floor,',
    line2: 'Velachery Bypass Road, Above Punjab Handloom,',
    line3: 'Velachery, Chennai, Tamil Nadu – 600042, India.',
    full: 'Door No. 109, 1st Floor, Velachery Bypass Road, Above Punjab Handloom, Velachery, Chennai, Tamil Nadu – 600042, India.',
    streetAddress: 'Door No. 109, 1st Floor, Velachery Bypass Road, Above Punjab Handloom, Velachery',
    locality: 'Chennai',
    region: 'Tamil Nadu',
    postalCode: '600042',
    country: 'IN',
  },
} as const;

/** Single WhatsApp destination. Zero hardcoded numbers anywhere else. */
export const WHATSAPP_NUMBER_E164 = '919962376547';

export const MAX_WHATSAPP_URL_LENGTH = 1900;

/* ------------------------------------------------------------------ */
/* Pricing — the ONE pricing function. UI, message, PDF, and stored    */
/* order totals all derive from paise values through these helpers.    */
/* ------------------------------------------------------------------ */

/** Major (rupees) -> minor (paise), rounded. */
export function toPaise(rupees: number): number {
  return Math.round(rupees * 100);
}

/** Minor (paise) -> major (rupees). */
export function fromPaise(paise: number): number {
  return paise / 100;
}

/** Display formatter for paise values. */
export function formatInrPaise(paise: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(fromPaise(paise));
}

/** Display formatter for rupee values (client-side convenience). */
export function formatInr(rupees: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(rupees);
}

export interface PricedLine {
  unitPricePaise: number;
  quantity: number;
}

export function lineTotalPaise(line: PricedLine): number {
  return line.unitPricePaise * line.quantity;
}

export function orderTotalsPaise(lines: PricedLine[]): {
  subtotalPaise: number;
  totalPaise: number;
} {
  const subtotalPaise = lines.reduce((sum, l) => sum + lineTotalPaise(l), 0);
  return { subtotalPaise, totalPaise: subtotalPaise };
}
