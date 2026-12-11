/**
 * Single source of contact/site config lives in @sv/config.
 * Re-exported here so existing imports keep working.
 */
export { SITE_CONFIG, WHATSAPP_NUMBER_E164 } from '@sv/config';

export const NAV_SPORTS = [
  { name: 'Cricket', slug: 'cricket-equipment-velachery-chennai', href: '/products/?sport=Cricket' },
  { name: 'Football', slug: 'football-equipment-velachery-chennai', href: '/products/?sport=Football' },
  { name: 'Badminton', slug: 'badminton-equipment-velachery-chennai', href: '/products/?sport=Badminton' },
  { name: 'Tennis', slug: 'tennis-equipment-velachery-chennai', href: '/products/?sport=Tennis' },
  { name: 'Table Tennis', slug: 'table-tennis-equipment-velachery-chennai', href: '/products/?sport=Table%20Tennis' },
  { name: 'Volleyball', slug: 'volleyball-equipment-velachery-chennai', href: '/products/?sport=Volleyball' },
  { name: 'Basketball', slug: 'basketball-equipment-velachery-chennai', href: '/products/?sport=Basketball' },
  { name: 'Carrom', slug: 'carrom-equipment-velachery-chennai', href: '/products/?sport=Carrom' },
  { name: 'Chess', slug: 'chess-equipment-velachery-chennai', href: '/products/?sport=Chess' },
] as const;
